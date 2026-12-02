export type FarmerGender = 'Male' | 'Female' | 'Other' | 'Prefer not to say' | '';
export type FarmerCategory = 'Small' | 'Marginal' | 'Other' | 'Prefer not to say';
export type LandholdingUnit = 'Acre' | 'Hectare';
export type FarmingType =
  | 'Crop farming'
  | 'Horticulture'
  | 'Dairy'
  | 'Poultry'
  | 'Fisheries'
  | 'Other';
export type RegistrationStatus = 'Submitted' | 'Under Review' | 'Verified' | 'Rejected';

export interface FarmerRegistrationInput {
  fullName: string;
  guardianName: string;
  gender: FarmerGender;
  ageOrDob: string;
  mobile: string;
  alternateMobile: string;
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
  majorCrops: string[];
  irrigationSource: string;
  trainingInterests: string[];
  kvkActivities: string[];
  email: string;
  existingRegistrationNumber: string;
  additionalRequirements: string;
  consentAccepted: boolean;
}

export interface FarmerRegistrationRecord {
  id: number;
  registrationId: string;
  fullName: string;
  guardianName: string;
  gender: FarmerGender;
  ageOrDob: string;
  mobile: string;
  alternateMobile: string;
  village: string;
  gramPanchayat: string;
  block: string;
  district: string;
  state: string;
  pinCode: string;
  farmerCategory: FarmerCategory;
  landholdingSize: number;
  landholdingUnit: LandholdingUnit;
  farmingType: FarmingType;
  majorCrops: string[];
  irrigationSource: string;
  trainingInterests: string[];
  kvkActivities: string[];
  email: string;
  existingRegistrationNumber: string;
  additionalRequirements: string;
  status: RegistrationStatus;
  consentAccepted: boolean;
  adminNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface RegistrationReceipt {
  registrationId: string;
  fullName: string;
  mobile: string;
  village: string;
  block: string;
  district: string;
  state: string;
  status: RegistrationStatus;
  submittedAtIso: string;
  farmingType: FarmingType;
  majorCrops: string[];
}

export interface AdminSummaryCounts {
  total: number;
  Submitted: number;
  'Under Review': number;
  Verified: number;
  Rejected: number;
}

export interface DateWiseReportRow {
  date: string;
  total: number;
  submitted: number;
  verified: number;
}

export const VALIDATION = {
  mobileRegex: /^[6-9][0-9]{9}$/,
  alternateMobileRegex: /^$|^[6-9][0-9]{9}$/,
  pinRegex: /^[1-9][0-9]{5}$/,
  regIdRegex: /^KVK-DRG-[0-9]{4}-[A-Z0-9]{6}$/,
  emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  maxFullName: 100,
  maxGuardianName: 100,
  maxAgeOrDob: 20,
  maxLocation: 80,
  maxIrrigation: 80,
  maxEmail: 120,
  maxExistingReg: 50,
  maxRequirements: 500,
  maxAdminNotes: 500,
  maxCrops: 15,
  maxTrainings: 15,
  maxActivities: 12,
};

export const DURG_BLOCKS = ['Durg', 'Dhamdha', 'Patan'] as const;

export const FARMER_CATEGORIES: FarmerCategory[] = [
  'Small',
  'Marginal',
  'Other',
  'Prefer not to say',
];

export const FARMING_TYPES: FarmingType[] = [
  'Crop farming',
  'Horticulture',
  'Dairy',
  'Poultry',
  'Fisheries',
  'Other',
];

export const MAJOR_CROP_OPTIONS = [
  'Paddy (Rice)',
  'Chickpea (Gram)',
  'Pigeon Pea (Arhar)',
  'Soybean',
  'Mustard',
  'Lathyrus (Tiwra)',
  'Wheat',
  'Tomato',
  'Brinjal',
  'Sponge Gourd',
  'Chilli',
  'Okra (Bhindi)',
  'Fodder Crops',
  'Other Crops',
] as const;

export const IRRIGATION_SOURCES = [
  'Rainfed',
  'Tube well / Borewell',
  'Canal Irrigation',
  'Farm Pond / Tank',
  'Dug Well',
  'Drip / Sprinkler Micro-Irrigation',
  'Other',
] as const;

export const TRAINING_TOPIC_OPTIONS = [
  'Crop Production & Agronomy',
  'Horticulture & Vegetable Cultivation',
  'Plant Protection & Pest Management',
  'Soil Health & Nutrient Management',
  'Livestock & Dairy Management',
  'Poultry & Fisheries Farming',
  'Oyster Mushroom Production',
  'Vermi-Composting & Organic Farming',
  'Farm Mechanization & Implements',
  'Food Processing & Nutrition',
] as const;

export const KVK_ACTIVITY_OPTIONS = [
  'Farmer & Youth Training Programmes',
  'Frontline Demonstrations (FLD)',
  'On-Farm Testing (OFT)',
  'Kisan Mobile Advisory (KMA SMS)',
  'Instructional Farm & Unit Visits',
  'Field Days & Kisan Mela',
  'Quality Seed & Planting Material',
] as const;

export const REGISTRATION_STATUSES: RegistrationStatus[] = [
  'Submitted',
  'Under Review',
  'Verified',
  'Rejected',
];

const COOLDOWN_STORAGE_KEY = 'kvk_durg_reg_cooldown_ts';
const COOLDOWN_MS = 60_000;

export function getRemainingCooldownSeconds(): number {
  try {
    const raw = localStorage.getItem(COOLDOWN_STORAGE_KEY);
    if (!raw) return 0;
    const elapsed = Date.now() - Number(raw);
    if (Number.isFinite(elapsed) && elapsed < COOLDOWN_MS) {
      return Math.ceil((COOLDOWN_MS - elapsed) / 1000);
    }
    return 0;
  } catch {
    return 0;
  }
}

export async function submitFarmerRegistration(
  raw: FarmerRegistrationInput,
): Promise<RegistrationReceipt> {
  const waitSec = getRemainingCooldownSeconds();
  if (waitSec > 0) {
    throw new Error(`RATE_LIMIT:${waitSec}`);
  }

  const response = await fetch('/api/registrations', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(raw),
  });

  const data = (await response.json().catch(() => ({}))) as Partial<RegistrationReceipt> & {
    error?: string;
  };

  if (!response.ok) {
    throw new Error(data.error || 'Unable to submit farmer registration.');
  }

  try {
    localStorage.setItem(COOLDOWN_STORAGE_KEY, String(Date.now()));
  } catch {
    // Ignore storage errors
  }

  return data as RegistrationReceipt;
}

export function formatRegistrationError(error: unknown): string {
  const msg = error instanceof Error ? error.message : String(error);
  if (msg.startsWith('RATE_LIMIT:')) {
    const secs = msg.split(':')[1] || '60';
    return `A registration was just submitted from this device. Please wait ${secs} seconds before submitting another entry.`;
  }
  return msg || 'Could not submit your registration due to a network or server error.';
}

export async function fetchAdminStatus(): Promise<{
  requiresSetup: boolean;
  envPasscodeActive: boolean;
}> {
  const res = await fetch('/api/admin/status');
  if (!res.ok) {
    throw new Error('Unable to reach KVK administration service.');
  }
  return res.json();
}

export async function setupFirstAdminAccount(
  email: string,
  displayName: string,
  password: string,
): Promise<{ token: string; email: string; displayName: string }> {
  const res = await fetch('/api/admin/setup', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, displayName, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Unable to create administrator account.');
  }
  return {
    token: data.token,
    email: data.admin.email,
    displayName: data.admin.displayName,
  };
}

export async function loginAdminAccount(
  email: string,
  password: string,
): Promise<{ token: string; email: string; displayName: string }> {
  const res = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Invalid credentials.');
  }
  return {
    token: data.token,
    email: data.admin.email,
    displayName: data.admin.displayName,
  };
}

export async function fetchAdminRegistrations(
  token: string,
  filters?: {
    search?: string;
    status?: string;
    block?: string;
    district?: string;
    village?: string;
    crop?: string;
    farmingType?: string;
  },
): Promise<{
  records: FarmerRegistrationRecord[];
  counts: AdminSummaryCounts;
  dateWiseReport: DateWiseReportRow[];
}> {
  const params = new URLSearchParams();
  if (filters?.search) params.set('search', filters.search);
  if (filters?.status && filters.status !== 'All') params.set('status', filters.status);
  if (filters?.block && filters.block !== 'All') params.set('block', filters.block);
  if (filters?.district && filters.district !== 'All') params.set('district', filters.district);
  if (filters?.village && filters.village !== 'All') params.set('village', filters.village);
  if (filters?.crop && filters.crop !== 'All') params.set('crop', filters.crop);
  if (filters?.farmingType && filters.farmingType !== 'All') {
    params.set('farmingType', filters.farmingType);
  }

  const qs = params.toString();
  const res = await fetch(`/api/admin/registrations${qs ? `?${qs}` : ''}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Unable to load farmer registrations.');
  }
  return data;
}

export async function updateFarmerRecordByAdmin(
  token: string,
  regId: string,
  updates: Partial<{
    fullName: string;
    guardianName: string;
    gender: FarmerGender;
    ageOrDob: string;
    alternateMobile: string;
    village: string;
    gramPanchayat: string;
    block: string;
    district: string;
    state: string;
    pinCode: string;
    farmerCategory: FarmerCategory;
    landholdingSize: number;
    landholdingUnit: LandholdingUnit;
    farmingType: FarmingType;
    irrigationSource: string;
    status: RegistrationStatus;
    adminNotes: string;
  }>,
): Promise<FarmerRegistrationRecord> {
  const res = await fetch(`/api/admin/registrations/${encodeURIComponent(regId)}`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(updates),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Unable to update farmer record.');
  }
  return data.record;
}

export async function deleteFarmerRecordByAdmin(token: string, regId: string): Promise<void> {
  const res = await fetch(`/api/admin/registrations/${encodeURIComponent(regId)}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || 'Unable to delete farmer record.');
  }
}

export async function downloadAdminCsvExport(
  token: string,
  filters?: {
    search?: string;
    status?: string;
    block?: string;
    district?: string;
    village?: string;
    crop?: string;
    farmingType?: string;
  },
): Promise<void> {
  const params = new URLSearchParams();
  if (filters?.search) params.set('search', filters.search);
  if (filters?.status && filters.status !== 'All') params.set('status', filters.status);
  if (filters?.block && filters.block !== 'All') params.set('block', filters.block);
  if (filters?.district && filters.district !== 'All') params.set('district', filters.district);
  if (filters?.village && filters.village !== 'All') params.set('village', filters.village);
  if (filters?.crop && filters.crop !== 'All') params.set('crop', filters.crop);
  if (filters?.farmingType && filters.farmingType !== 'All') {
    params.set('farmingType', filters.farmingType);
  }
  const qs = params.toString();
  const res = await fetch(`/api/admin/export.csv${qs ? `?${qs}` : ''}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!res.ok) {
    throw new Error('Unable to export CSV.');
  }
  const blob = await res.blob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const stamp = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.setAttribute('download', `kvk-durg-farmer-registrations-${stamp}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
