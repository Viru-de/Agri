import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  Download,
  Edit3,
  Eye,
  KeyRound,
  Lock,
  LogOut,
  RefreshCw,
  Search,
  ShieldCheck,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import {
  deleteFarmerRecordByAdmin,
  downloadAdminCsvExport,
  FARMER_CATEGORIES,
  FARMING_TYPES,
  fetchAdminRegistrations,
  fetchAdminStatus,
  loginAdminAccount,
  REGISTRATION_STATUSES,
  setupFirstAdminAccount,
  updateFarmerRecordByAdmin,
  type AdminSummaryCounts,
  type DateWiseReportRow,
  type FarmerCategory,
  type FarmerRegistrationRecord,
  type FarmingType,
  type LandholdingUnit,
  type RegistrationStatus,
} from '../lib/farmerService';
import type { PagePath } from '../routes';

interface AdminDashboardPageProps {
  onNavigate: (path: PagePath) => void;
}

const STATUS_BADGE: Record<RegistrationStatus, string> = {
  Submitted: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
  'Under Review': 'bg-[#E0F2FE] text-[#075985] border-[#BAE6FD]',
  Verified: 'bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]',
  Rejected: 'bg-[#FEE2E2] text-[#991B1B] border-[#FECACA]',
};

const EMPTY_COUNTS: AdminSummaryCounts = {
  total: 0,
  Submitted: 0,
  'Under Review': 0,
  Verified: 0,
  Rejected: 0,
};

export function AdminDashboardPage({ onNavigate }: AdminDashboardPageProps) {
  // Auth state held strictly in React memory (never persisted in browser storage)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [adminEmail, setAdminEmail] = useState<string>('');
  const [checkingStatus, setCheckingStatus] = useState(true);
  const [requiresSetup, setRequiresSetup] = useState(false);

  // Login / First-run setup form fields
  const [formEmail, setFormEmail] = useState('kvkanjora@gmail.com');
  const [formDisplayName, setFormDisplayName] = useState('KVK Anjora Administrator');
  const [formPassword, setFormPassword] = useState('');
  const [formConfirmPassword, setFormConfirmPassword] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  // Data state
  const [records, setRecords] = useState<FarmerRegistrationRecord[]>([]);
  const [allRecordsSnapshot, setAllRecordsSnapshot] = useState<FarmerRegistrationRecord[]>([]);
  const [counts, setCounts] = useState<AdminSummaryCounts>(EMPTY_COUNTS);
  const [dateWiseReport, setDateWiseReport] = useState<DateWiseReportRow[]>([]);
  const [loadingRecords, setLoadingRecords] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | RegistrationStatus>('All');
  const [blockFilter, setBlockFilter] = useState<string>('All');
  const [districtFilter, setDistrictFilter] = useState<string>('All');
  const [villageFilter, setVillageFilter] = useState<string>('All');
  const [cropFilter, setCropFilter] = useState<string>('All');
  const [farmingFilter, setFarmingFilter] = useState<'All' | FarmingType>('All');
  const [showDateReport, setShowDateReport] = useState(false);

  // Profile / Edit / Delete modals
  const [selectedRecord, setSelectedRecord] = useState<FarmerRegistrationRecord | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [editForm, setEditForm] = useState<{
    fullName: string;
    guardianName: string;
    village: string;
    gramPanchayat: string;
    block: string;
    district: string;
    state: string;
    pinCode: string;
    farmerCategory: FarmerCategory;
    landholdingSize: string;
    landholdingUnit: LandholdingUnit;
    farmingType: FarmingType;
    irrigationSource: string;
    status: RegistrationStatus;
    adminNotes: string;
  } | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState<FarmerRegistrationRecord | null>(null);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    fetchAdminStatus()
      .then((res) => {
        if (!active) return;
        setRequiresSetup(res.requiresSetup);
      })
      .catch(() => {
        if (!active) return;
        setAuthError('Unable to reach backend administration API.');
      })
      .finally(() => {
        if (active) setCheckingStatus(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const loadRegistrations = useCallback(async () => {
    if (!authToken) return;
    setLoadingRecords(true);
    setDataError(null);
    try {
      const data = await fetchAdminRegistrations(authToken, {
        search: searchTerm,
        status: statusFilter,
        block: blockFilter,
        district: districtFilter,
        village: villageFilter,
        crop: cropFilter,
        farmingType: farmingFilter,
      });
      setRecords(data.records);
      setCounts(data.counts);
      setDateWiseReport(data.dateWiseReport);
      if (
        !searchTerm &&
        statusFilter === 'All' &&
        blockFilter === 'All' &&
        districtFilter === 'All' &&
        villageFilter === 'All' &&
        cropFilter === 'All' &&
        farmingFilter === 'All'
      ) {
        setAllRecordsSnapshot(data.records);
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to fetch records.';
      if (msg.toLowerCase().includes('session') || msg.toLowerCase().includes('authentication')) {
        setAuthToken(null);
      }
      setDataError(msg);
    } finally {
      setLoadingRecords(false);
    }
  }, [
    authToken,
    searchTerm,
    statusFilter,
    blockFilter,
    districtFilter,
    villageFilter,
    cropFilter,
    farmingFilter,
  ]);

  useEffect(() => {
    if (authToken) {
      void loadRegistrations();
    }
  }, [authToken, loadRegistrations]);

  const filterOptions = useMemo(() => {
    const source = allRecordsSnapshot.length > 0 ? allRecordsSnapshot : records;
    const blocks = Array.from(new Set(source.map((r) => r.block).filter(Boolean))).sort();
    const districts = Array.from(new Set(source.map((r) => r.district).filter(Boolean))).sort();
    const villages = Array.from(new Set(source.map((r) => r.village).filter(Boolean))).sort();
    const crops = Array.from(new Set(source.flatMap((r) => r.majorCrops).filter(Boolean))).sort();
    return { blocks, districts, villages, crops };
  }, [allRecordsSnapshot, records]);

  const handleFirstRunSetup = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (formPassword.length < 8) {
      setAuthError('Please choose a password of at least 8 characters.');
      return;
    }
    if (formPassword !== formConfirmPassword) {
      setAuthError('Password and confirmation do not match.');
      return;
    }
    setAuthSubmitting(true);
    try {
      const res = await setupFirstAdminAccount(formEmail, formDisplayName, formPassword);
      setAuthToken(res.token);
      setAdminEmail(res.email);
      setRequiresSetup(false);
      setFormPassword('');
      setFormConfirmPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Setup failed.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setAuthSubmitting(true);
    try {
      const res = await loginAdminAccount(formEmail, formPassword);
      setAuthToken(res.token);
      setAdminEmail(res.email);
      setFormPassword('');
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in failed.');
    } finally {
      setAuthSubmitting(false);
    }
  };

  const handleSignOut = () => {
    setAuthToken(null);
    setAdminEmail('');
    setRecords([]);
    setSelectedRecord(null);
  };

  const openProfile = (record: FarmerRegistrationRecord, startEditing = false) => {
    setSelectedRecord(record);
    setEditMode(startEditing);
    setEditForm({
      fullName: record.fullName,
      guardianName: record.guardianName || '',
      village: record.village,
      gramPanchayat: record.gramPanchayat,
      block: record.block,
      district: record.district,
      state: record.state,
      pinCode: record.pinCode,
      farmerCategory: record.farmerCategory,
      landholdingSize: String(record.landholdingSize),
      landholdingUnit: record.landholdingUnit,
      farmingType: record.farmingType,
      irrigationSource: record.irrigationSource,
      status: record.status,
      adminNotes: record.adminNotes || '',
    });
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken || !selectedRecord || !editForm) return;
    setSavingEdit(true);
    try {
      const updated = await updateFarmerRecordByAdmin(authToken, selectedRecord.registrationId, {
        fullName: editForm.fullName,
        guardianName: editForm.guardianName,
        village: editForm.village,
        gramPanchayat: editForm.gramPanchayat,
        block: editForm.block,
        district: editForm.district,
        state: editForm.state,
        pinCode: editForm.pinCode,
        farmerCategory: editForm.farmerCategory,
        landholdingSize: Number(editForm.landholdingSize) || 0,
        landholdingUnit: editForm.landholdingUnit,
        farmingType: editForm.farmingType,
        irrigationSource: editForm.irrigationSource,
        status: editForm.status,
        adminNotes: editForm.adminNotes,
      });
      setSelectedRecord(updated);
      setEditMode(false);
      setActionMessage(`Updated ${updated.registrationId} successfully.`);
      setTimeout(() => setActionMessage(null), 4000);
      await loadRegistrations();
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Unable to save changes.');
    } finally {
      setSavingEdit(false);
    }
  };

  const handleQuickStatus = async (record: FarmerRegistrationRecord, status: RegistrationStatus) => {
    if (!authToken) return;
    try {
      await updateFarmerRecordByAdmin(authToken, record.registrationId, { status });
      setActionMessage(`Status for ${record.fullName} changed to ${status}.`);
      setTimeout(() => setActionMessage(null), 3500);
      await loadRegistrations();
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Unable to update status.');
    }
  };

  const handleDeleteConfirmed = async () => {
    if (!authToken || !confirmDelete) return;
    try {
      await deleteFarmerRecordByAdmin(authToken, confirmDelete.registrationId);
      if (selectedRecord?.registrationId === confirmDelete.registrationId) {
        setSelectedRecord(null);
      }
      setActionMessage(`Deleted registration ${confirmDelete.registrationId}.`);
      setConfirmDelete(null);
      setTimeout(() => setActionMessage(null), 3500);
      await loadRegistrations();
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Unable to delete record.');
      setConfirmDelete(null);
    }
  };

  const handleExportCsv = async () => {
    if (!authToken) return;
    try {
      await downloadAdminCsvExport(authToken, {
        search: searchTerm,
        status: statusFilter,
        block: blockFilter,
        district: districtFilter,
        village: villageFilter,
        crop: cropFilter,
        farmingType: farmingFilter,
      });
    } catch (err) {
      setDataError(err instanceof Error ? err.message : 'Unable to export CSV.');
    }
  };

  if (checkingStatus) {
    return (
      <div className="max-w-[1200px] mx-auto px-6 py-20 text-center text-sm text-[#57534E]">
        Connecting to KVK Durg administration server...
      </div>
    );
  }

  // First-Run Setup or Sign-In Screen
  if (!authToken) {
    return (
      <div>
        <PageHeader
          eyebrow="Authorized Staff Portal"
          title="KVK Durg Administration Dashboard"
          subtitle="Restricted management console for authorized Krishi Vigyan Kendra, Anjora staff to review, filter, edit, and export farmer registrations."
          onNavigate={onNavigate}
        />

        <section className="max-w-md mx-auto px-6 py-14">
          <div className="bg-white border border-[#E6DFD2] rounded-2xl p-6 sm:p-8 space-y-6 shadow-xs">
            <div className="text-center space-y-2">
              <div className="w-12 h-12 rounded-xl bg-[#143B27] text-[#EAB334] flex items-center justify-center mx-auto">
                {requiresSetup ? <KeyRound className="w-6 h-6" /> : <Lock className="w-6 h-6" />}
              </div>
              <h2 className="font-display text-2xl font-semibold text-[#143B27]">
                {requiresSetup ? 'Initial Administrator Setup' : 'KVK Staff Sign-In'}
              </h2>
              <p className="text-sm text-[#57534E] leading-relaxed">
                {requiresSetup
                  ? 'Create the primary KVK Durg administrator credentials to lock and manage the farmer registration database.'
                  : 'Sign in with your authorized KVK administrator email and password.'}
              </p>
            </div>

            {authError && (
              <div
                role="alert"
                className="text-xs sm:text-sm text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-3.5 flex items-start gap-2.5"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            {requiresSetup ? (
              <form onSubmit={handleFirstRunSetup} className="space-y-4">
                <div>
                  <label htmlFor="setup-name" className="block text-xs font-medium text-[#44403C] mb-1">
                    Administrator Name
                  </label>
                  <input
                    id="setup-name"
                    type="text"
                    required
                    value={formDisplayName}
                    onChange={(e) => setFormDisplayName(e.target.value)}
                    className="w-full rounded-lg border border-[#D6CEBE] bg-white px-3.5 py-2.5 text-sm min-h-[44px]"
                  />
                </div>
                <div>
                  <label htmlFor="setup-email" className="block text-xs font-medium text-[#44403C] mb-1">
                    Official Administrator Email
                  </label>
                  <input
                    id="setup-email"
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    className="w-full rounded-lg border border-[#D6CEBE] bg-white px-3.5 py-2.5 text-sm min-h-[44px]"
                  />
                </div>
                <div>
                  <label htmlFor="setup-password" className="block text-xs font-medium text-[#44403C] mb-1">
                    Choose Strong Password (min 8 chars)
                  </label>
                  <input
                    id="setup-password"
                    type="password"
                    required
                    minLength={8}
                    value={formPassword}
                    onChange={(e) => setFormPassword(e.target.value)}
                    className="w-full rounded-lg border border-[#D6CEBE] bg-white px-3.5 py-2.5 text-sm min-h-[44px]"
                  />
                </div>
                <div>
                  <label htmlFor="setup-confirm" className="block text-xs font-medium text-[#44403C] mb-1">
                    Confirm Password
                  </label>
                  <input
                    id="setup-confirm"
                    type="password"
                    required
                    minLength={8}
                    value={formConfirmPassword}
                    onChange={(e) => setFormConfirmPassword(e.target.value)}
                    className="w-full rounded-lg border border-[#D6CEBE] bg-white px-3.5 py-2.5 text-sm min-h-[44px]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#143B27] hover:bg-[#1B4D33] text-white text-sm font-semibold transition-colors cursor-pointer min-h-[44px]"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>{authSubmitting ? 'Creating Account...' : 'Create Admin Account & Enter'}</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label htmlFor="login-email" className="block text-xs font-medium text-[#44403C] mb-1">
                    Administrator Email
                  </label>
                  <input
                    id="login-email"
                    type="email"
                    required
                    value={formEmail}
                    onChange={(e) => setFormEmail(e.target.value)}
                    className="w-full rounded-lg border border-[#D6CEBE] bg-white px-3.5 py-2.5 text-sm min-h-[44px]"
                  />
                </div>
                <div>
                  <label htmlFor="login-password" className="block text-xs font-medium text-[#44403C] mb-1">
                    Password / Passcode
                  </label>
                  <input
                    id="login-password"
                    type="password"
                    required
                    value={formPassword}
                    onChange={(e) => setFormPassword(e.target.value)}
                    className="w-full rounded-lg border border-[#D6CEBE] bg-white px-3.5 py-2.5 text-sm min-h-[44px]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authSubmitting}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#143B27] hover:bg-[#1B4D33] text-white text-sm font-semibold transition-colors cursor-pointer min-h-[44px]"
                >
                  <Lock className="w-4 h-4" />
                  <span>{authSubmitting ? 'Signing In...' : 'Sign In to Administration'}</span>
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="Authorized Staff Console · KVK Anjora"
        title="Farmer Registration Administration Dashboard"
        subtitle="Search, verify, manage statuses, review date-wise registration trends, and export farmer records stored in MySQL."
        onNavigate={onNavigate}
      />

      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Top Admin Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-[#E6DFD2] rounded-xl p-4 sm:px-6">
          <div className="flex items-center gap-3 text-sm">
            <Users className="w-4 h-4 text-[#2E7D4F]" />
            <span className="text-[#57534E]">Signed in as</span>
            <span className="font-semibold text-[#143B27]">{adminEmail}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void loadRegistrations()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#D6CEBE] hover:bg-[#F4F0E8] text-[#143B27] text-xs sm:text-sm font-medium cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh</span>
            </button>
            <button
              type="button"
              onClick={() => setShowDateReport((v) => !v)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D6CEBE] hover:bg-[#F4F0E8] text-[#143B27] text-xs sm:text-sm font-medium cursor-pointer"
            >
              <CalendarDays className="w-4 h-4" />
              <span>{showDateReport ? 'Hide Date Report' : 'Date-Wise Report'}</span>
            </button>
            <button
              type="button"
              onClick={() => void handleExportCsv()}
              disabled={records.length === 0}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#143B27] hover:bg-[#1B4D33] disabled:opacity-50 text-white text-xs sm:text-sm font-medium cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV ({records.length})</span>
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium text-[#57534E] hover:text-[#8C3F23] hover:bg-[#F4F0E8] cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>

        {actionMessage && (
          <div className="bg-[#DCFCE7] border border-[#BBF7D0] text-[#166534] rounded-xl px-4 py-3 text-sm flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{actionMessage}</span>
          </div>
        )}

        {dataError && (
          <div className="bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] rounded-xl px-4 py-3 text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{dataError}</span>
          </div>
        )}

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {[
            { label: 'Total Registered', value: counts.total, accent: 'text-[#143B27]' },
            { label: 'Submitted', value: counts.Submitted, accent: 'text-[#92400E]' },
            { label: 'Under Review', value: counts['Under Review'], accent: 'text-[#075985]' },
            { label: 'Verified', value: counts.Verified, accent: 'text-[#166534]' },
            { label: 'Rejected', value: counts.Rejected, accent: 'text-[#991B1B]' },
          ].map((kpi) => (
            <div key={kpi.label} className="bg-white border border-[#E6DFD2] rounded-xl p-5">
              <div className="text-xs font-medium text-[#57534E]">{kpi.label}</div>
              <div className={`font-display text-3xl font-semibold mt-1 tabular-nums ${kpi.accent}`}>
                {kpi.value}
              </div>
            </div>
          ))}
        </div>

        {/* Date-Wise Report Table */}
        {showDateReport && (
          <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
            <div className="px-6 py-4 bg-[#143B27] text-white flex items-center justify-between">
              <h2 className="font-display text-lg font-semibold">
                Date-Wise Registration Summary Report
              </h2>
              <span className="text-xs text-[#EAB334] tabular-nums">
                {dateWiseReport.length} active days
              </span>
            </div>
            {dateWiseReport.length === 0 ? (
              <div className="p-6 text-sm text-[#57534E]">No registrations recorded yet.</div>
            ) : (
              <div className="overflow-x-auto max-h-72 overflow-y-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead className="bg-[#F4F0E8] border-b border-[#E6DFD2] text-xs font-semibold text-[#143B27]">
                    <tr>
                      <th className="py-3 px-5">Date (YYYY-MM-DD)</th>
                      <th className="py-3 px-5 text-right">Total Registrations</th>
                      <th className="py-3 px-5 text-right">Submitted</th>
                      <th className="py-3 px-5 text-right">Verified</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDE8DE]">
                    {dateWiseReport.map((row) => (
                      <tr key={row.date} className="hover:bg-[#FBF9F5]">
                        <td className="py-3 px-5 font-mono text-xs tabular-nums">{row.date}</td>
                        <td className="py-3 px-5 text-right font-semibold text-[#143B27] tabular-nums">
                          {row.total}
                        </td>
                        <td className="py-3 px-5 text-right tabular-nums">{row.submitted}</td>
                        <td className="py-3 px-5 text-right text-[#166534] tabular-nums">
                          {row.verified}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Search & Filter Panel */}
        <div className="bg-white border border-[#E6DFD2] rounded-xl p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
            <div className="md:col-span-2 relative">
              <Search className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by farmer name, mobile number, registration ID, or village..."
                className="w-full rounded-lg border border-[#D6CEBE] bg-[#FBF9F5] pl-10 pr-3.5 py-2.5 text-sm text-[#1C1917] focus:outline-none focus:border-[#2E7D4F]"
              />
            </div>

            <select
              aria-label="Filter by Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as 'All' | RegistrationStatus)}
              className="rounded-lg border border-[#D6CEBE] bg-white px-3 py-2.5 text-sm text-[#1C1917]"
            >
              <option value="All">All Statuses</option>
              {REGISTRATION_STATUSES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by Farming Type"
              value={farmingFilter}
              onChange={(e) => setFarmingFilter(e.target.value as 'All' | FarmingType)}
              className="rounded-lg border border-[#D6CEBE] bg-white px-3 py-2.5 text-sm text-[#1C1917]"
            >
              <option value="All">All Farming Types</option>
              {FARMING_TYPES.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
            <select
              aria-label="Filter by District"
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
              className="rounded-lg border border-[#D6CEBE] bg-white px-3 py-2 text-xs sm:text-sm text-[#1C1917]"
            >
              <option value="All">All Districts</option>
              {filterOptions.districts.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by Block"
              value={blockFilter}
              onChange={(e) => setBlockFilter(e.target.value)}
              className="rounded-lg border border-[#D6CEBE] bg-white px-3 py-2 text-xs sm:text-sm text-[#1C1917]"
            >
              <option value="All">All Blocks</option>
              {filterOptions.blocks.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by Village"
              value={villageFilter}
              onChange={(e) => setVillageFilter(e.target.value)}
              className="rounded-lg border border-[#D6CEBE] bg-white px-3 py-2 text-xs sm:text-sm text-[#1C1917]"
            >
              <option value="All">All Villages</option>
              {filterOptions.villages.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>

            <select
              aria-label="Filter by Crop"
              value={cropFilter}
              onChange={(e) => setCropFilter(e.target.value)}
              className="rounded-lg border border-[#D6CEBE] bg-white px-3 py-2 text-xs sm:text-sm text-[#1C1917]"
            >
              <option value="All">All Crops</option>
              {filterOptions.crops.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('All');
                setBlockFilter('All');
                setDistrictFilter('All');
                setVillageFilter('All');
                setCropFilter('All');
                setFarmingFilter('All');
              }}
              className="rounded-lg border border-[#D6CEBE] hover:bg-[#F4F0E8] px-3 py-2 text-xs sm:text-sm font-medium text-[#57534E] cursor-pointer"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Registered Farmers Table */}
        <div className="bg-white border border-[#E6DFD2] rounded-xl overflow-hidden">
          <div className="px-6 py-4 bg-[#F4F0E8] border-b border-[#E6DFD2] flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-[#143B27]">
              Registered Farmers ({records.length})
            </h2>
          </div>

          {loadingRecords ? (
            <div className="p-10 text-center text-sm text-[#57534E]">
              Loading registered farmer profiles...
            </div>
          ) : records.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#57534E]">
              No farmer registrations match your current search or filter criteria.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#E6DFD2] text-xs font-semibold text-[#143B27] bg-[#FBF9F5]">
                    <th className="py-3.5 px-4">Registration ID &amp; Date</th>
                    <th className="py-3.5 px-4">Farmer &amp; Mobile</th>
                    <th className="py-3.5 px-4">Village / Block / District</th>
                    <th className="py-3.5 px-4">Farming &amp; Crops</th>
                    <th className="py-3.5 px-4">Status</th>
                    <th className="py-3.5 px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EDE8DE]">
                  {records.map((r) => {
                    const submittedStr = new Date(r.createdAt).toLocaleDateString('en-IN', {
                      day: '2-digit',
                      month: 'short',
                      year: 'numeric',
                    });
                    return (
                      <tr key={r.registrationId} className="hover:bg-[#FBF9F5] transition-colors">
                        <td className="py-3.5 px-4 align-top whitespace-nowrap">
                          <div className="font-mono text-xs font-semibold text-[#143B27] tabular-nums">
                            {r.registrationId}
                          </div>
                          <div className="text-xs text-[#78716C] mt-0.5 tabular-nums">
                            {submittedStr}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 align-top">
                          <div className="font-semibold text-[#1C1917]">{r.fullName}</div>
                          <div className="text-xs text-[#57534E] tabular-nums mt-0.5">
                            {r.mobile}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 align-top text-xs sm:text-sm text-[#44403C]">
                          <div className="font-medium text-[#1C1917]">{r.village}</div>
                          <div className="text-xs text-[#78716C]">
                            Block {r.block} · {r.district} ({r.pinCode})
                          </div>
                        </td>
                        <td className="py-3.5 px-4 align-top text-xs">
                          <div className="font-medium text-[#143B27]">
                            {r.farmingType} ({r.landholdingSize} {r.landholdingUnit})
                          </div>
                          <div className="text-[#57534E] mt-0.5 line-clamp-2 max-w-[220px]">
                            {r.majorCrops.join(', ')}
                          </div>
                        </td>
                        <td className="py-3.5 px-4 align-top whitespace-nowrap">
                          <select
                            aria-label={`Status for ${r.fullName}`}
                            value={r.status}
                            onChange={(e) =>
                              void handleQuickStatus(r, e.target.value as RegistrationStatus)
                            }
                            className={`text-xs font-semibold rounded-md border px-2.5 py-1.5 cursor-pointer ${STATUS_BADGE[r.status]}`}
                          >
                            {REGISTRATION_STATUSES.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3.5 px-4 align-top text-right whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => openProfile(r, false)}
                              title="View full profile"
                              className="p-2 rounded-lg text-[#143B27] hover:bg-[#F4F0E8] cursor-pointer"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => openProfile(r, true)}
                              title="Edit farmer record"
                              className="p-2 rounded-lg text-[#2E7D4F] hover:bg-[#F4F0E8] cursor-pointer"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDelete(r)}
                              title="Delete registration"
                              className="p-2 rounded-lg text-[#991B1B] hover:bg-[#FEE2E2] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* Profile View / Edit Modal */}
      {selectedRecord && editForm && (
        <div
          className="fixed inset-0 z-50 bg-[#0C1912]/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedRecord(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#FBF9F5] border border-[#E6DFD2] rounded-2xl shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 bg-[#143B27] text-white px-6 py-4 flex items-center justify-between gap-4">
              <div>
                <div className="font-mono text-xs text-[#EAB334]">{selectedRecord.registrationId}</div>
                <h3 className="font-display text-xl font-semibold">
                  {editMode ? 'Edit Farmer Profile' : selectedRecord.fullName}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                {!editMode && (
                  <button
                    type="button"
                    onClick={() => setEditMode(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-medium cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Edit Info</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedRecord(null)}
                  aria-label="Close modal"
                  className="p-2 rounded-lg hover:bg-white/15 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {editMode ? (
              <form onSubmit={handleSaveEdit} className="p-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <label className="block text-xs font-medium text-[#57534E] mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      value={editForm.fullName}
                      onChange={(e) => setEditForm({ ...editForm, fullName: e.target.value })}
                      className="w-full rounded-lg border border-[#D6CEBE] bg-white px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#57534E] mb-1">
                      Father / Spouse Name
                    </label>
                    <input
                      type="text"
                      value={editForm.guardianName}
                      onChange={(e) => setEditForm({ ...editForm, guardianName: e.target.value })}
                      className="w-full rounded-lg border border-[#D6CEBE] bg-white px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#57534E] mb-1">Village</label>
                    <input
                      type="text"
                      required
                      value={editForm.village}
                      onChange={(e) => setEditForm({ ...editForm, village: e.target.value })}
                      className="w-full rounded-lg border border-[#D6CEBE] bg-white px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#57534E] mb-1">
                      Gram Panchayat
                    </label>
                    <input
                      type="text"
                      required
                      value={editForm.gramPanchayat}
                      onChange={(e) => setEditForm({ ...editForm, gramPanchayat: e.target.value })}
                      className="w-full rounded-lg border border-[#D6CEBE] bg-white px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#57534E] mb-1">Block</label>
                    <input
                      type="text"
                      required
                      value={editForm.block}
                      onChange={(e) => setEditForm({ ...editForm, block: e.target.value })}
                      className="w-full rounded-lg border border-[#D6CEBE] bg-white px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#57534E] mb-1">District</label>
                    <input
                      type="text"
                      required
                      value={editForm.district}
                      onChange={(e) => setEditForm({ ...editForm, district: e.target.value })}
                      className="w-full rounded-lg border border-[#D6CEBE] bg-white px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#57534E] mb-1">Category</label>
                    <select
                      value={editForm.farmerCategory}
                      onChange={(e) =>
                        setEditForm({
                          ...editForm,
                          farmerCategory: e.target.value as FarmerCategory,
                        })
                      }
                      className="w-full rounded-lg border border-[#D6CEBE] bg-white px-3 py-2"
                    >
                      {FARMER_CATEGORIES.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#57534E] mb-1">
                      Landholding
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        step="0.01"
                        min="0"
                        value={editForm.landholdingSize}
                        onChange={(e) =>
                          setEditForm({ ...editForm, landholdingSize: e.target.value })
                        }
                        className="w-full rounded-lg border border-[#D6CEBE] bg-white px-3 py-2"
                      />
                      <select
                        value={editForm.landholdingUnit}
                        onChange={(e) =>
                          setEditForm({
                            ...editForm,
                            landholdingUnit: e.target.value as LandholdingUnit,
                          })
                        }
                        className="rounded-lg border border-[#D6CEBE] bg-white px-3 py-2"
                      >
                        <option value="Acre">Acre</option>
                        <option value="Hectare">Hectare</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#57534E] mb-1">
                      Farming Type
                    </label>
                    <select
                      value={editForm.farmingType}
                      onChange={(e) =>
                        setEditForm({ ...editForm, farmingType: e.target.value as FarmingType })
                      }
                      className="w-full rounded-lg border border-[#D6CEBE] bg-white px-3 py-2"
                    >
                      {FARMING_TYPES.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#57534E] mb-1">Status</label>
                    <select
                      value={editForm.status}
                      onChange={(e) =>
                        setEditForm({ ...editForm, status: e.target.value as RegistrationStatus })
                      }
                      className="w-full rounded-lg border border-[#D6CEBE] bg-white px-3 py-2"
                    >
                      {REGISTRATION_STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-[#57534E] mb-1">
                      KVK Staff Administrative Remarks
                    </label>
                    <textarea
                      rows={3}
                      maxLength={500}
                      value={editForm.adminNotes}
                      onChange={(e) => setEditForm({ ...editForm, adminNotes: e.target.value })}
                      placeholder="Internal verification notes or training batch remarks..."
                      className="w-full rounded-lg border border-[#D6CEBE] bg-white px-3 py-2"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-3 pt-3 border-t border-[#E6DFD2]">
                  <button
                    type="button"
                    onClick={() => setEditMode(false)}
                    className="px-4 py-2 rounded-lg border border-[#D6CEBE] text-sm font-medium text-[#57534E] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingEdit}
                    className="px-5 py-2 rounded-lg bg-[#143B27] hover:bg-[#1B4D33] text-white text-sm font-semibold cursor-pointer"
                  >
                    {savingEdit ? 'Saving...' : 'Save Changes'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-6 space-y-6 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-white border border-[#E6DFD2] rounded-xl p-4">
                  <div>
                    <div className="text-xs text-[#78716C]">Status</div>
                    <span
                      className={`inline-block mt-1 text-xs font-semibold rounded-md border px-2.5 py-1 ${STATUS_BADGE[selectedRecord.status]}`}
                    >
                      {selectedRecord.status}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs text-[#78716C]">Mobile Number</div>
                    <div className="font-semibold text-[#143B27] tabular-nums mt-1">
                      {selectedRecord.mobile}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#78716C]">Alternate Mobile</div>
                    <div className="text-[#1C1917] tabular-nums mt-1">
                      {selectedRecord.alternateMobile || '—'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#78716C]">Father / Spouse</div>
                    <div className="text-[#1C1917] mt-0.5">
                      {selectedRecord.guardianName || '—'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#78716C]">Gender / Age or DOB</div>
                    <div className="text-[#1C1917] mt-0.5">
                      {[selectedRecord.gender, selectedRecord.ageOrDob]
                        .filter(Boolean)
                        .join(' · ') || '—'}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#78716C]">Email</div>
                    <div className="text-[#1C1917] mt-0.5">{selectedRecord.email || '—'}</div>
                  </div>
                </div>

                <div className="bg-white border border-[#E6DFD2] rounded-xl p-4 space-y-3">
                  <div className="font-semibold text-[#143B27]">Address &amp; Location</div>
                  <div className="text-[#44403C]">
                    Village {selectedRecord.village}, Gram Panchayat{' '}
                    {selectedRecord.gramPanchayat}, Block {selectedRecord.block}, District{' '}
                    {selectedRecord.district}, {selectedRecord.state} —{' '}
                    <span className="font-mono">{selectedRecord.pinCode}</span>
                  </div>
                </div>

                <div className="bg-white border border-[#E6DFD2] rounded-xl p-4 space-y-3">
                  <div className="font-semibold text-[#143B27]">Agricultural Profile</div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="text-xs text-[#78716C]">Category &amp; Land: </span>
                      <span className="font-medium">
                        {selectedRecord.farmerCategory} · {selectedRecord.landholdingSize}{' '}
                        {selectedRecord.landholdingUnit}
                      </span>
                    </div>
                    <div>
                      <span className="text-xs text-[#78716C]">Farming &amp; Irrigation: </span>
                      <span className="font-medium">
                        {selectedRecord.farmingType} · {selectedRecord.irrigationSource}
                      </span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-xs text-[#78716C]">Major Crops: </span>
                      <span>{selectedRecord.majorCrops.join(', ')}</span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-xs text-[#78716C]">Training Interests: </span>
                      <span>{selectedRecord.trainingInterests.join(', ')}</span>
                    </div>
                    <div className="sm:col-span-2">
                      <span className="text-xs text-[#78716C]">KVK Activities: </span>
                      <span>{selectedRecord.kvkActivities.join(', ')}</span>
                    </div>
                    {selectedRecord.existingRegistrationNumber && (
                      <div className="sm:col-span-2">
                        <span className="text-xs text-[#78716C]">Existing Reg. No.: </span>
                        <span>{selectedRecord.existingRegistrationNumber}</span>
                      </div>
                    )}
                    {selectedRecord.additionalRequirements && (
                      <div className="sm:col-span-2">
                        <span className="text-xs text-[#78716C]">Requirements: </span>
                        <span>{selectedRecord.additionalRequirements}</span>
                      </div>
                    )}
                    {selectedRecord.adminNotes && (
                      <div className="sm:col-span-2 pt-2 border-t border-[#EDE8DE]">
                        <span className="text-xs font-semibold text-[#8C3F23]">
                          Staff Remarks:{' '}
                        </span>
                        <span>{selectedRecord.adminNotes}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {confirmDelete && (
        <div
          className="fixed inset-0 z-50 bg-[#0C1912]/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setConfirmDelete(null)}
        >
          <div
            className="w-full max-w-md bg-white border border-[#E6DFD2] rounded-2xl p-6 space-y-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-xl font-semibold text-[#143B27]">
              Confirm Deletion
            </h3>
            <p className="text-sm text-[#44403C] leading-relaxed">
              Are you sure you want to permanently remove registration{' '}
              <strong className="font-mono text-[#143B27]">{confirmDelete.registrationId}</strong>{' '}
              for <strong>{confirmDelete.fullName}</strong>? This action cannot be undone.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 rounded-lg border border-[#D6CEBE] text-sm font-medium text-[#57534E] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => void handleDeleteConfirmed()}
                className="px-4 py-2 rounded-lg bg-[#B91C1C] hover:bg-[#991B1B] text-white text-sm font-semibold cursor-pointer"
              >
                Delete Record
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
