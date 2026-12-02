import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

const FALLBACK_AUTH_SECRET = crypto.randomBytes(32).toString('hex');

function getAuthSecret(): string {
  const configured = process.env.AUTH_SECRET?.trim();
  return configured && configured.length >= 16 ? configured : FALLBACK_AUTH_SECRET;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  const actualBuf = crypto.scryptSync(password, salt, 64);
  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

export function verifyEnvPasscode(candidate: string, expected: string): boolean {
  const candidateHash = crypto.createHash('sha256').update(candidate).digest();
  const expectedHash = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(candidateHash, expectedHash);
}

export interface AuthTokenPayload {
  sub: string;
  email: string;
  role: 'admin';
  exp: number;
}

export function signAuthToken(email: string, sub = 'admin'): string {
  const payload: AuthTokenPayload = {
    sub,
    email,
    role: 'admin',
    exp: Date.now() + 8 * 60 * 60 * 1000, // 8 hours
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getAuthSecret())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyAuthToken(token: string): AuthTokenPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;

  const expectedSig = crypto
    .createHmac('sha256', getAuthSecret())
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as AuthTokenPayload;
    if (
      !parsed ||
      parsed.role !== 'admin' ||
      typeof parsed.email !== 'string' ||
      typeof parsed.exp !== 'number' ||
      Date.now() > parsed.exp
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required.' });
    return;
  }
  const token = header.slice('Bearer '.length).trim();
  const payload = verifyAuthToken(token);
  if (!payload) {
    res.status(401).json({ error: 'Invalid or expired administrator session.' });
    return;
  }
  (req as Request & { adminUser?: AuthTokenPayload }).adminUser = payload;
  next();
}

export function createRateLimiter(windowMs: number, maxRequests: number) {
  const hits = new Map<string, number[]>();

  return (req: Request, res: Response, next: NextFunction): void => {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const recent = (hits.get(ip) || []).filter((ts) => now - ts < windowMs);

    if (recent.length >= maxRequests) {
      const retryAfterSec = Math.ceil((windowMs - (now - recent[0])) / 1000);
      res.setHeader('Retry-After', String(retryAfterSec));
      res.status(429).json({
        error: `Too many requests from this network. Please wait ${retryAfterSec} seconds and try again.`,
      });
      return;
    }

    recent.push(now);
    hits.set(ip, recent);

    if (hits.size > 5000) {
      for (const [k, list] of hits.entries()) {
        if (list.every((ts) => now - ts >= windowMs)) hits.delete(k);
      }
    }

    next();
  };
}

export const SERVER_VALIDATION = {
  mobileRegex: /^[6-9][0-9]{9}$/,
  pinRegex: /^[1-9][0-9]{5}$/,
  emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  regIdRegex: /^KVK-DRG-[0-9]{4}-[A-Z0-9]{6}$/,
  genders: new Set(['Male', 'Female', 'Other', 'Prefer not to say', '']),
  categories: new Set(['Small', 'Marginal', 'Other', 'Prefer not to say']),
  units: new Set(['Acre', 'Hectare']),
  farmingTypes: new Set(['Crop farming', 'Horticulture', 'Dairy', 'Poultry', 'Fisheries', 'Other']),
  statuses: new Set(['Submitted', 'Under Review', 'Verified', 'Rejected']),
};

function cleanStr(val: unknown, maxLen: number): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function cleanStrArray(val: unknown, maxItems: number, maxItemLen: number): string[] {
  if (!Array.isArray(val)) return [];
  const out: string[] = [];
  for (const item of val) {
    if (typeof item === 'string') {
      const s = item.trim().slice(0, maxItemLen);
      if (s && !out.includes(s)) {
        out.push(s);
        if (out.length >= maxItems) break;
      }
    }
  }
  return out;
}

export interface CleanFarmerRegistrationPayload {
  fullName: string;
  guardianName: string;
  gender: string;
  ageOrDob: string;
  mobile: string;
  alternateMobile: string;
  village: string;
  gramPanchayat: string;
  block: string;
  district: string;
  state: string;
  pinCode: string;
  farmerCategory: 'Small' | 'Marginal' | 'Other' | 'Prefer not to say';
  landholdingSize: number;
  landholdingUnit: 'Acre' | 'Hectare';
  farmingType: string;
  majorCrops: string[];
  irrigationSource: string;
  trainingInterests: string[];
  kvkActivities: string[];
  email: string;
  existingRegistrationNumber: string;
  additionalRequirements: string;
  consentAccepted: boolean;
}

export function validateNewFarmerPayload(
  raw: unknown,
): { ok: true; data: CleanFarmerRegistrationPayload } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    return { ok: false, error: 'Invalid request body.' };
  }
  const b = raw as Record<string, unknown>;

  const fullName = cleanStr(b.fullName, 100);
  if (fullName.length < 2) return { ok: false, error: 'Farmer full name is required (min 2 characters).' };

  const guardianName = cleanStr(b.guardianName, 100);
  const gender = cleanStr(b.gender, 30);
  if (!SERVER_VALIDATION.genders.has(gender)) return { ok: false, error: 'Invalid gender value.' };

  const ageOrDob = cleanStr(b.ageOrDob, 20);
  const mobile = cleanStr(b.mobile, 10);
  if (!SERVER_VALIDATION.mobileRegex.test(mobile)) {
    return { ok: false, error: 'Please enter a valid 10-digit Indian mobile number starting with 6–9.' };
  }

  const alternateMobile = cleanStr(b.alternateMobile, 10);
  if (alternateMobile) {
    if (!SERVER_VALIDATION.mobileRegex.test(alternateMobile)) {
      return { ok: false, error: 'Alternate mobile must be a valid 10-digit Indian mobile number.' };
    }
    if (alternateMobile === mobile) {
      return { ok: false, error: 'Alternate mobile must be different from primary mobile.' };
    }
  }

  const village = cleanStr(b.village, 80);
  const gramPanchayat = cleanStr(b.gramPanchayat, 80);
  const block = cleanStr(b.block, 80);
  const district = cleanStr(b.district, 80);
  const state = cleanStr(b.state, 80);
  if (village.length < 2 || gramPanchayat.length < 2 || block.length < 2 || district.length < 2 || state.length < 2) {
    return { ok: false, error: 'Village, Gram Panchayat, Block, District, and State are all required.' };
  }

  const pinCode = cleanStr(b.pinCode, 6);
  if (!SERVER_VALIDATION.pinRegex.test(pinCode)) {
    return { ok: false, error: 'Please enter a valid 6-digit PIN code.' };
  }

  const farmerCategory = cleanStr(b.farmerCategory, 30) as CleanFarmerRegistrationPayload['farmerCategory'];
  if (!SERVER_VALIDATION.categories.has(farmerCategory)) {
    return { ok: false, error: 'Invalid farmer category.' };
  }

  const rawSize = Number(b.landholdingSize);
  if (!Number.isFinite(rawSize) || rawSize < 0 || rawSize > 10000) {
    return { ok: false, error: 'Landholding size must be a valid number between 0 and 10000.' };
  }
  const landholdingSize = Math.round(rawSize * 100) / 100;

  const landholdingUnit = cleanStr(b.landholdingUnit, 16) as 'Acre' | 'Hectare';
  if (!SERVER_VALIDATION.units.has(landholdingUnit)) {
    return { ok: false, error: 'Landholding unit must be Acre or Hectare.' };
  }

  const farmingType = cleanStr(b.farmingType, 40);
  if (!SERVER_VALIDATION.farmingTypes.has(farmingType)) {
    return { ok: false, error: 'Invalid farming type.' };
  }

  const majorCrops = cleanStrArray(b.majorCrops, 15, 80);
  if (majorCrops.length === 0) {
    return { ok: false, error: 'Select at least one major crop cultivated.' };
  }

  const irrigationSource = cleanStr(b.irrigationSource, 80);
  if (irrigationSource.length < 2) {
    return { ok: false, error: 'Primary irrigation source is required.' };
  }

  const trainingInterests = cleanStrArray(b.trainingInterests, 15, 100);
  if (trainingInterests.length === 0) {
    return { ok: false, error: 'Select at least one agricultural training topic.' };
  }

  const kvkActivities = cleanStrArray(b.kvkActivities, 12, 100);
  if (kvkActivities.length === 0) {
    return { ok: false, error: 'Select at least one KVK activity.' };
  }

  const email = cleanStr(b.email, 120);
  if (email && !SERVER_VALIDATION.emailRegex.test(email)) {
    return { ok: false, error: 'Invalid email address format.' };
  }

  const existingRegistrationNumber = cleanStr(b.existingRegistrationNumber, 50);
  const additionalRequirements = cleanStr(b.additionalRequirements, 500);

  if (b.consentAccepted !== true) {
    return { ok: false, error: 'Privacy consent confirmation is required.' };
  }

  return {
    ok: true,
    data: {
      fullName,
      guardianName,
      gender,
      ageOrDob,
      mobile,
      alternateMobile,
      village,
      gramPanchayat,
      block,
      district,
      state,
      pinCode,
      farmerCategory,
      landholdingSize,
      landholdingUnit,
      farmingType,
      majorCrops,
      irrigationSource,
      trainingInterests,
      kvkActivities,
      email,
      existingRegistrationNumber,
      additionalRequirements,
      consentAccepted: true,
    },
  };
}

export function generateRegistrationId(): string {
  const year = new Date().getFullYear();
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(6);
  let suffix = '';
  for (let i = 0; i < 6; i++) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }
  return `KVK-DRG-${year}-${suffix}`;
}

export function escapeCsvCell(value: unknown): string {
  const str = value === undefined || value === null ? '' : String(value);
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}
