import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import mysql from 'mysql2/promise';
import type { Pool, RowDataPacket } from 'mysql2/promise';
import type { CleanFarmerRegistrationPayload } from './security.ts';

const require = createRequire(import.meta.url);

export interface FarmerRecord {
  id: number;
  registrationId: string;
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
  farmerCategory: string;
  landholdingSize: number;
  landholdingUnit: string;
  farmingType: string;
  majorCrops: string[];
  irrigationSource: string;
  trainingInterests: string[];
  kvkActivities: string[];
  email: string;
  existingRegistrationNumber: string;
  additionalRequirements: string;
  status: string;
  consentAccepted: boolean;
  adminNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminUserRecord {
  id: number;
  email: string;
  displayName: string;
  passwordHash: string;
  role: 'admin';
  createdAt: string;
}

export interface ListFilters {
  search?: string;
  status?: string;
  block?: string;
  district?: string;
  village?: string;
  farmingType?: string;
  crop?: string;
}

type DbMode = 'mysql' | 'sqlite-preview';

interface SqliteDbLike {
  exec: (sql: string) => void;
  prepare: (sql: string) => {
    run: (...args: unknown[]) => { changes?: number; lastInsertRowid?: number | bigint };
    get: (...args: unknown[]) => Record<string, unknown> | undefined;
    all: (...args: unknown[]) => Record<string, unknown>[];
  };
}

let dbMode: DbMode = 'mysql';
let mysqlPool: Pool | null = null;
let sqliteDb: SqliteDbLike | null = null;

function parseJsonArray(val: unknown): string[] {
  if (Array.isArray(val)) return val.map(String);
  if (typeof val === 'string') {
    try {
      const parsed = JSON.parse(val);
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
      return [];
    }
  }
  return [];
}

function toIsoString(val: unknown): string {
  if (val instanceof Date) return val.toISOString();
  if (typeof val === 'string' && val.trim()) {
    const normalized = val.includes('T') ? val : val.replace(' ', 'T') + 'Z';
    const d = new Date(normalized);
    return Number.isNaN(d.getTime()) ? val : d.toISOString();
  }
  return new Date().toISOString();
}

function mapFarmerRow(row: Record<string, unknown>): FarmerRecord {
  return {
    id: Number(row.id),
    registrationId: String(row.registration_id),
    fullName: String(row.full_name),
    guardianName: String(row.guardian_name ?? ''),
    gender: String(row.gender ?? ''),
    ageOrDob: String(row.age_or_dob ?? ''),
    mobile: String(row.mobile),
    alternateMobile: String(row.alternate_mobile ?? ''),
    village: String(row.village),
    gramPanchayat: String(row.gram_panchayat),
    block: String(row.block_name),
    district: String(row.district),
    state: String(row.state),
    pinCode: String(row.pin_code),
    farmerCategory: String(row.farmer_category),
    landholdingSize: Number(row.landholding_size ?? 0),
    landholdingUnit: String(row.landholding_unit),
    farmingType: String(row.farming_type),
    majorCrops: parseJsonArray(row.major_crops),
    irrigationSource: String(row.irrigation_source),
    trainingInterests: parseJsonArray(row.training_interests),
    kvkActivities: parseJsonArray(row.kvk_activities),
    email: String(row.email ?? ''),
    existingRegistrationNumber: String(row.existing_registration_number ?? ''),
    additionalRequirements: String(row.additional_requirements ?? ''),
    status: String(row.status),
    consentAccepted: Boolean(row.consent_accepted),
    adminNotes: String(row.admin_notes ?? ''),
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at),
  };
}

function isPreviewEnvironment(): boolean {
  if (process.env.NODE_ENV !== 'production') return true;
  if (process.env.K_SERVICE || process.env.K_REVISION) return true;
  if (process.env.APP_URL?.includes('.run.app')) return true;
  return false;
}

const MYSQL_SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS farmer_registrations (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    registration_id VARCHAR(32) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    guardian_name VARCHAR(100) DEFAULT '',
    gender VARCHAR(32) DEFAULT '',
    age_or_dob VARCHAR(24) DEFAULT '',
    mobile VARCHAR(10) NOT NULL,
    alternate_mobile VARCHAR(10) DEFAULT '',
    village VARCHAR(80) NOT NULL,
    gram_panchayat VARCHAR(80) NOT NULL,
    block_name VARCHAR(80) NOT NULL,
    district VARCHAR(80) NOT NULL DEFAULT 'Durg',
    state VARCHAR(80) NOT NULL DEFAULT 'Chhattisgarh',
    pin_code VARCHAR(6) NOT NULL,
    farmer_category ENUM('Small', 'Marginal', 'Other', 'Prefer not to say') NOT NULL DEFAULT 'Small',
    landholding_size DECIMAL(10, 2) NOT NULL DEFAULT 0.00,
    landholding_unit ENUM('Acre', 'Hectare') NOT NULL DEFAULT 'Acre',
    farming_type VARCHAR(40) NOT NULL DEFAULT 'Crop farming',
    major_crops JSON NOT NULL,
    irrigation_source VARCHAR(80) NOT NULL,
    training_interests JSON NOT NULL,
    kvk_activities JSON NOT NULL,
    email VARCHAR(120) DEFAULT '',
    existing_registration_number VARCHAR(50) DEFAULT '',
    additional_requirements VARCHAR(500) DEFAULT '',
    status ENUM('Submitted', 'Under Review', 'Verified', 'Rejected') NOT NULL DEFAULT 'Submitted',
    consent_accepted TINYINT(1) NOT NULL DEFAULT 1,
    admin_notes VARCHAR(500) DEFAULT '',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uniq_registration_id (registration_id),
    UNIQUE KEY uniq_mobile (mobile),
    KEY idx_status (status),
    KEY idx_block (block_name),
    KEY idx_district (district),
    KEY idx_created_at (created_at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
  `CREATE TABLE IF NOT EXISTS admin_users (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    email VARCHAR(120) NOT NULL,
    display_name VARCHAR(100) NOT NULL DEFAULT 'KVK Administrator',
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin') NOT NULL DEFAULT 'admin',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uniq_admin_email (email)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`,
];

async function connectAndMigrateMysql(): Promise<boolean> {
  const host = process.env.DB_HOST?.trim();
  const user = process.env.DB_USER?.trim();
  const database = process.env.DB_NAME?.trim();
  const port = Number(process.env.DB_PORT || 3306);
  const password = process.env.DB_PASSWORD ?? '';

  if (!host || !user || !database) {
    return false;
  }

  const candidatePool = mysql.createPool({
    host,
    port,
    user,
    password,
    database,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    connectTimeout: 4000,
    charset: 'utf8mb4',
  });

  try {
    for (const stmt of MYSQL_SCHEMA_STATEMENTS) {
      await candidatePool.query(stmt);
    }
    mysqlPool = candidatePool;
    dbMode = 'mysql';
    console.log(`[DB] Connected to Hostinger MySQL (${host}:${port}/${database}).`);
    return true;
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn(`[DB] MySQL unavailable at ${host}:${port} (${msg}).`);
    await candidatePool.end().catch(() => {});
    mysqlPool = null;
    return false;
  }
}

function initSqlitePreview(): { mode: DbMode } {
  dbMode = 'sqlite-preview';
  let dbPath: string;
  try {
    const dataDir = path.resolve(process.cwd(), 'data');
    fs.mkdirSync(dataDir, { recursive: true });
    dbPath = path.join(dataDir, 'kvk_durg_dev.sqlite');
    fs.accessSync(dataDir, fs.constants.W_OK);
  } catch {
    dbPath = path.join(os.tmpdir(), 'kvk_durg_dev.sqlite');
  }

  const { DatabaseSync } = require('node:sqlite') as {
    DatabaseSync: new (filename: string) => SqliteDbLike;
  };
  sqliteDb = new DatabaseSync(dbPath);
  sqliteDb.exec(`
    CREATE TABLE IF NOT EXISTS farmer_registrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      registration_id TEXT NOT NULL UNIQUE,
      full_name TEXT NOT NULL,
      guardian_name TEXT DEFAULT '',
      gender TEXT DEFAULT '',
      age_or_dob TEXT DEFAULT '',
      mobile TEXT NOT NULL UNIQUE,
      alternate_mobile TEXT DEFAULT '',
      village TEXT NOT NULL,
      gram_panchayat TEXT NOT NULL,
      block_name TEXT NOT NULL,
      district TEXT NOT NULL DEFAULT 'Durg',
      state TEXT NOT NULL DEFAULT 'Chhattisgarh',
      pin_code TEXT NOT NULL,
      farmer_category TEXT NOT NULL DEFAULT 'Small',
      landholding_size REAL NOT NULL DEFAULT 0,
      landholding_unit TEXT NOT NULL DEFAULT 'Acre',
      farming_type TEXT NOT NULL DEFAULT 'Crop farming',
      major_crops TEXT NOT NULL,
      irrigation_source TEXT NOT NULL,
      training_interests TEXT NOT NULL,
      kvk_activities TEXT NOT NULL,
      email TEXT DEFAULT '',
      existing_registration_number TEXT DEFAULT '',
      additional_requirements TEXT DEFAULT '',
      status TEXT NOT NULL DEFAULT 'Submitted',
      consent_accepted INTEGER NOT NULL DEFAULT 1,
      admin_notes TEXT DEFAULT '',
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL UNIQUE,
      display_name TEXT NOT NULL DEFAULT 'KVK Administrator',
      password_hash TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'admin',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    );
  `);

  console.log('[DB] Preview mode active using local SQLite; configure reachable Hostinger MySQL for production.');
  return { mode: 'sqlite-preview' };
}

export async function initDatabase(): Promise<{ mode: DbMode }> {
  const host = process.env.DB_HOST?.trim();
  const user = process.env.DB_USER?.trim();
  const database = process.env.DB_NAME?.trim();

  if (host && user && database) {
    const connected = await connectAndMigrateMysql();
    if (connected) {
      return { mode: 'mysql' };
    }
    if (isPreviewEnvironment()) {
      return initSqlitePreview();
    }
    dbMode = 'mysql';
    console.error(
      '[DB] Production MySQL connection failed at startup; API database routes will return 503 until MySQL becomes reachable.',
    );
    return { mode: 'mysql' };
  }

  if (isPreviewEnvironment()) {
    return initSqlitePreview();
  }

  dbMode = 'mysql';
  console.error(
    '[DB] Missing MySQL configuration in production (DB_HOST, DB_USER, DB_NAME); API database routes will return 503.',
  );
  return { mode: 'mysql' };
}

export function getDbMode(): DbMode {
  return dbMode;
}

export async function checkDbHealth(): Promise<{ connected: boolean; mode: DbMode }> {
  if (dbMode === 'mysql') {
    if (!mysqlPool) {
      await connectAndMigrateMysql();
    }
    if (mysqlPool) {
      await mysqlPool.query('SELECT 1');
      return { connected: true, mode: 'mysql' };
    }
    return { connected: false, mode: 'mysql' };
  }
  if (dbMode === 'sqlite-preview' && sqliteDb) {
    sqliteDb.prepare('SELECT 1 AS ok').get();
    return { connected: true, mode: 'sqlite-preview' };
  }
  return { connected: false, mode: dbMode };
}

async function ensureDbReady(): Promise<void> {
  if (dbMode === 'mysql' && !mysqlPool) {
    const ok = await connectAndMigrateMysql();
    if (!ok) {
      throw new Error('MySQL database is not connected.');
    }
  }
}

export class DuplicateMobileError extends Error {
  constructor() {
    super('This mobile number is already registered with KVK Durg.');
    this.name = 'DuplicateMobileError';
  }
}

export async function insertFarmerRegistration(
  registrationId: string,
  data: CleanFarmerRegistrationPayload,
): Promise<FarmerRecord> {
  await ensureDbReady();
  const cropsJson = JSON.stringify(data.majorCrops);
  const trainingJson = JSON.stringify(data.trainingInterests);
  const activityJson = JSON.stringify(data.kvkActivities);

  const params = [
    registrationId,
    data.fullName,
    data.guardianName,
    data.gender,
    data.ageOrDob,
    data.mobile,
    data.alternateMobile,
    data.village,
    data.gramPanchayat,
    data.block,
    data.district,
    data.state,
    data.pinCode,
    data.farmerCategory,
    data.landholdingSize,
    data.landholdingUnit,
    data.farmingType,
    cropsJson,
    data.irrigationSource,
    trainingJson,
    activityJson,
    data.email,
    data.existingRegistrationNumber,
    data.additionalRequirements,
    'Submitted',
    1,
    '',
  ];

  const insertSql = `
    INSERT INTO farmer_registrations (
      registration_id, full_name, guardian_name, gender, age_or_dob,
      mobile, alternate_mobile, village, gram_panchayat, block_name,
      district, state, pin_code, farmer_category, landholding_size,
      landholding_unit, farming_type, major_crops, irrigation_source,
      training_interests, kvk_activities, email, existing_registration_number,
      additional_requirements, status, consent_accepted, admin_notes
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  try {
    if (dbMode === 'mysql' && mysqlPool) {
      await mysqlPool.execute(insertSql, params);
    } else if (sqliteDb) {
      sqliteDb.prepare(insertSql).run(...params);
    } else {
      throw new Error('Database not initialized.');
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    const code = (err as { code?: string })?.code;
    if (
      code === 'ER_DUP_ENTRY' ||
      code === 'SQLITE_CONSTRAINT_UNIQUE' ||
      msg.includes('uniq_mobile') ||
      msg.includes('UNIQUE constraint failed: farmer_registrations.mobile')
    ) {
      throw new DuplicateMobileError();
    }
    throw err;
  }

  const created = await findFarmerByRegId(registrationId);
  if (!created) throw new Error('Registration saved but could not be retrieved.');
  return created;
}

export async function findFarmerByRegId(registrationId: string): Promise<FarmerRecord | null> {
  await ensureDbReady();
  const sql = 'SELECT * FROM farmer_registrations WHERE registration_id = ? LIMIT 1';
  if (dbMode === 'mysql' && mysqlPool) {
    const [rows] = await mysqlPool.execute<RowDataPacket[]>(sql, [registrationId]);
    return rows[0] ? mapFarmerRow(rows[0]) : null;
  }
  if (sqliteDb) {
    const row = sqliteDb.prepare(sql).get(registrationId);
    return row ? mapFarmerRow(row) : null;
  }
  return null;
}

export async function listFarmerRegistrations(filters: ListFilters = {}): Promise<FarmerRecord[]> {
  await ensureDbReady();
  const whereClauses: string[] = [];
  const params: (string | number | boolean | null)[] = [];

  if (filters.search && filters.search.trim()) {
    const like = `%${filters.search.trim()}%`;
    whereClauses.push(
      '(full_name LIKE ? OR mobile LIKE ? OR registration_id LIKE ? OR village LIKE ?)',
    );
    params.push(like, like, like, like);
  }
  if (filters.status && filters.status !== 'All') {
    whereClauses.push('status = ?');
    params.push(filters.status);
  }
  if (filters.block && filters.block !== 'All') {
    whereClauses.push('block_name = ?');
    params.push(filters.block);
  }
  if (filters.district && filters.district !== 'All') {
    whereClauses.push('district = ?');
    params.push(filters.district);
  }
  if (filters.village && filters.village !== 'All') {
    whereClauses.push('village = ?');
    params.push(filters.village);
  }
  if (filters.farmingType && filters.farmingType !== 'All') {
    whereClauses.push('farming_type = ?');
    params.push(filters.farmingType);
  }

  const whereSql = whereClauses.length > 0 ? `WHERE ${whereClauses.join(' AND ')}` : '';
  const sql = `SELECT * FROM farmer_registrations ${whereSql} ORDER BY created_at DESC, id DESC`;

  let records: FarmerRecord[] = [];
  if (dbMode === 'mysql' && mysqlPool) {
    const [rows] = await mysqlPool.execute<RowDataPacket[]>(sql, params);
    records = rows.map((r) => mapFarmerRow(r));
  } else if (sqliteDb) {
    const rows = sqliteDb.prepare(sql).all(...params);
    records = rows.map((r) => mapFarmerRow(r));
  }

  if (filters.crop && filters.crop !== 'All') {
    const targetCrop = filters.crop;
    records = records.filter((r) => r.majorCrops.includes(targetCrop));
  }

  return records;
}

const MUTABLE_COLUMN_MAP: Record<string, string> = {
  fullName: 'full_name',
  guardianName: 'guardian_name',
  gender: 'gender',
  ageOrDob: 'age_or_dob',
  alternateMobile: 'alternate_mobile',
  village: 'village',
  gramPanchayat: 'gram_panchayat',
  block: 'block_name',
  district: 'district',
  state: 'state',
  pinCode: 'pin_code',
  farmerCategory: 'farmer_category',
  landholdingSize: 'landholding_size',
  landholdingUnit: 'landholding_unit',
  farmingType: 'farming_type',
  majorCrops: 'major_crops',
  irrigationSource: 'irrigation_source',
  trainingInterests: 'training_interests',
  kvkActivities: 'kvk_activities',
  email: 'email',
  existingRegistrationNumber: 'existing_registration_number',
  additionalRequirements: 'additional_requirements',
  status: 'status',
  adminNotes: 'admin_notes',
};

export async function updateFarmerRecord(
  registrationId: string,
  updates: Record<string, unknown>,
): Promise<FarmerRecord | null> {
  await ensureDbReady();
  const setClauses: string[] = [];
  const params: (string | number | boolean | null)[] = [];

  for (const [key, colName] of Object.entries(MUTABLE_COLUMN_MAP)) {
    if (updates[key] !== undefined) {
      setClauses.push(`${colName} = ?`);
      if (key === 'majorCrops' || key === 'trainingInterests' || key === 'kvkActivities') {
        params.push(JSON.stringify(updates[key]));
      } else {
        const v = updates[key];
        params.push(
          typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean' || v === null
            ? v
            : String(v),
        );
      }
    }
  }

  if (setClauses.length === 0) {
    return findFarmerByRegId(registrationId);
  }

  if (dbMode === 'sqlite-preview') {
    setClauses.push("updated_at = datetime('now')");
  }

  params.push(registrationId);
  const sql = `UPDATE farmer_registrations SET ${setClauses.join(', ')} WHERE registration_id = ?`;

  if (dbMode === 'mysql' && mysqlPool) {
    await mysqlPool.execute(sql, params);
  } else if (sqliteDb) {
    sqliteDb.prepare(sql).run(...params);
  }

  return findFarmerByRegId(registrationId);
}

export async function deleteFarmerRecord(registrationId: string): Promise<boolean> {
  await ensureDbReady();
  const sql = 'DELETE FROM farmer_registrations WHERE registration_id = ?';
  if (dbMode === 'mysql' && mysqlPool) {
    const [result] = await mysqlPool.execute(sql, [registrationId]);
    const affected = (result as { affectedRows?: number }).affectedRows ?? 0;
    return affected > 0;
  }
  if (sqliteDb) {
    const res = sqliteDb.prepare(sql).run(registrationId);
    return (res.changes ?? 0) > 0;
  }
  return false;
}

export async function countAdminUsers(): Promise<number> {
  await ensureDbReady();
  const sql = 'SELECT COUNT(*) AS cnt FROM admin_users';
  if (dbMode === 'mysql' && mysqlPool) {
    const [rows] = await mysqlPool.query<RowDataPacket[]>(sql);
    return Number(rows[0]?.cnt ?? 0);
  }
  if (sqliteDb) {
    const row = sqliteDb.prepare(sql).get();
    return Number(row?.cnt ?? 0);
  }
  return 0;
}

export async function findAdminByEmail(email: string): Promise<AdminUserRecord | null> {
  await ensureDbReady();
  const sql = 'SELECT * FROM admin_users WHERE email = ? LIMIT 1';
  const normalized = email.trim().toLowerCase();
  if (dbMode === 'mysql' && mysqlPool) {
    const [rows] = await mysqlPool.execute<RowDataPacket[]>(sql, [normalized]);
    const r = rows[0];
    if (!r) return null;
    return {
      id: Number(r.id),
      email: String(r.email),
      displayName: String(r.display_name),
      passwordHash: String(r.password_hash),
      role: 'admin',
      createdAt: toIsoString(r.created_at),
    };
  }
  if (sqliteDb) {
    const r = sqliteDb.prepare(sql).get(normalized);
    if (!r) return null;
    return {
      id: Number(r.id),
      email: String(r.email),
      displayName: String(r.display_name),
      passwordHash: String(r.password_hash),
      role: 'admin',
      createdAt: toIsoString(r.created_at),
    };
  }
  return null;
}

export async function createFirstAdminUser(
  email: string,
  displayName: string,
  passwordHash: string,
): Promise<AdminUserRecord> {
  const existingCount = await countAdminUsers();
  if (existingCount > 0) {
    throw new Error('ADMIN_ALREADY_CONFIGURED');
  }

  const normalized = email.trim().toLowerCase();
  const cleanName = displayName.trim().slice(0, 100) || 'KVK Administrator';
  const sql = 'INSERT INTO admin_users (email, display_name, password_hash, role) VALUES (?, ?, ?, ?)';

  if (dbMode === 'mysql' && mysqlPool) {
    await mysqlPool.execute(sql, [normalized, cleanName, passwordHash, 'admin']);
  } else if (sqliteDb) {
    sqliteDb.prepare(sql).run(normalized, cleanName, passwordHash, 'admin');
  }

  const created = await findAdminByEmail(normalized);
  if (!created) throw new Error('Failed to create administrator record.');
  return created;
}
