import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookmarkCheck,
  Check,
  CheckCircle2,
  Download,
  FileCheck2,
  MapPin,
  Printer,
  RotateCcw,
  ShieldCheck,
  Sprout,
  User,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { INSTITUTION } from '../data/institution';
import {
  DURG_BLOCKS,
  FARMER_CATEGORIES,
  FARMING_TYPES,
  formatRegistrationError,
  IRRIGATION_SOURCES,
  KVK_ACTIVITY_OPTIONS,
  MAJOR_CROP_OPTIONS,
  submitFarmerRegistration,
  TRAINING_TOPIC_OPTIONS,
  VALIDATION,
  type FarmerCategory,
  type FarmerGender,
  type FarmerRegistrationInput,
  type FarmingType,
  type LandholdingUnit,
  type RegistrationReceipt,
} from '../lib/farmerService';
import type { PagePath } from '../routes';

interface FarmerRegistrationPageProps {
  onNavigate: (path: PagePath) => void;
}

const DRAFT_KEY = 'kvk_durg_farmer_draft_v1';

const INITIAL_FORM: FarmerRegistrationInput = {
  fullName: '',
  guardianName: '',
  gender: '',
  ageOrDob: '',
  mobile: '',
  alternateMobile: '',
  village: '',
  gramPanchayat: '',
  block: 'Durg',
  district: 'Durg',
  state: 'Chhattisgarh',
  pinCode: '',
  farmerCategory: 'Small',
  landholdingSize: '',
  landholdingUnit: 'Acre',
  farmingType: 'Crop farming',
  majorCrops: [],
  irrigationSource: 'Rainfed',
  trainingInterests: [],
  kvkActivities: [],
  email: '',
  existingRegistrationNumber: '',
  additionalRequirements: '',
  consentAccepted: false,
};

const STEPS = [
  { number: 1, title: 'Personal Details', short: 'Personal', icon: User },
  { number: 2, title: 'Address & Village', short: 'Address', icon: MapPin },
  { number: 3, title: 'Agricultural Profile', short: 'Agriculture', icon: Sprout },
  { number: 4, title: 'Review & Submit', short: 'Review', icon: FileCheck2 },
] as const;

export function FarmerRegistrationPage({ onNavigate }: FarmerRegistrationPageProps) {
  const [step, setStep] = useState<number>(1);
  const [form, setForm] = useState<FarmerRegistrationInput>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...INITIAL_FORM, ...parsed, consentAccepted: false };
      }
    } catch {
      // Ignore invalid local draft
    }
    return INITIAL_FORM;
  });
  const [hasSavedDraft, setHasSavedDraft] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem(DRAFT_KEY));
    } catch {
      return false;
    }
  });
  const [customCrop, setCustomCrop] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<RegistrationReceipt | null>(null);
  const [draftSavedFlash, setDraftSavedFlash] = useState(false);

  // Auto-save draft while filling form (excluding consent checkbox)
  useEffect(() => {
    if (receipt) return;
    try {
      const toStore = { ...form, consentAccepted: false };
      localStorage.setItem(DRAFT_KEY, JSON.stringify(toStore));
      const hasInput = Boolean(
        form.fullName.trim() ||
          form.mobile.trim() ||
          form.village.trim() ||
          form.majorCrops.length > 0,
      );
      setHasSavedDraft(hasInput);
    } catch {
      // Ignore storage failures
    }
  }, [form, receipt]);

  const updateField = <K extends keyof FarmerRegistrationInput>(
    key: K,
    value: FarmerRegistrationInput[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const toggleMulti = (
    key: 'majorCrops' | 'trainingInterests' | 'kvkActivities',
    item: string,
    maxLimit: number,
  ) => {
    setForm((prev) => {
      const list = prev[key];
      if (list.includes(item)) {
        return { ...prev, [key]: list.filter((x) => x !== item) };
      }
      if (list.length >= maxLimit) return prev;
      return { ...prev, [key]: [...list, item] };
    });
    setErrors((prev) => {
      if (!prev[key]) return prev;
      const next = { ...prev };
      delete next[key];
      return next;
    });
  };

  const addCustomCrop = () => {
    const clean = customCrop.trim();
    if (!clean) return;
    if (form.majorCrops.length >= VALIDATION.maxCrops) return;
    if (!form.majorCrops.includes(clean)) {
      updateField('majorCrops', [...form.majorCrops, clean]);
    }
    setCustomCrop('');
  };

  const validateStep = (targetStep: number): Record<string, string> => {
    const nextErrors: Record<string, string> = {};

    if (targetStep === 1) {
      const name = form.fullName.trim();
      if (name.length < 2) {
        nextErrors.fullName = 'Please enter the farmer’s full name (at least 2 characters).';
      } else if (name.length > VALIDATION.maxFullName) {
        nextErrors.fullName = `Full name must be under ${VALIDATION.maxFullName} characters.`;
      }

      const mob = form.mobile.trim();
      if (!VALIDATION.mobileRegex.test(mob)) {
        nextErrors.mobile = 'Please enter a valid 10-digit Indian mobile number starting with 6–9.';
      }

      const alt = form.alternateMobile.trim();
      if (alt && !VALIDATION.mobileRegex.test(alt)) {
        nextErrors.alternateMobile = 'Alternate mobile must be a valid 10-digit number starting with 6–9.';
      } else if (alt && alt === mob) {
        nextErrors.alternateMobile = 'Alternate mobile number should be different from primary mobile.';
      }
    }

    if (targetStep === 2) {
      if (form.village.trim().length < 2) {
        nextErrors.village = 'Please enter your village name.';
      }
      if (form.gramPanchayat.trim().length < 2) {
        nextErrors.gramPanchayat = 'Please enter your Gram Panchayat name.';
      }
      if (form.block.trim().length < 2) {
        nextErrors.block = 'Please enter or select your Block name.';
      }
      if (form.district.trim().length < 2) {
        nextErrors.district = 'Please enter your District name.';
      }
      if (form.state.trim().length < 2) {
        nextErrors.state = 'Please enter your State name.';
      }
      if (!VALIDATION.pinRegex.test(form.pinCode.trim())) {
        nextErrors.pinCode = 'Please enter a valid 6-digit PIN code (e.g., 491001).';
      }
    }

    if (targetStep === 3) {
      const sizeNum = Number(form.landholdingSize);
      if (
        form.landholdingSize.trim() === '' ||
        !Number.isFinite(sizeNum) ||
        sizeNum < 0 ||
        sizeNum > 10000
      ) {
        nextErrors.landholdingSize = 'Please enter your landholding size (0 or greater).';
      }
      if (form.majorCrops.length === 0) {
        nextErrors.majorCrops = 'Please select at least one major crop or add your crop.';
      }
      if (!form.irrigationSource.trim()) {
        nextErrors.irrigationSource = 'Please select your primary irrigation source.';
      }
      if (form.trainingInterests.length === 0) {
        nextErrors.trainingInterests = 'Please select at least one training topic of interest.';
      }
      if (form.kvkActivities.length === 0) {
        nextErrors.kvkActivities = 'Please select at least one KVK activity of interest.';
      }
      if (form.email.trim() && !VALIDATION.emailRegex.test(form.email.trim())) {
        nextErrors.email = 'Please enter a valid email address or leave this field blank.';
      }
    }

    if (targetStep === 4) {
      if (!form.consentAccepted) {
        nextErrors.consentAccepted =
          'Please confirm the declaration and privacy consent before submitting.';
      }
    }

    return nextErrors;
  };

  const handleNext = () => {
    const stepErrors = validateStep(step);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      window.scrollTo({ top: 180, behavior: 'smooth' });
      return;
    }
    setErrors({});
    setStep((s) => Math.min(4, s + 1));
    window.scrollTo({ top: 160, behavior: 'smooth' });
  };

  const handleBack = () => {
    setErrors({});
    setStep((s) => Math.max(1, s - 1));
    window.scrollTo({ top: 160, behavior: 'smooth' });
  };

  const handleSaveDraftExplicit = () => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ ...form, consentAccepted: false }));
      setHasSavedDraft(true);
      setDraftSavedFlash(true);
      setTimeout(() => setDraftSavedFlash(false), 3000);
    } catch {
      // Ignore storage errors
    }
  };

  const handleClearDraft = () => {
    try {
      localStorage.removeItem(DRAFT_KEY);
    } catch {
      // Ignore
    }
    setForm(INITIAL_FORM);
    setHasSavedDraft(false);
    setErrors({});
    setSubmitError(null);
    setStep(1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const allErrors = {
      ...validateStep(1),
      ...validateStep(2),
      ...validateStep(3),
      ...validateStep(4),
    };
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      return;
    }

    setSubmitting(true);
    try {
      const savedReceipt = await submitFarmerRegistration(form);
      setReceipt(savedReceipt);
      try {
        localStorage.removeItem(DRAFT_KEY);
      } catch {
        // Ignore
      }
      setHasSavedDraft(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      setSubmitError(formatRegistrationError(error));
    } finally {
      setSubmitting(false);
    }
  };

  const downloadReceiptTxt = (rec: RegistrationReceipt) => {
    const formattedDate = new Date(rec.submittedAtIso).toLocaleString('en-IN', {
      dateStyle: 'long',
      timeStyle: 'short',
    });
    const text = [
      'KRISHI VIGYAN KENDRA, ANJORA — DURG (CHHATTISGARH)',
      'Dau Shri Vasudev Chandrakar Kamdhenu Vishwavidyalaya (CGKV)',
      '================================================================',
      'FARMER REGISTRATION ACKNOWLEDGEMENT',
      '',
      `Registration ID : ${rec.registrationId}`,
      `Farmer Name     : ${rec.fullName}`,
      `Mobile Number   : ${rec.mobile}`,
      `Location        : ${rec.village}, Block ${rec.block}, District ${rec.district}, ${rec.state}`,
      `Farming Type    : ${rec.farmingType}`,
      `Major Crops     : ${rec.majorCrops.join(', ')}`,
      `Date & Time     : ${formattedDate}`,
      `Status          : ${rec.status}`,
      '',
      '----------------------------------------------------------------',
      'IMPORTANT NOTICE:',
      'This registration records your interest in KVK Durg agricultural',
      'training, demonstrations, and farmer-oriented activities.',
      'Registration does not automatically guarantee selection for any',
      'training batch, demonstration plot, subsidy, benefit, or',
      'government scheme.',
      '',
      `Official Contact: ${INSTITUTION.address}`,
      `Telephone: ${INSTITUTION.phonePrimary} / ${INSTITUTION.phoneOffice}`,
      `Email: ${INSTITUTION.emailPrimary}`,
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.setAttribute('download', `${rec.registrationId}-acknowledgement.txt`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const inputClass = (field?: string) =>
    `w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:ring-2 transition-colors min-h-[44px] ${
      field && errors[field]
        ? 'border-[#B91C1C] focus:ring-[#B91C1C]/25'
        : 'border-[#D6CEBE] focus:border-[#2E7D4F] focus:ring-[#2E7D4F]/20'
    }`;

  // Confirmation View after successful submission
  if (receipt) {
    const formattedDateTime = new Date(receipt.submittedAtIso).toLocaleString('en-IN', {
      dateStyle: 'long',
      timeStyle: 'short',
    });

    return (
      <div>
        <PageHeader
          eyebrow="Digital Farmer Services"
          title="Farmer Registration Confirmation"
          subtitle="Official acknowledgement of your farmer profile submission to Krishi Vigyan Kendra, Anjora, Durg."
          onNavigate={onNavigate}
        />

        <section className="max-w-3xl mx-auto px-6 py-12">
          <div className="bg-white border border-[#E6DFD2] rounded-2xl overflow-hidden shadow-xs">
            <div className="bg-[#143B27] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-[#2E7D4F] flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-7 h-7 text-[#EAB334]" />
              </div>
              <div>
                <div className="text-xs font-medium text-[#EAB334] uppercase tracking-wider">
                  Krishi Vigyan Kendra, Anjora · Durg
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white mt-0.5">
                  Registration Submitted Successfully
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 bg-[#FBF9F5] border border-[#E6DFD2] rounded-xl p-5">
                <div>
                  <div className="text-xs font-medium text-[#57534E]">Farmer’s Full Name</div>
                  <div className="text-base font-semibold text-[#143B27] mt-1">
                    {receipt.fullName}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-[#57534E]">Unique Registration ID</div>
                  <div className="font-mono text-base font-semibold text-[#143B27] mt-1 tabular-nums">
                    {receipt.registrationId}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-[#57534E]">Registration Date &amp; Time</div>
                  <div className="text-sm font-medium text-[#1C1917] mt-1 tabular-nums">
                    {formattedDateTime}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-[#57534E]">Registration Status</div>
                  <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2E7D4F] mt-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>{receipt.status}</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-[#57534E]">Location</div>
                  <div className="text-sm text-[#1C1917] mt-1">
                    {receipt.village}, Block {receipt.block}, {receipt.district}, {receipt.state}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-medium text-[#57534E]">Primary Farming &amp; Crops</div>
                  <div className="text-sm text-[#1C1917] mt-1">
                    {receipt.farmingType} · {receipt.majorCrops.slice(0, 4).join(', ')}
                    {receipt.majorCrops.length > 4 ? ` +${receipt.majorCrops.length - 4} more` : ''}
                  </div>
                </div>
              </div>

              {/* Mandatory Non-Guarantee Disclaimer */}
              <div className="bg-[#FDF8EE] border border-[#E7CFA0] rounded-xl p-4 sm:p-5 text-sm text-[#44403C] space-y-1.5">
                <div className="font-semibold text-[#8C3F23]">Official Disclaimer</div>
                <p className="leading-relaxed">
                  Please save or print your Unique Registration ID (
                  <span className="font-mono font-semibold text-[#143B27]">
                    {receipt.registrationId}
                  </span>
                  ) for future communication with KVK Anjora. Submitting this registration connects
                  your profile with KVK Durg’s training, demonstration, and advisory database, and{' '}
                  <strong>
                    does not automatically guarantee selection for any training programme,
                    demonstration plot, subsidy, input benefit, or government scheme.
                  </strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 print:hidden">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#143B27] hover:bg-[#1B4D33] text-white text-sm font-medium transition-colors cursor-pointer min-h-[44px]"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Acknowledgement</span>
                </button>
                <button
                  type="button"
                  onClick={() => downloadReceiptTxt(receipt)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#143B27] text-[#143B27] hover:bg-[#143B27] hover:text-white text-sm font-medium transition-colors cursor-pointer min-h-[44px]"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Slip</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setReceipt(null);
                    setForm(INITIAL_FORM);
                    setStep(1);
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-[#57534E] hover:text-[#143B27] hover:bg-[#F4F0E8] transition-colors cursor-pointer min-h-[44px]"
                >
                  <span>Register Another Farmer</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium text-[#2E7D4F] hover:underline cursor-pointer ml-auto"
                >
                  <span>Back to Home</span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="Digital Farmer Services · KVK Anjora"
        title="Register with Krishi Vigyan Kendra, Durg"
        subtitle="Register to connect with KVK Durg for agricultural training, demonstrations, research-based farming information, and farmer-oriented activities."
        onNavigate={onNavigate}
      />

      <section className="max-w-[1000px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-8">
        {/* Stepper & Draft Controls */}
        <div className="bg-white border border-[#E6DFD2] rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[#EDE8DE]">
            <div className="text-xs sm:text-sm text-[#57534E]">
              <span className="font-semibold text-[#143B27]">Step {step} of 4:</span>{' '}
              {STEPS[step - 1].title}
              {hasSavedDraft && (
                <span className="ml-2 text-xs text-[#2E7D4F]">
                  · Progress saved on this device
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleSaveDraftExplicit}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#143B27] hover:text-[#2E7D4F] cursor-pointer"
              >
                <BookmarkCheck className="w-3.5 h-3.5" />
                <span>{draftSavedFlash ? 'Draft Saved!' : 'Save & Continue Later'}</span>
              </button>
              {hasSavedDraft && (
                <button
                  type="button"
                  onClick={handleClearDraft}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#78716C] hover:text-[#8C3F23] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          <nav aria-label="Registration steps" className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {STEPS.map((item) => {
              const Icon = item.icon;
              const isCurrent = step === item.number;
              const isCompleted = step > item.number;
              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => {
                    if (item.number < step) {
                      setErrors({});
                      setStep(item.number);
                    }
                  }}
                  disabled={item.number > step}
                  className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-colors ${
                    isCurrent
                      ? 'bg-[#143B27] border-[#143B27] text-white'
                      : isCompleted
                        ? 'bg-[#F4F0E8] border-[#2E7D4F]/40 text-[#143B27] cursor-pointer hover:bg-[#EAE4D8]'
                        : 'bg-[#FBF9F5] border-[#E6DFD2] text-[#78716C] cursor-not-allowed'
                  }`}
                >
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-xs font-semibold ${
                      isCurrent
                        ? 'bg-[#D99B16] text-[#0C2618]'
                        : isCompleted
                          ? 'bg-[#2E7D4F] text-white'
                          : 'bg-[#E6DFD2] text-[#57534E]'
                    }`}
                  >
                    {isCompleted ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                  </div>
                  <div className="min-w-0">
                    <div
                      className={`text-[11px] font-medium ${
                        isCurrent ? 'text-[#EAB334]' : 'text-current opacity-75'
                      }`}
                    >
                      Step {item.number}
                    </div>
                    <div className="text-xs sm:text-sm font-semibold truncate">{item.short}</div>
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="bg-white border border-[#E6DFD2] rounded-2xl p-6 sm:p-8 space-y-6"
        >
          {Object.keys(errors).length > 0 && (
            <div
              role="alert"
              className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-4 flex items-start gap-3 text-sm text-[#991B1B]"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>
                <div className="font-semibold">Please check the highlighted fields</div>
                <div className="text-xs mt-0.5">
                  All required details must be completed accurately before proceeding.
                </div>
              </div>
            </div>
          )}

          {submitError && (
            <div
              role="alert"
              className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-4 flex items-start gap-3 text-sm text-[#991B1B]"
            >
              <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
              <div>{submitError}</div>
            </div>
          )}

          {/* STEP 1: PERSONAL DETAILS */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="border-b border-[#EDE8DE] pb-4">
                <h2 className="font-display text-2xl font-semibold text-[#143B27]">
                  Step 1: Personal Details
                </h2>
                <p className="text-sm text-[#57534E] mt-1">
                  Enter basic contact details. Aadhaar, bank details, or passwords are never requested.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="sm:col-span-2">
                  <label htmlFor="fullName" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                    Farmer’s Full Name <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    maxLength={VALIDATION.maxFullName}
                    value={form.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g., Ramesh Kumar Verma"
                    className={inputClass('fullName')}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-[#B91C1C] mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="guardianName" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                    Father’s or Spouse’s Name <span className="text-xs text-[#78716C]">(Optional)</span>
                  </label>
                  <input
                    id="guardianName"
                    type="text"
                    maxLength={VALIDATION.maxGuardianName}
                    value={form.guardianName}
                    onChange={(e) => updateField('guardianName', e.target.value)}
                    placeholder="e.g., Shri Ramprasad Verma"
                    className={inputClass('guardianName')}
                  />
                </div>

                <div>
                  <label htmlFor="gender" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                    Gender <span className="text-xs text-[#78716C]">(Optional)</span>
                  </label>
                  <select
                    id="gender"
                    value={form.gender}
                    onChange={(e) => updateField('gender', e.target.value as FarmerGender)}
                    className={inputClass('gender')}
                  >
                    <option value="">Select (Optional)</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                    <option value="Prefer not to say">Prefer not to say</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="ageOrDob" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                    Age or Date of Birth <span className="text-xs text-[#78716C]">(Optional)</span>
                  </label>
                  <input
                    id="ageOrDob"
                    type="text"
                    maxLength={VALIDATION.maxAgeOrDob}
                    value={form.ageOrDob}
                    onChange={(e) => updateField('ageOrDob', e.target.value)}
                    placeholder="e.g., 42 years or 15/08/1984"
                    className={inputClass('ageOrDob')}
                  />
                </div>

                <div>
                  <label htmlFor="mobile" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                    Mobile Number (10 digits) <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="mobile"
                    type="tel"
                    inputMode="numeric"
                    required
                    maxLength={10}
                    value={form.mobile}
                    onChange={(e) =>
                      updateField('mobile', e.target.value.replace(/\D/g, '').slice(0, 10))
                    }
                    placeholder="10-digit mobile number"
                    className={`${inputClass('mobile')} tabular-nums`}
                  />
                  <p className="text-xs text-[#78716C] mt-1">
                    Used for KVK training updates and Kisan Mobile Advisory outreach.
                  </p>
                  {errors.mobile && <p className="text-xs text-[#B91C1C] mt-1">{errors.mobile}</p>}
                </div>

                <div className="sm:col-span-2 sm:max-w-[calc(50%-0.625rem)]">
                  <label htmlFor="alternateMobile" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                    Alternate Mobile Number <span className="text-xs text-[#78716C]">(Optional)</span>
                  </label>
                  <input
                    id="alternateMobile"
                    type="tel"
                    inputMode="numeric"
                    maxLength={10}
                    value={form.alternateMobile}
                    onChange={(e) =>
                      updateField('alternateMobile', e.target.value.replace(/\D/g, '').slice(0, 10))
                    }
                    placeholder="Optional 10-digit number"
                    className={`${inputClass('alternateMobile')} tabular-nums`}
                  />
                  {errors.alternateMobile && (
                    <p className="text-xs text-[#B91C1C] mt-1">{errors.alternateMobile}</p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: ADDRESS & VILLAGE INFORMATION */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="border-b border-[#EDE8DE] pb-4">
                <h2 className="font-display text-2xl font-semibold text-[#143B27]">
                  Step 2: Address and Village Information
                </h2>
                <p className="text-sm text-[#57534E] mt-1">
                  Durg, Chhattisgarh is pre-selected for convenience. Farmers from any block or district may edit these fields.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="village" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                    Village <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="village"
                    type="text"
                    required
                    maxLength={VALIDATION.maxLocation}
                    value={form.village}
                    onChange={(e) => updateField('village', e.target.value)}
                    placeholder="e.g., Anjora"
                    className={inputClass('village')}
                  />
                  {errors.village && (
                    <p className="text-xs text-[#B91C1C] mt-1">{errors.village}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="gramPanchayat" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                    Gram Panchayat <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="gramPanchayat"
                    type="text"
                    required
                    maxLength={VALIDATION.maxLocation}
                    value={form.gramPanchayat}
                    onChange={(e) => updateField('gramPanchayat', e.target.value)}
                    placeholder="e.g., Anjora (Khapri)"
                    className={inputClass('gramPanchayat')}
                  />
                  {errors.gramPanchayat && (
                    <p className="text-xs text-[#B91C1C] mt-1">{errors.gramPanchayat}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="block" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                    Block <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="block"
                    type="text"
                    required
                    list="durg-blocks-list"
                    maxLength={VALIDATION.maxLocation}
                    value={form.block}
                    onChange={(e) => updateField('block', e.target.value)}
                    placeholder="Durg, Dhamdha, Patan, or other block"
                    className={inputClass('block')}
                  />
                  <datalist id="durg-blocks-list">
                    {DURG_BLOCKS.map((b) => (
                      <option key={b} value={b} />
                    ))}
                  </datalist>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {DURG_BLOCKS.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => updateField('block', b)}
                        className={`px-2.5 py-1 rounded text-xs font-medium border cursor-pointer transition-colors ${
                          form.block === b
                            ? 'bg-[#143B27] text-white border-[#143B27]'
                            : 'bg-[#FBF9F5] text-[#44403C] border-[#D6CEBE] hover:bg-[#F4F0E8]'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                  {errors.block && <p className="text-xs text-[#B91C1C] mt-1">{errors.block}</p>}
                </div>

                <div>
                  <label htmlFor="pinCode" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                    PIN Code (6 digits) <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="pinCode"
                    type="text"
                    inputMode="numeric"
                    required
                    maxLength={6}
                    value={form.pinCode}
                    onChange={(e) =>
                      updateField('pinCode', e.target.value.replace(/\D/g, '').slice(0, 6))
                    }
                    placeholder="e.g., 491001"
                    className={`${inputClass('pinCode')} tabular-nums`}
                  />
                  {errors.pinCode && (
                    <p className="text-xs text-[#B91C1C] mt-1">{errors.pinCode}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="district" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                    District <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="district"
                    type="text"
                    required
                    maxLength={VALIDATION.maxLocation}
                    value={form.district}
                    onChange={(e) => updateField('district', e.target.value)}
                    className={inputClass('district')}
                  />
                  {errors.district && (
                    <p className="text-xs text-[#B91C1C] mt-1">{errors.district}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="state" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                    State <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="state"
                    type="text"
                    required
                    maxLength={VALIDATION.maxLocation}
                    value={form.state}
                    onChange={(e) => updateField('state', e.target.value)}
                    className={inputClass('state')}
                  />
                  {errors.state && <p className="text-xs text-[#B91C1C] mt-1">{errors.state}</p>}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: AGRICULTURAL PROFILE */}
          {step === 3 && (
            <div className="space-y-7">
              <div className="border-b border-[#EDE8DE] pb-4">
                <h2 className="font-display text-2xl font-semibold text-[#143B27]">
                  Step 3: Agricultural Profile
                </h2>
                <p className="text-sm text-[#57534E] mt-1">
                  Share your landholding, crops cultivated, and the KVK programmes you wish to connect with.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="farmerCategory" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                    Farmer Category <span className="text-[#B91C1C]">*</span>
                  </label>
                  <select
                    id="farmerCategory"
                    value={form.farmerCategory}
                    onChange={(e) => updateField('farmerCategory', e.target.value as FarmerCategory)}
                    className={inputClass('farmerCategory')}
                  >
                    {FARMER_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="landholdingSize" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                    Landholding Size <span className="text-[#B91C1C]">*</span>
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="landholdingSize"
                      type="number"
                      min="0"
                      max="10000"
                      step="0.01"
                      required
                      value={form.landholdingSize}
                      onChange={(e) => updateField('landholdingSize', e.target.value)}
                      placeholder="e.g., 2.5"
                      className={`${inputClass('landholdingSize')} tabular-nums`}
                    />
                    <select
                      aria-label="Landholding unit"
                      value={form.landholdingUnit}
                      onChange={(e) =>
                        updateField('landholdingUnit', e.target.value as LandholdingUnit)
                      }
                      className="rounded-lg border border-[#D6CEBE] bg-white px-3 py-2.5 text-sm text-[#1C1917] min-h-[44px]"
                    >
                      <option value="Acre">Acre</option>
                      <option value="Hectare">Hectare</option>
                    </select>
                  </div>
                  {errors.landholdingSize && (
                    <p className="text-xs text-[#B91C1C] mt-1">{errors.landholdingSize}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="farmingType" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                    Primary Farming Type <span className="text-[#B91C1C]">*</span>
                  </label>
                  <select
                    id="farmingType"
                    value={form.farmingType}
                    onChange={(e) => updateField('farmingType', e.target.value as FarmingType)}
                    className={inputClass('farmingType')}
                  >
                    {FARMING_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="irrigationSource" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                  Primary Irrigation Source <span className="text-[#B91C1C]">*</span>
                </label>
                <select
                  id="irrigationSource"
                  value={form.irrigationSource}
                  onChange={(e) => updateField('irrigationSource', e.target.value)}
                  className={`${inputClass('irrigationSource')} sm:max-w-md`}
                >
                  {IRRIGATION_SOURCES.map((src) => (
                    <option key={src} value={src}>
                      {src}
                    </option>
                  ))}
                </select>
                {errors.irrigationSource && (
                  <p className="text-xs text-[#B91C1C] mt-1">{errors.irrigationSource}</p>
                )}
              </div>

              {/* Multi-select Major Crops */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-[#1C1917]">
                    Major Crops Cultivated <span className="text-[#B91C1C]">*</span>
                  </span>
                  <span className="text-xs text-[#78716C] tabular-nums">
                    {form.majorCrops.length}/{VALIDATION.maxCrops} selected
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                  {MAJOR_CROP_OPTIONS.map((crop) => {
                    const selected = form.majorCrops.includes(crop);
                    return (
                      <label
                        key={crop}
                        className={`flex items-center gap-2.5 px-3 py-2.5 rounded-lg border text-xs sm:text-sm cursor-pointer transition-colors min-h-[44px] ${
                          selected
                            ? 'bg-[#143B27] text-white border-[#143B27] font-medium'
                            : 'bg-[#FBF9F5] text-[#292524] border-[#E6DFD2] hover:border-[#2E7D4F]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() =>
                            toggleMulti('majorCrops', crop, VALIDATION.maxCrops)
                          }
                          className="accent-[#D99B16] w-4 h-4 shrink-0"
                        />
                        <span className="leading-snug">{crop}</span>
                      </label>
                    );
                  })}
                </div>
                <div className="flex gap-2 pt-1 max-w-md">
                  <input
                    type="text"
                    maxLength={60}
                    value={customCrop}
                    onChange={(e) => setCustomCrop(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        addCustomCrop();
                      }
                    }}
                    placeholder="Add another crop if not listed..."
                    className={inputClass()}
                  />
                  <button
                    type="button"
                    onClick={addCustomCrop}
                    className="px-4 py-2 rounded-lg border border-[#143B27] text-[#143B27] hover:bg-[#143B27] hover:text-white text-xs sm:text-sm font-medium whitespace-nowrap cursor-pointer min-h-[44px]"
                  >
                    Add Crop
                  </button>
                </div>
                {form.majorCrops.some(
                  (c) => !(MAJOR_CROP_OPTIONS as readonly string[]).includes(c),
                ) && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {form.majorCrops
                      .filter((c) => !(MAJOR_CROP_OPTIONS as readonly string[]).includes(c))
                      .map((custom) => (
                        <button
                          key={custom}
                          type="button"
                          onClick={() =>
                            toggleMulti('majorCrops', custom, VALIDATION.maxCrops)
                          }
                          className="px-3 py-1 rounded-md bg-[#143B27] text-white text-xs font-medium cursor-pointer"
                        >
                          {custom} ×
                        </button>
                      ))}
                  </div>
                )}
                {errors.majorCrops && (
                  <p className="text-xs text-[#B91C1C]">{errors.majorCrops}</p>
                )}
              </div>

              {/* Multi-select Training Topics */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-[#1C1917]">
                    Interested Agricultural Training Topics <span className="text-[#B91C1C]">*</span>
                  </span>
                  <span className="text-xs text-[#78716C] tabular-nums">
                    {form.trainingInterests.length} selected
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {TRAINING_TOPIC_OPTIONS.map((topic) => {
                    const selected = form.trainingInterests.includes(topic);
                    return (
                      <label
                        key={topic}
                        className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm cursor-pointer transition-colors min-h-[44px] ${
                          selected
                            ? 'bg-[#143B27] text-white border-[#143B27] font-medium'
                            : 'bg-[#FBF9F5] text-[#292524] border-[#E6DFD2] hover:border-[#2E7D4F]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() =>
                            toggleMulti('trainingInterests', topic, VALIDATION.maxTrainings)
                          }
                          className="accent-[#D99B16] w-4 h-4 shrink-0"
                        />
                        <span>{topic}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.trainingInterests && (
                  <p className="text-xs text-[#B91C1C]">{errors.trainingInterests}</p>
                )}
              </div>

              {/* Multi-select KVK Activities */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-[#1C1917]">
                    Interested KVK Activities <span className="text-[#B91C1C]">*</span>
                  </span>
                  <span className="text-xs text-[#78716C] tabular-nums">
                    {form.kvkActivities.length} selected
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {KVK_ACTIVITY_OPTIONS.map((act) => {
                    const selected = form.kvkActivities.includes(act);
                    return (
                      <label
                        key={act}
                        className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm cursor-pointer transition-colors min-h-[44px] ${
                          selected
                            ? 'bg-[#143B27] text-white border-[#143B27] font-medium'
                            : 'bg-[#FBF9F5] text-[#292524] border-[#E6DFD2] hover:border-[#2E7D4F]'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={selected}
                          onChange={() =>
                            toggleMulti('kvkActivities', act, VALIDATION.maxActivities)
                          }
                          className="accent-[#D99B16] w-4 h-4 shrink-0"
                        />
                        <span>{act}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.kvkActivities && (
                  <p className="text-xs text-[#B91C1C]">{errors.kvkActivities}</p>
                )}
              </div>

              {/* Optional Information */}
              <div className="pt-4 border-t border-[#EDE8DE] space-y-5">
                <div className="text-sm font-semibold text-[#143B27]">
                  Additional Optional Information
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-[#1C1917] mb-1.5">
                      Email Address <span className="text-xs text-[#78716C]">(Optional)</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      maxLength={VALIDATION.maxEmail}
                      value={form.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="name@example.com"
                      className={inputClass('email')}
                    />
                    {errors.email && <p className="text-xs text-[#B91C1C] mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <label
                      htmlFor="existingRegistrationNumber"
                      className="block text-sm font-medium text-[#1C1917] mb-1.5"
                    >
                      Existing Farmer Registration Number{' '}
                      <span className="text-xs text-[#78716C]">(If applicable)</span>
                    </label>
                    <input
                      id="existingRegistrationNumber"
                      type="text"
                      maxLength={VALIDATION.maxExistingReg}
                      value={form.existingRegistrationNumber}
                      onChange={(e) => updateField('existingRegistrationNumber', e.target.value)}
                      placeholder="Optional"
                      className={inputClass('existingRegistrationNumber')}
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="additionalRequirements"
                      className="block text-sm font-medium text-[#1C1917] mb-1.5"
                    >
                      Additional Farming-Related Requirements{' '}
                      <span className="text-xs text-[#78716C]">(Optional)</span>
                    </label>
                    <textarea
                      id="additionalRequirements"
                      rows={3}
                      maxLength={VALIDATION.maxRequirements}
                      value={form.additionalRequirements}
                      onChange={(e) => updateField('additionalRequirements', e.target.value)}
                      placeholder="Briefly describe any specific crop problem, soil/livestock query, or training need..."
                      className={inputClass('additionalRequirements')}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: REVIEW & SUBMIT */}
          {step === 4 && (
            <div className="space-y-6">
              <div className="border-b border-[#EDE8DE] pb-4">
                <h2 className="font-display text-2xl font-semibold text-[#143B27]">
                  Step 4: Review and Submit
                </h2>
                <p className="text-sm text-[#57534E] mt-1">
                  Please verify your entered details before final submission.
                </p>
              </div>

              <div className="space-y-5">
                {/* Summary Block 1 */}
                <div className="bg-[#FBF9F5] border border-[#E6DFD2] rounded-xl p-5">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E6DFD2]">
                    <h3 className="font-semibold text-[#143B27]">1. Personal Details</h3>
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="text-xs font-semibold text-[#2E7D4F] hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                  <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 text-sm">
                    <div>
                      <dt className="text-xs text-[#78716C]">Full Name</dt>
                      <dd className="font-medium text-[#1C1917]">{form.fullName}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#78716C]">Father / Spouse Name</dt>
                      <dd className="text-[#1C1917]">{form.guardianName || '—'}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#78716C]">Gender / Age or DOB</dt>
                      <dd className="text-[#1C1917]">
                        {[form.gender, form.ageOrDob].filter(Boolean).join(' · ') || '—'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#78716C]">Mobile Number</dt>
                      <dd className="font-semibold text-[#143B27] tabular-nums">{form.mobile}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#78716C]">Alternate Mobile</dt>
                      <dd className="text-[#1C1917] tabular-nums">
                        {form.alternateMobile || '—'}
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Summary Block 2 */}
                <div className="bg-[#FBF9F5] border border-[#E6DFD2] rounded-xl p-5">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E6DFD2]">
                    <h3 className="font-semibold text-[#143B27]">2. Address &amp; Location</h3>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="text-xs font-semibold text-[#2E7D4F] hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                  <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3 text-sm">
                    <div>
                      <dt className="text-xs text-[#78716C]">Village</dt>
                      <dd className="font-medium text-[#1C1917]">{form.village}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#78716C]">Gram Panchayat</dt>
                      <dd className="text-[#1C1917]">{form.gramPanchayat}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#78716C]">Block</dt>
                      <dd className="text-[#1C1917]">{form.block}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#78716C]">District &amp; State</dt>
                      <dd className="text-[#1C1917]">
                        {form.district}, {form.state}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#78716C]">PIN Code</dt>
                      <dd className="font-medium text-[#1C1917] tabular-nums">{form.pinCode}</dd>
                    </div>
                  </dl>
                </div>

                {/* Summary Block 3 */}
                <div className="bg-[#FBF9F5] border border-[#E6DFD2] rounded-xl p-5">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E6DFD2]">
                    <h3 className="font-semibold text-[#143B27]">3. Agricultural Profile</h3>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="text-xs font-semibold text-[#2E7D4F] hover:underline cursor-pointer"
                    >
                      Edit
                    </button>
                  </div>
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 text-sm">
                    <div>
                      <dt className="text-xs text-[#78716C]">Category &amp; Landholding</dt>
                      <dd className="font-medium text-[#1C1917]">
                        {form.farmerCategory} · {form.landholdingSize} {form.landholdingUnit}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#78716C]">Farming Type &amp; Irrigation</dt>
                      <dd className="text-[#1C1917]">
                        {form.farmingType} · {form.irrigationSource}
                      </dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#78716C]">Major Crops Cultivated</dt>
                      <dd className="text-[#1C1917]">{form.majorCrops.join(', ')}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#78716C]">Interested Training Topics</dt>
                      <dd className="text-[#1C1917]">{form.trainingInterests.join(', ')}</dd>
                    </div>
                    <div className="sm:col-span-2">
                      <dt className="text-xs text-[#78716C]">Interested KVK Activities</dt>
                      <dd className="text-[#1C1917]">{form.kvkActivities.join(', ')}</dd>
                    </div>
                    {(form.email || form.existingRegistrationNumber || form.additionalRequirements) && (
                      <div className="sm:col-span-2 pt-2 border-t border-[#E6DFD2] space-y-1 text-xs text-[#57534E]">
                        {form.email && <div>Email: {form.email}</div>}
                        {form.existingRegistrationNumber && (
                          <div>Existing Reg. No.: {form.existingRegistrationNumber}</div>
                        )}
                        {form.additionalRequirements && (
                          <div>Additional Requirements: {form.additionalRequirements}</div>
                        )}
                      </div>
                    )}
                  </dl>
                </div>
              </div>

              {/* Privacy Notice & Mandatory Consent */}
              <div className="bg-[#F4F0E8] border border-[#D6CEBE] rounded-xl p-5 space-y-4">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#143B27] shrink-0 mt-0.5" />
                  <div className="text-xs sm:text-sm text-[#44403C] leading-relaxed space-y-1">
                    <div className="font-semibold text-[#143B27]">
                      Privacy Notice &amp; Farmer Consent
                    </div>
                    <p>
                      Your submitted information is stored securely and accessible only to authorized
                      Krishi Vigyan Kendra, Anjora, Durg staff for coordinating agricultural training,
                      field demonstrations, Kisan Mobile Advisory outreach, and research-based
                      farming support. Registration does not automatically guarantee selection for any
                      training batch, subsidy, benefit, or government scheme.
                    </p>
                  </div>
                </div>

                <label className="flex items-start gap-3 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={form.consentAccepted}
                    onChange={(e) => updateField('consentAccepted', e.target.checked)}
                    className="mt-1 w-4 h-4 accent-[#143B27] shrink-0"
                  />
                  <span className="text-sm font-medium text-[#1C1917]">
                    I confirm that the details entered above are true to the best of my knowledge and
                    consent to Krishi Vigyan Kendra, Durg storing this profile for agricultural
                    training, demonstrations, and farmer-oriented activities.{' '}
                    <span className="text-[#B91C1C]">*</span>
                  </span>
                </label>
                {errors.consentAccepted && (
                  <p className="text-xs text-[#B91C1C]">{errors.consentAccepted}</p>
                )}
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="pt-4 border-t border-[#EDE8DE] flex flex-wrap items-center justify-between gap-4">
            {step > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#D6CEBE] hover:bg-[#F4F0E8] text-[#143B27] text-sm font-medium transition-colors cursor-pointer min-h-[44px]"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous Step</span>
              </button>
            ) : (
              <div />
            )}

            {step < 4 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-[#143B27] hover:bg-[#1B4D33] text-white text-sm font-semibold transition-colors cursor-pointer min-h-[44px]"
              >
                <span>Continue to Step {step + 1}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-[#D99B16] hover:bg-[#EAB334] disabled:opacity-60 text-[#0C2618] text-sm font-semibold transition-colors cursor-pointer min-h-[44px]"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{submitting ? 'Submitting Registration...' : 'Submit Registration'}</span>
              </button>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}
