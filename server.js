// server.ts
import "dotenv/config";
import path2 from "node:path";
import fs2 from "node:fs";
import express from "express";

// server/db.ts
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { createRequire } from "node:module";
import mysql from "mysql2/promise";
var require2 = createRequire(import.meta.url);
var dbMode = "mysql";
var mysqlPool = null;
var sqliteDb = null;
function parseJsonArray(val) {
  if (Array.isArray(val)) return val.map(String);
  if (typeof val === "string") {
    try {
      const parsed = JSON.parse(val);
      return Array.isArray(parsed) ? parsed.map(String) : [];
    } catch {
      return [];
    }
  }
  return [];
}
function toIsoString(val) {
  if (val instanceof Date) return val.toISOString();
  if (typeof val === "string" && val.trim()) {
    const normalized = val.includes("T") ? val : val.replace(" ", "T") + "Z";
    const d = new Date(normalized);
    return Number.isNaN(d.getTime()) ? val : d.toISOString();
  }
  return (/* @__PURE__ */ new Date()).toISOString();
}
function mapFarmerRow(row) {
  return {
    id: Number(row.id),
    registrationId: String(row.registration_id),
    fullName: String(row.full_name),
    guardianName: String(row.guardian_name ?? ""),
    gender: String(row.gender ?? ""),
    ageOrDob: String(row.age_or_dob ?? ""),
    mobile: String(row.mobile),
    alternateMobile: String(row.alternate_mobile ?? ""),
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
    email: String(row.email ?? ""),
    existingRegistrationNumber: String(row.existing_registration_number ?? ""),
    additionalRequirements: String(row.additional_requirements ?? ""),
    status: String(row.status),
    consentAccepted: Boolean(row.consent_accepted),
    adminNotes: String(row.admin_notes ?? ""),
    createdAt: toIsoString(row.created_at),
    updatedAt: toIsoString(row.updated_at)
  };
}
function isPreviewEnvironment() {
  if (process.env.NODE_ENV !== "production") return true;
  if (process.env.K_SERVICE || process.env.K_REVISION) return true;
  if (process.env.APP_URL?.includes(".run.app")) return true;
  return false;
}
var MYSQL_SCHEMA_STATEMENTS = [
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
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;`
];
async function connectAndMigrateMysql() {
  const host = process.env.DB_HOST?.trim();
  const user = process.env.DB_USER?.trim();
  const database = process.env.DB_NAME?.trim();
  const port = Number(process.env.DB_PORT || 3306);
  const password = process.env.DB_PASSWORD ?? "";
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
    connectTimeout: 4e3,
    charset: "utf8mb4"
  });
  try {
    for (const stmt of MYSQL_SCHEMA_STATEMENTS) {
      await candidatePool.query(stmt);
    }
    mysqlPool = candidatePool;
    dbMode = "mysql";
    console.log(`[DB] Connected to Hostinger MySQL (${host}:${port}/${database}).`);
    return true;
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.warn(`[DB] MySQL unavailable at ${host}:${port} (${msg}).`);
    await candidatePool.end().catch(() => {
    });
    mysqlPool = null;
    return false;
  }
}
function initSqlitePreview() {
  dbMode = "sqlite-preview";
  let dbPath;
  try {
    const dataDir = path.resolve(process.cwd(), "data");
    fs.mkdirSync(dataDir, { recursive: true });
    dbPath = path.join(dataDir, "kvk_durg_dev.sqlite");
    fs.accessSync(dataDir, fs.constants.W_OK);
  } catch {
    dbPath = path.join(os.tmpdir(), "kvk_durg_dev.sqlite");
  }
  const { DatabaseSync } = require2("node:sqlite");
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
  console.log("[DB] Preview mode active using local SQLite; configure reachable Hostinger MySQL for production.");
  return { mode: "sqlite-preview" };
}
async function initDatabase() {
  const host = process.env.DB_HOST?.trim();
  const user = process.env.DB_USER?.trim();
  const database = process.env.DB_NAME?.trim();
  if (host && user && database) {
    const connected = await connectAndMigrateMysql();
    if (connected) {
      return { mode: "mysql" };
    }
    if (isPreviewEnvironment()) {
      return initSqlitePreview();
    }
    dbMode = "mysql";
    console.error(
      "[DB] Production MySQL connection failed at startup; API database routes will return 503 until MySQL becomes reachable."
    );
    return { mode: "mysql" };
  }
  if (isPreviewEnvironment()) {
    return initSqlitePreview();
  }
  dbMode = "mysql";
  console.error(
    "[DB] Missing MySQL configuration in production (DB_HOST, DB_USER, DB_NAME); API database routes will return 503."
  );
  return { mode: "mysql" };
}
async function checkDbHealth() {
  if (dbMode === "mysql") {
    if (!mysqlPool) {
      await connectAndMigrateMysql();
    }
    if (mysqlPool) {
      await mysqlPool.query("SELECT 1");
      return { connected: true, mode: "mysql" };
    }
    return { connected: false, mode: "mysql" };
  }
  if (dbMode === "sqlite-preview" && sqliteDb) {
    sqliteDb.prepare("SELECT 1 AS ok").get();
    return { connected: true, mode: "sqlite-preview" };
  }
  return { connected: false, mode: dbMode };
}
async function ensureDbReady() {
  if (dbMode === "mysql" && !mysqlPool) {
    const ok = await connectAndMigrateMysql();
    if (!ok) {
      throw new Error("MySQL database is not connected.");
    }
  }
}
var DuplicateMobileError = class extends Error {
  constructor() {
    super("This mobile number is already registered with KVK Durg.");
    this.name = "DuplicateMobileError";
  }
};
async function insertFarmerRegistration(registrationId, data) {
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
    "Submitted",
    1,
    ""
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
    if (dbMode === "mysql" && mysqlPool) {
      await mysqlPool.execute(insertSql, params);
    } else if (sqliteDb) {
      sqliteDb.prepare(insertSql).run(...params);
    } else {
      throw new Error("Database not initialized.");
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    const code = err?.code;
    if (code === "ER_DUP_ENTRY" || code === "SQLITE_CONSTRAINT_UNIQUE" || msg.includes("uniq_mobile") || msg.includes("UNIQUE constraint failed: farmer_registrations.mobile")) {
      throw new DuplicateMobileError();
    }
    throw err;
  }
  const created = await findFarmerByRegId(registrationId);
  if (!created) throw new Error("Registration saved but could not be retrieved.");
  return created;
}
async function findFarmerByRegId(registrationId) {
  await ensureDbReady();
  const sql = "SELECT * FROM farmer_registrations WHERE registration_id = ? LIMIT 1";
  if (dbMode === "mysql" && mysqlPool) {
    const [rows] = await mysqlPool.execute(sql, [registrationId]);
    return rows[0] ? mapFarmerRow(rows[0]) : null;
  }
  if (sqliteDb) {
    const row = sqliteDb.prepare(sql).get(registrationId);
    return row ? mapFarmerRow(row) : null;
  }
  return null;
}
async function listFarmerRegistrations(filters = {}) {
  await ensureDbReady();
  const whereClauses = [];
  const params = [];
  if (filters.search && filters.search.trim()) {
    const like = `%${filters.search.trim()}%`;
    whereClauses.push(
      "(full_name LIKE ? OR mobile LIKE ? OR registration_id LIKE ? OR village LIKE ?)"
    );
    params.push(like, like, like, like);
  }
  if (filters.status && filters.status !== "All") {
    whereClauses.push("status = ?");
    params.push(filters.status);
  }
  if (filters.block && filters.block !== "All") {
    whereClauses.push("block_name = ?");
    params.push(filters.block);
  }
  if (filters.district && filters.district !== "All") {
    whereClauses.push("district = ?");
    params.push(filters.district);
  }
  if (filters.village && filters.village !== "All") {
    whereClauses.push("village = ?");
    params.push(filters.village);
  }
  if (filters.farmingType && filters.farmingType !== "All") {
    whereClauses.push("farming_type = ?");
    params.push(filters.farmingType);
  }
  const whereSql = whereClauses.length > 0 ? `WHERE ${whereClauses.join(" AND ")}` : "";
  const sql = `SELECT * FROM farmer_registrations ${whereSql} ORDER BY created_at DESC, id DESC`;
  let records = [];
  if (dbMode === "mysql" && mysqlPool) {
    const [rows] = await mysqlPool.execute(sql, params);
    records = rows.map((r) => mapFarmerRow(r));
  } else if (sqliteDb) {
    const rows = sqliteDb.prepare(sql).all(...params);
    records = rows.map((r) => mapFarmerRow(r));
  }
  if (filters.crop && filters.crop !== "All") {
    const targetCrop = filters.crop;
    records = records.filter((r) => r.majorCrops.includes(targetCrop));
  }
  return records;
}
var MUTABLE_COLUMN_MAP = {
  fullName: "full_name",
  guardianName: "guardian_name",
  gender: "gender",
  ageOrDob: "age_or_dob",
  alternateMobile: "alternate_mobile",
  village: "village",
  gramPanchayat: "gram_panchayat",
  block: "block_name",
  district: "district",
  state: "state",
  pinCode: "pin_code",
  farmerCategory: "farmer_category",
  landholdingSize: "landholding_size",
  landholdingUnit: "landholding_unit",
  farmingType: "farming_type",
  majorCrops: "major_crops",
  irrigationSource: "irrigation_source",
  trainingInterests: "training_interests",
  kvkActivities: "kvk_activities",
  email: "email",
  existingRegistrationNumber: "existing_registration_number",
  additionalRequirements: "additional_requirements",
  status: "status",
  adminNotes: "admin_notes"
};
async function updateFarmerRecord(registrationId, updates) {
  await ensureDbReady();
  const setClauses = [];
  const params = [];
  for (const [key, colName] of Object.entries(MUTABLE_COLUMN_MAP)) {
    if (updates[key] !== void 0) {
      setClauses.push(`${colName} = ?`);
      if (key === "majorCrops" || key === "trainingInterests" || key === "kvkActivities") {
        params.push(JSON.stringify(updates[key]));
      } else {
        const v = updates[key];
        params.push(
          typeof v === "string" || typeof v === "number" || typeof v === "boolean" || v === null ? v : String(v)
        );
      }
    }
  }
  if (setClauses.length === 0) {
    return findFarmerByRegId(registrationId);
  }
  if (dbMode === "sqlite-preview") {
    setClauses.push("updated_at = datetime('now')");
  }
  params.push(registrationId);
  const sql = `UPDATE farmer_registrations SET ${setClauses.join(", ")} WHERE registration_id = ?`;
  if (dbMode === "mysql" && mysqlPool) {
    await mysqlPool.execute(sql, params);
  } else if (sqliteDb) {
    sqliteDb.prepare(sql).run(...params);
  }
  return findFarmerByRegId(registrationId);
}
async function deleteFarmerRecord(registrationId) {
  await ensureDbReady();
  const sql = "DELETE FROM farmer_registrations WHERE registration_id = ?";
  if (dbMode === "mysql" && mysqlPool) {
    const [result] = await mysqlPool.execute(sql, [registrationId]);
    const affected = result.affectedRows ?? 0;
    return affected > 0;
  }
  if (sqliteDb) {
    const res = sqliteDb.prepare(sql).run(registrationId);
    return (res.changes ?? 0) > 0;
  }
  return false;
}
async function countAdminUsers() {
  await ensureDbReady();
  const sql = "SELECT COUNT(*) AS cnt FROM admin_users";
  if (dbMode === "mysql" && mysqlPool) {
    const [rows] = await mysqlPool.query(sql);
    return Number(rows[0]?.cnt ?? 0);
  }
  if (sqliteDb) {
    const row = sqliteDb.prepare(sql).get();
    return Number(row?.cnt ?? 0);
  }
  return 0;
}
async function findAdminByEmail(email) {
  await ensureDbReady();
  const sql = "SELECT * FROM admin_users WHERE email = ? LIMIT 1";
  const normalized = email.trim().toLowerCase();
  if (dbMode === "mysql" && mysqlPool) {
    const [rows] = await mysqlPool.execute(sql, [normalized]);
    const r = rows[0];
    if (!r) return null;
    return {
      id: Number(r.id),
      email: String(r.email),
      displayName: String(r.display_name),
      passwordHash: String(r.password_hash),
      role: "admin",
      createdAt: toIsoString(r.created_at)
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
      role: "admin",
      createdAt: toIsoString(r.created_at)
    };
  }
  return null;
}
async function createFirstAdminUser(email, displayName, passwordHash) {
  const existingCount = await countAdminUsers();
  if (existingCount > 0) {
    throw new Error("ADMIN_ALREADY_CONFIGURED");
  }
  const normalized = email.trim().toLowerCase();
  const cleanName = displayName.trim().slice(0, 100) || "KVK Administrator";
  const sql = "INSERT INTO admin_users (email, display_name, password_hash, role) VALUES (?, ?, ?, ?)";
  if (dbMode === "mysql" && mysqlPool) {
    await mysqlPool.execute(sql, [normalized, cleanName, passwordHash, "admin"]);
  } else if (sqliteDb) {
    sqliteDb.prepare(sql).run(normalized, cleanName, passwordHash, "admin");
  }
  const created = await findAdminByEmail(normalized);
  if (!created) throw new Error("Failed to create administrator record.");
  return created;
}

// server/security.ts
import crypto from "node:crypto";
var FALLBACK_AUTH_SECRET = crypto.randomBytes(32).toString("hex");
function getAuthSecret() {
  const configured = process.env.AUTH_SECRET?.trim();
  return configured && configured.length >= 16 ? configured : FALLBACK_AUTH_SECRET;
}
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString("hex");
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `${salt}:${derived}`;
}
function verifyPassword(password, storedHash) {
  const parts = storedHash.split(":");
  if (parts.length !== 2) return false;
  const [salt, expectedHex] = parts;
  if (!salt || !expectedHex) return false;
  const expectedBuf = Buffer.from(expectedHex, "hex");
  const actualBuf = crypto.scryptSync(password, salt, 64);
  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}
function verifyEnvPasscode(candidate, expected) {
  const candidateHash = crypto.createHash("sha256").update(candidate).digest();
  const expectedHash = crypto.createHash("sha256").update(expected).digest();
  return crypto.timingSafeEqual(candidateHash, expectedHash);
}
function signAuthToken(email, sub = "admin") {
  const payload = {
    sub,
    email,
    role: "admin",
    exp: Date.now() + 8 * 60 * 60 * 1e3
    // 8 hours
  };
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", getAuthSecret()).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}
function verifyAuthToken(token) {
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;
  const expectedSig = crypto.createHmac("sha256", getAuthSecret()).update(encoded).digest("base64url");
  const sigBuf = Buffer.from(sig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    if (!parsed || parsed.role !== "admin" || typeof parsed.email !== "string" || typeof parsed.exp !== "number" || Date.now() > parsed.exp) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}
function requireAdminAuth(req, res, next) {
  const header = req.headers.authorization || "";
  if (!header.startsWith("Bearer ")) {
    res.status(401).json({ error: "Authentication required." });
    return;
  }
  const token = header.slice("Bearer ".length).trim();
  const payload = verifyAuthToken(token);
  if (!payload) {
    res.status(401).json({ error: "Invalid or expired administrator session." });
    return;
  }
  req.adminUser = payload;
  next();
}
function createRateLimiter(windowMs, maxRequests) {
  const hits = /* @__PURE__ */ new Map();
  return (req, res, next) => {
    const ip = req.ip || req.socket.remoteAddress || "unknown";
    const now = Date.now();
    const recent = (hits.get(ip) || []).filter((ts) => now - ts < windowMs);
    if (recent.length >= maxRequests) {
      const retryAfterSec = Math.ceil((windowMs - (now - recent[0])) / 1e3);
      res.setHeader("Retry-After", String(retryAfterSec));
      res.status(429).json({
        error: `Too many requests from this network. Please wait ${retryAfterSec} seconds and try again.`
      });
      return;
    }
    recent.push(now);
    hits.set(ip, recent);
    if (hits.size > 5e3) {
      for (const [k, list] of hits.entries()) {
        if (list.every((ts) => now - ts >= windowMs)) hits.delete(k);
      }
    }
    next();
  };
}
var SERVER_VALIDATION = {
  mobileRegex: /^[6-9][0-9]{9}$/,
  pinRegex: /^[1-9][0-9]{5}$/,
  emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  regIdRegex: /^KVK-DRG-[0-9]{4}-[A-Z0-9]{6}$/,
  genders: /* @__PURE__ */ new Set(["Male", "Female", "Other", "Prefer not to say", ""]),
  categories: /* @__PURE__ */ new Set(["Small", "Marginal", "Other", "Prefer not to say"]),
  units: /* @__PURE__ */ new Set(["Acre", "Hectare"]),
  farmingTypes: /* @__PURE__ */ new Set(["Crop farming", "Horticulture", "Dairy", "Poultry", "Fisheries", "Other"]),
  statuses: /* @__PURE__ */ new Set(["Submitted", "Under Review", "Verified", "Rejected"])
};
function cleanStr(val, maxLen) {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}
function cleanStrArray(val, maxItems, maxItemLen) {
  if (!Array.isArray(val)) return [];
  const out = [];
  for (const item of val) {
    if (typeof item === "string") {
      const s = item.trim().slice(0, maxItemLen);
      if (s && !out.includes(s)) {
        out.push(s);
        if (out.length >= maxItems) break;
      }
    }
  }
  return out;
}
function validateNewFarmerPayload(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    return { ok: false, error: "Invalid request body." };
  }
  const b = raw;
  const fullName = cleanStr(b.fullName, 100);
  if (fullName.length < 2) return { ok: false, error: "Farmer full name is required (min 2 characters)." };
  const guardianName = cleanStr(b.guardianName, 100);
  const gender = cleanStr(b.gender, 30);
  if (!SERVER_VALIDATION.genders.has(gender)) return { ok: false, error: "Invalid gender value." };
  const ageOrDob = cleanStr(b.ageOrDob, 20);
  const mobile = cleanStr(b.mobile, 10);
  if (!SERVER_VALIDATION.mobileRegex.test(mobile)) {
    return { ok: false, error: "Please enter a valid 10-digit Indian mobile number starting with 6\u20139." };
  }
  const alternateMobile = cleanStr(b.alternateMobile, 10);
  if (alternateMobile) {
    if (!SERVER_VALIDATION.mobileRegex.test(alternateMobile)) {
      return { ok: false, error: "Alternate mobile must be a valid 10-digit Indian mobile number." };
    }
    if (alternateMobile === mobile) {
      return { ok: false, error: "Alternate mobile must be different from primary mobile." };
    }
  }
  const village = cleanStr(b.village, 80);
  const gramPanchayat = cleanStr(b.gramPanchayat, 80);
  const block = cleanStr(b.block, 80);
  const district = cleanStr(b.district, 80);
  const state = cleanStr(b.state, 80);
  if (village.length < 2 || gramPanchayat.length < 2 || block.length < 2 || district.length < 2 || state.length < 2) {
    return { ok: false, error: "Village, Gram Panchayat, Block, District, and State are all required." };
  }
  const pinCode = cleanStr(b.pinCode, 6);
  if (!SERVER_VALIDATION.pinRegex.test(pinCode)) {
    return { ok: false, error: "Please enter a valid 6-digit PIN code." };
  }
  const farmerCategory = cleanStr(b.farmerCategory, 30);
  if (!SERVER_VALIDATION.categories.has(farmerCategory)) {
    return { ok: false, error: "Invalid farmer category." };
  }
  const rawSize = Number(b.landholdingSize);
  if (!Number.isFinite(rawSize) || rawSize < 0 || rawSize > 1e4) {
    return { ok: false, error: "Landholding size must be a valid number between 0 and 10000." };
  }
  const landholdingSize = Math.round(rawSize * 100) / 100;
  const landholdingUnit = cleanStr(b.landholdingUnit, 16);
  if (!SERVER_VALIDATION.units.has(landholdingUnit)) {
    return { ok: false, error: "Landholding unit must be Acre or Hectare." };
  }
  const farmingType = cleanStr(b.farmingType, 40);
  if (!SERVER_VALIDATION.farmingTypes.has(farmingType)) {
    return { ok: false, error: "Invalid farming type." };
  }
  const majorCrops = cleanStrArray(b.majorCrops, 15, 80);
  if (majorCrops.length === 0) {
    return { ok: false, error: "Select at least one major crop cultivated." };
  }
  const irrigationSource = cleanStr(b.irrigationSource, 80);
  if (irrigationSource.length < 2) {
    return { ok: false, error: "Primary irrigation source is required." };
  }
  const trainingInterests = cleanStrArray(b.trainingInterests, 15, 100);
  if (trainingInterests.length === 0) {
    return { ok: false, error: "Select at least one agricultural training topic." };
  }
  const kvkActivities = cleanStrArray(b.kvkActivities, 12, 100);
  if (kvkActivities.length === 0) {
    return { ok: false, error: "Select at least one KVK activity." };
  }
  const email = cleanStr(b.email, 120);
  if (email && !SERVER_VALIDATION.emailRegex.test(email)) {
    return { ok: false, error: "Invalid email address format." };
  }
  const existingRegistrationNumber = cleanStr(b.existingRegistrationNumber, 50);
  const additionalRequirements = cleanStr(b.additionalRequirements, 500);
  if (b.consentAccepted !== true) {
    return { ok: false, error: "Privacy consent confirmation is required." };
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
      consentAccepted: true
    }
  };
}
function generateRegistrationId() {
  const year = (/* @__PURE__ */ new Date()).getFullYear();
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const bytes = crypto.randomBytes(6);
  let suffix = "";
  for (let i = 0; i < 6; i++) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }
  return `KVK-DRG-${year}-${suffix}`;
}
function escapeCsvCell(value) {
  const str = value === void 0 || value === null ? "" : String(value);
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${safe.replace(/"/g, '""')}"`;
}

// server.ts
async function startServer() {
  const { mode } = await initDatabase();
  const app = express();
  app.set("trust proxy", 1);
  app.disable("x-powered-by");
  app.use((_req, res, next) => {
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
    next();
  });
  app.use(express.json({ limit: "64kb" }));
  const registrationLimiter = createRateLimiter(15 * 60 * 1e3, 10);
  const loginLimiter = createRateLimiter(15 * 60 * 1e3, 15);
  app.get("/api/health", async (_req, res) => {
    try {
      const health = await checkDbHealth();
      res.status(health.connected ? 200 : 503).json({
        ok: health.connected,
        database: health.mode,
        timestamp: (/* @__PURE__ */ new Date()).toISOString()
      });
    } catch {
      res.status(503).json({ ok: false, database: mode, error: "Database connectivity check failed." });
    }
  });
  app.post("/api/registrations", registrationLimiter, async (req, res) => {
    const validated = validateNewFarmerPayload(req.body);
    if (!validated.ok) {
      res.status(400).json({ error: validated.error });
      return;
    }
    try {
      let registrationId = generateRegistrationId();
      const existingById = await findFarmerByRegId(registrationId);
      if (existingById) {
        registrationId = generateRegistrationId();
      }
      const saved = await insertFarmerRegistration(registrationId, validated.data);
      res.status(201).json({
        registrationId: saved.registrationId,
        fullName: saved.fullName,
        mobile: saved.mobile,
        village: saved.village,
        block: saved.block,
        district: saved.district,
        state: saved.state,
        status: saved.status,
        submittedAtIso: saved.createdAt,
        farmingType: saved.farmingType,
        majorCrops: saved.majorCrops
      });
    } catch (err) {
      if (err instanceof DuplicateMobileError) {
        res.status(409).json({
          error: "This mobile number is already registered with KVK Durg. Please contact KVK Anjora if you need to update an existing registration."
        });
        return;
      }
      console.error("Registration error:", err);
      res.status(500).json({
        error: "Unable to save registration at this moment. Please try again shortly."
      });
    }
  });
  app.get("/api/admin/status", async (_req, res) => {
    try {
      const envPasscodeSet = Boolean(process.env.ADMIN_PASSCODE?.trim());
      const adminCount = await countAdminUsers();
      res.json({
        requiresSetup: !envPasscodeSet && adminCount === 0,
        envPasscodeActive: envPasscodeSet
      });
    } catch (err) {
      console.error("Admin status error:", err);
      res.status(500).json({ error: "Unable to verify administrator configuration." });
    }
  });
  app.post("/api/admin/setup", loginLimiter, async (req, res) => {
    const envPasscodeSet = Boolean(process.env.ADMIN_PASSCODE?.trim());
    if (envPasscodeSet) {
      res.status(409).json({
        error: "Administrator passcode is already configured via server environment variables."
      });
      return;
    }
    const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const displayName = typeof req.body?.displayName === "string" ? req.body.displayName.trim() : "KVK Administrator";
    const password = typeof req.body?.password === "string" ? req.body.password : "";
    if (!SERVER_VALIDATION.emailRegex.test(email) || email.length > 120) {
      res.status(400).json({ error: "Please enter a valid administrator email address." });
      return;
    }
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: "Password must be between 8 and 128 characters." });
      return;
    }
    try {
      const hash = hashPassword(password);
      const created = await createFirstAdminUser(email, displayName, hash);
      const token = signAuthToken(created.email, String(created.id));
      res.status(201).json({
        token,
        admin: {
          email: created.email,
          displayName: created.displayName,
          role: created.role
        }
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg === "ADMIN_ALREADY_CONFIGURED") {
        res.status(409).json({
          error: "An administrator account has already been set up. Please sign in instead."
        });
        return;
      }
      console.error("Admin setup error:", err);
      res.status(500).json({ error: "Unable to initialize administrator account." });
    }
  });
  app.post("/api/admin/login", loginLimiter, async (req, res) => {
    const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
    const password = typeof req.body?.password === "string" ? req.body.password : "";
    if (!password) {
      res.status(400).json({ error: "Password or passcode is required." });
      return;
    }
    try {
      const envPasscode = process.env.ADMIN_PASSCODE?.trim();
      const envAdminEmail = (process.env.ADMIN_EMAIL?.trim() || "kvkanjora@gmail.com").toLowerCase();
      if (envPasscode) {
        const emailMatches = !email || email === envAdminEmail;
        if (emailMatches && verifyEnvPasscode(password, envPasscode)) {
          const token2 = signAuthToken(envAdminEmail, "env-admin");
          res.json({
            token: token2,
            admin: {
              email: envAdminEmail,
              displayName: "KVK Durg Administrator",
              role: "admin"
            }
          });
          return;
        }
      }
      if (!email) {
        res.status(401).json({ error: "Invalid administrator credentials." });
        return;
      }
      const adminUser = await findAdminByEmail(email);
      if (!adminUser || !verifyPassword(password, adminUser.passwordHash)) {
        res.status(401).json({ error: "Invalid email or password." });
        return;
      }
      const token = signAuthToken(adminUser.email, String(adminUser.id));
      res.json({
        token,
        admin: {
          email: adminUser.email,
          displayName: adminUser.displayName,
          role: adminUser.role
        }
      });
    } catch (err) {
      console.error("Admin login error:", err);
      res.status(500).json({ error: "Authentication failed due to a server error." });
    }
  });
  app.get("/api/admin/me", requireAdminAuth, (req, res) => {
    const adminUser = req.adminUser;
    res.json({
      authenticated: true,
      email: adminUser?.email || "",
      role: "admin"
    });
  });
  app.get("/api/admin/registrations", requireAdminAuth, async (req, res) => {
    try {
      const q = req.query;
      const records = await listFarmerRegistrations({
        search: typeof q.search === "string" ? q.search : void 0,
        status: typeof q.status === "string" ? q.status : void 0,
        block: typeof q.block === "string" ? q.block : void 0,
        district: typeof q.district === "string" ? q.district : void 0,
        village: typeof q.village === "string" ? q.village : void 0,
        farmingType: typeof q.farmingType === "string" ? q.farmingType : void 0,
        crop: typeof q.crop === "string" ? q.crop : void 0
      });
      const allRecords = await listFarmerRegistrations({});
      const counts = {
        total: allRecords.length,
        Submitted: 0,
        "Under Review": 0,
        Verified: 0,
        Rejected: 0
      };
      const dateMap = /* @__PURE__ */ new Map();
      for (const r of allRecords) {
        if (r.status in counts) {
          counts[r.status] += 1;
        }
        const day = r.createdAt.slice(0, 10);
        const entry = dateMap.get(day) || { date: day, total: 0, submitted: 0, verified: 0 };
        entry.total += 1;
        if (r.status === "Submitted") entry.submitted += 1;
        if (r.status === "Verified") entry.verified += 1;
        dateMap.set(day, entry);
      }
      const dateWiseReport = Array.from(dateMap.values()).sort(
        (a, b) => b.date.localeCompare(a.date)
      );
      res.json({
        records,
        counts,
        dateWiseReport
      });
    } catch (err) {
      console.error("Admin list error:", err);
      res.status(500).json({ error: "Unable to fetch farmer registrations." });
    }
  });
  app.patch("/api/admin/registrations/:regId", requireAdminAuth, async (req, res) => {
    const regId = String(req.params.regId || "").trim();
    if (!SERVER_VALIDATION.regIdRegex.test(regId)) {
      res.status(400).json({ error: "Invalid registration ID format." });
      return;
    }
    const body = req.body;
    if (!body || typeof body !== "object") {
      res.status(400).json({ error: "Invalid update payload." });
      return;
    }
    const patch = {};
    if (typeof body.fullName === "string" && body.fullName.trim().length >= 2) {
      patch.fullName = body.fullName.trim().slice(0, 100);
    }
    if (typeof body.guardianName === "string") patch.guardianName = body.guardianName.trim().slice(0, 100);
    if (typeof body.gender === "string" && SERVER_VALIDATION.genders.has(body.gender)) {
      patch.gender = body.gender;
    }
    if (typeof body.ageOrDob === "string") patch.ageOrDob = body.ageOrDob.trim().slice(0, 20);
    if (typeof body.alternateMobile === "string") {
      const alt = body.alternateMobile.trim();
      if (!alt || SERVER_VALIDATION.mobileRegex.test(alt)) patch.alternateMobile = alt;
    }
    if (typeof body.village === "string" && body.village.trim().length >= 2) {
      patch.village = body.village.trim().slice(0, 80);
    }
    if (typeof body.gramPanchayat === "string" && body.gramPanchayat.trim().length >= 2) {
      patch.gramPanchayat = body.gramPanchayat.trim().slice(0, 80);
    }
    if (typeof body.block === "string" && body.block.trim().length >= 2) {
      patch.block = body.block.trim().slice(0, 80);
    }
    if (typeof body.district === "string" && body.district.trim().length >= 2) {
      patch.district = body.district.trim().slice(0, 80);
    }
    if (typeof body.state === "string" && body.state.trim().length >= 2) {
      patch.state = body.state.trim().slice(0, 80);
    }
    if (typeof body.pinCode === "string" && SERVER_VALIDATION.pinRegex.test(body.pinCode.trim())) {
      patch.pinCode = body.pinCode.trim();
    }
    if (typeof body.farmerCategory === "string" && SERVER_VALIDATION.categories.has(body.farmerCategory)) {
      patch.farmerCategory = body.farmerCategory;
    }
    if (body.landholdingSize !== void 0) {
      const num = Number(body.landholdingSize);
      if (Number.isFinite(num) && num >= 0 && num <= 1e4) {
        patch.landholdingSize = Math.round(num * 100) / 100;
      }
    }
    if (typeof body.landholdingUnit === "string" && SERVER_VALIDATION.units.has(body.landholdingUnit)) {
      patch.landholdingUnit = body.landholdingUnit;
    }
    if (typeof body.farmingType === "string" && SERVER_VALIDATION.farmingTypes.has(body.farmingType)) {
      patch.farmingType = body.farmingType;
    }
    if (typeof body.irrigationSource === "string" && body.irrigationSource.trim().length >= 2) {
      patch.irrigationSource = body.irrigationSource.trim().slice(0, 80);
    }
    if (typeof body.status === "string") {
      if (!SERVER_VALIDATION.statuses.has(body.status)) {
        res.status(400).json({ error: "Invalid registration status." });
        return;
      }
      patch.status = body.status;
    }
    if (typeof body.adminNotes === "string") {
      patch.adminNotes = body.adminNotes.trim().slice(0, 500);
    }
    try {
      const updated = await updateFarmerRecord(regId, patch);
      if (!updated) {
        res.status(404).json({ error: "Registration record not found." });
        return;
      }
      res.json({ record: updated });
    } catch (err) {
      console.error("Admin update error:", err);
      res.status(500).json({ error: "Unable to update farmer record." });
    }
  });
  app.delete("/api/admin/registrations/:regId", requireAdminAuth, async (req, res) => {
    const regId = String(req.params.regId || "").trim();
    if (!SERVER_VALIDATION.regIdRegex.test(regId)) {
      res.status(400).json({ error: "Invalid registration ID format." });
      return;
    }
    try {
      const deleted = await deleteFarmerRecord(regId);
      if (!deleted) {
        res.status(404).json({ error: "Registration record not found." });
        return;
      }
      res.json({ deleted: true, registrationId: regId });
    } catch (err) {
      console.error("Admin delete error:", err);
      res.status(500).json({ error: "Unable to delete registration record." });
    }
  });
  app.get("/api/admin/export.csv", requireAdminAuth, async (req, res) => {
    try {
      const q = req.query;
      const records = await listFarmerRegistrations({
        search: typeof q.search === "string" ? q.search : void 0,
        status: typeof q.status === "string" ? q.status : void 0,
        block: typeof q.block === "string" ? q.block : void 0,
        district: typeof q.district === "string" ? q.district : void 0,
        village: typeof q.village === "string" ? q.village : void 0,
        farmingType: typeof q.farmingType === "string" ? q.farmingType : void 0,
        crop: typeof q.crop === "string" ? q.crop : void 0
      });
      const headers = [
        "Registration ID",
        "Registration Date",
        "Status",
        "Full Name",
        "Father / Spouse Name",
        "Gender",
        "Age / DOB",
        "Mobile Number",
        "Alternate Mobile",
        "Email",
        "Village",
        "Gram Panchayat",
        "Block",
        "District",
        "State",
        "PIN Code",
        "Farmer Category",
        "Landholding Size",
        "Landholding Unit",
        "Farming Type",
        "Major Crops",
        "Irrigation Source",
        "Training Interests",
        "KVK Activities",
        "Existing Reg No",
        "Additional Requirements",
        "Admin Remarks"
      ];
      const lines = [headers.map(escapeCsvCell).join(",")];
      for (const r of records) {
        lines.push(
          [
            r.registrationId,
            r.createdAt.slice(0, 10),
            r.status,
            r.fullName,
            r.guardianName,
            r.gender,
            r.ageOrDob,
            r.mobile,
            r.alternateMobile,
            r.email,
            r.village,
            r.gramPanchayat,
            r.block,
            r.district,
            r.state,
            r.pinCode,
            r.farmerCategory,
            r.landholdingSize,
            r.landholdingUnit,
            r.farmingType,
            r.majorCrops.join("; "),
            r.irrigationSource,
            r.trainingInterests.join("; "),
            r.kvkActivities.join("; "),
            r.existingRegistrationNumber,
            r.additionalRequirements,
            r.adminNotes
          ].map(escapeCsvCell).join(",")
        );
      }
      const stamp = (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
      res.setHeader("Content-Type", "text/csv; charset=utf-8");
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="kvk-durg-farmer-registrations-${stamp}.csv"`
      );
      res.send(`\uFEFF${lines.join("\r\n")}`);
    } catch (err) {
      console.error("CSV export error:", err);
      res.status(500).json({ error: "Unable to generate CSV export." });
    }
  });
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path2.resolve(process.cwd(), "dist");
    const indexHtml = path2.join(distDir, "index.html");
    app.use(express.static(distDir, { index: false }));
    app.get("*", (req, res) => {
      if (req.path.startsWith("/api/")) {
        res.status(404).json({ error: "API endpoint not found." });
        return;
      }
      if (fs2.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(503).send("Production build not found. Run npm run build first.");
      }
    });
  }
  const port = Number(process.env.PORT) || 3e3;
  app.listen(port, "0.0.0.0", () => {
    console.log(`KVK Durg server listening on http://0.0.0.0:${port} (${process.env.NODE_ENV || "development"})`);
  });
}
startServer().catch((err) => {
  console.error("Fatal server startup error:", err);
  process.exit(1);
});
