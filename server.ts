import 'dotenv/config';
import path from 'node:path';
import fs from 'node:fs';
import express from 'express';
import {
  checkDbHealth,
  countAdminUsers,
  createFirstAdminUser,
  deleteFarmerRecord,
  DuplicateMobileError,
  findAdminByEmail,
  findFarmerByRegId,
  initDatabase,
  insertFarmerRegistration,
  listFarmerRegistrations,
  updateFarmerRecord,
} from './server/db.ts';
import {
  createRateLimiter,
  escapeCsvCell,
  generateRegistrationId,
  hashPassword,
  requireAdminAuth,
  SERVER_VALIDATION,
  signAuthToken,
  validateNewFarmerPayload,
  verifyEnvPasscode,
  verifyPassword,
  type AuthTokenPayload,
} from './server/security.ts';

async function startServer() {
  const { mode } = await initDatabase();

  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  app.use(express.json({ limit: '64kb' }));

  const registrationLimiter = createRateLimiter(15 * 60 * 1000, 10);
  const loginLimiter = createRateLimiter(15 * 60 * 1000, 15);

  // Health & DB Connectivity Check
  app.get('/api/health', async (_req, res) => {
    try {
      const health = await checkDbHealth();
      res.status(health.connected ? 200 : 503).json({
        ok: health.connected,
        database: health.mode,
        timestamp: new Date().toISOString(),
      });
    } catch {
      res.status(503).json({ ok: false, database: mode, error: 'Database connectivity check failed.' });
    }
  });

  // Public Farmer Registration Submission
  app.post('/api/registrations', registrationLimiter, async (req, res) => {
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
        majorCrops: saved.majorCrops,
      });
    } catch (err) {
      if (err instanceof DuplicateMobileError) {
        res.status(409).json({
          error:
            'This mobile number is already registered with KVK Durg. Please contact KVK Anjora if you need to update an existing registration.',
        });
        return;
      }
      console.error('Registration error:', err);
      res.status(500).json({
        error: 'Unable to save registration at this moment. Please try again shortly.',
      });
    }
  });

  // Admin Status (determines whether first-run admin setup is needed)
  app.get('/api/admin/status', async (_req, res) => {
    try {
      const envPasscodeSet = Boolean(process.env.ADMIN_PASSCODE?.trim());
      const adminCount = await countAdminUsers();
      res.json({
        requiresSetup: !envPasscodeSet && adminCount === 0,
        envPasscodeActive: envPasscodeSet,
      });
    } catch (err) {
      console.error('Admin status error:', err);
      res.status(500).json({ error: 'Unable to verify administrator configuration.' });
    }
  });

  // One-time First-Run Admin Account Claim (disabled automatically once configured or env passcode set)
  app.post('/api/admin/setup', loginLimiter, async (req, res) => {
    const envPasscodeSet = Boolean(process.env.ADMIN_PASSCODE?.trim());
    if (envPasscodeSet) {
      res.status(409).json({
        error: 'Administrator passcode is already configured via server environment variables.',
      });
      return;
    }

    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const displayName =
      typeof req.body?.displayName === 'string' ? req.body.displayName.trim() : 'KVK Administrator';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!SERVER_VALIDATION.emailRegex.test(email) || email.length > 120) {
      res.status(400).json({ error: 'Please enter a valid administrator email address.' });
      return;
    }
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'Password must be between 8 and 128 characters.' });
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
          role: created.role,
        },
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      if (msg === 'ADMIN_ALREADY_CONFIGURED') {
        res.status(409).json({
          error: 'An administrator account has already been set up. Please sign in instead.',
        });
        return;
      }
      console.error('Admin setup error:', err);
      res.status(500).json({ error: 'Unable to initialize administrator account.' });
    }
  });

  // Admin Login
  app.post('/api/admin/login', loginLimiter, async (req, res) => {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim().toLowerCase() : '';
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!password) {
      res.status(400).json({ error: 'Password or passcode is required.' });
      return;
    }

    try {
      const envPasscode = process.env.ADMIN_PASSCODE?.trim();
      const envAdminEmail = (process.env.ADMIN_EMAIL?.trim() || 'kvkanjora@gmail.com').toLowerCase();

      // Environment-configured passcode override (takes precedence if configured)
      if (envPasscode) {
        const emailMatches = !email || email === envAdminEmail;
        if (emailMatches && verifyEnvPasscode(password, envPasscode)) {
          const token = signAuthToken(envAdminEmail, 'env-admin');
          res.json({
            token,
            admin: {
              email: envAdminEmail,
              displayName: 'KVK Durg Administrator',
              role: 'admin',
            },
          });
          return;
        }
      }

      if (!email) {
        res.status(401).json({ error: 'Invalid administrator credentials.' });
        return;
      }

      const adminUser = await findAdminByEmail(email);
      if (!adminUser || !verifyPassword(password, adminUser.passwordHash)) {
        res.status(401).json({ error: 'Invalid email or password.' });
        return;
      }

      const token = signAuthToken(adminUser.email, String(adminUser.id));
      res.json({
        token,
        admin: {
          email: adminUser.email,
          displayName: adminUser.displayName,
          role: adminUser.role,
        },
      });
    } catch (err) {
      console.error('Admin login error:', err);
      res.status(500).json({ error: 'Authentication failed due to a server error.' });
    }
  });

  // Protected Admin Session Check
  app.get('/api/admin/me', requireAdminAuth, (req, res) => {
    const adminUser = (req as express.Request & { adminUser?: AuthTokenPayload }).adminUser;
    res.json({
      authenticated: true,
      email: adminUser?.email || '',
      role: 'admin',
    });
  });

  // Protected Admin: List + Filter Farmer Registrations
  app.get('/api/admin/registrations', requireAdminAuth, async (req, res) => {
    try {
      const q = req.query;
      const records = await listFarmerRegistrations({
        search: typeof q.search === 'string' ? q.search : undefined,
        status: typeof q.status === 'string' ? q.status : undefined,
        block: typeof q.block === 'string' ? q.block : undefined,
        district: typeof q.district === 'string' ? q.district : undefined,
        village: typeof q.village === 'string' ? q.village : undefined,
        farmingType: typeof q.farmingType === 'string' ? q.farmingType : undefined,
        crop: typeof q.crop === 'string' ? q.crop : undefined,
      });

      const allRecords = await listFarmerRegistrations({});
      const counts = {
        total: allRecords.length,
        Submitted: 0,
        'Under Review': 0,
        Verified: 0,
        Rejected: 0,
      };
      const dateMap = new Map<string, { date: string; total: number; submitted: number; verified: number }>();

      for (const r of allRecords) {
        if (r.status in counts) {
          counts[r.status as keyof typeof counts] += 1;
        }
        const day = r.createdAt.slice(0, 10);
        const entry = dateMap.get(day) || { date: day, total: 0, submitted: 0, verified: 0 };
        entry.total += 1;
        if (r.status === 'Submitted') entry.submitted += 1;
        if (r.status === 'Verified') entry.verified += 1;
        dateMap.set(day, entry);
      }

      const dateWiseReport = Array.from(dateMap.values()).sort((a, b) =>
        b.date.localeCompare(a.date),
      );

      res.json({
        records,
        counts,
        dateWiseReport,
      });
    } catch (err) {
      console.error('Admin list error:', err);
      res.status(500).json({ error: 'Unable to fetch farmer registrations.' });
    }
  });

  // Protected Admin: Edit Farmer Record or Status
  app.patch('/api/admin/registrations/:regId', requireAdminAuth, async (req, res) => {
    const regId = String(req.params.regId || '').trim();
    if (!SERVER_VALIDATION.regIdRegex.test(regId)) {
      res.status(400).json({ error: 'Invalid registration ID format.' });
      return;
    }

    const body = req.body as Record<string, unknown>;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ error: 'Invalid update payload.' });
      return;
    }

    const patch: Record<string, unknown> = {};
    if (typeof body.fullName === 'string' && body.fullName.trim().length >= 2) {
      patch.fullName = body.fullName.trim().slice(0, 100);
    }
    if (typeof body.guardianName === 'string') patch.guardianName = body.guardianName.trim().slice(0, 100);
    if (typeof body.gender === 'string' && SERVER_VALIDATION.genders.has(body.gender)) {
      patch.gender = body.gender;
    }
    if (typeof body.ageOrDob === 'string') patch.ageOrDob = body.ageOrDob.trim().slice(0, 20);
    if (typeof body.alternateMobile === 'string') {
      const alt = body.alternateMobile.trim();
      if (!alt || SERVER_VALIDATION.mobileRegex.test(alt)) patch.alternateMobile = alt;
    }
    if (typeof body.village === 'string' && body.village.trim().length >= 2) {
      patch.village = body.village.trim().slice(0, 80);
    }
    if (typeof body.gramPanchayat === 'string' && body.gramPanchayat.trim().length >= 2) {
      patch.gramPanchayat = body.gramPanchayat.trim().slice(0, 80);
    }
    if (typeof body.block === 'string' && body.block.trim().length >= 2) {
      patch.block = body.block.trim().slice(0, 80);
    }
    if (typeof body.district === 'string' && body.district.trim().length >= 2) {
      patch.district = body.district.trim().slice(0, 80);
    }
    if (typeof body.state === 'string' && body.state.trim().length >= 2) {
      patch.state = body.state.trim().slice(0, 80);
    }
    if (typeof body.pinCode === 'string' && SERVER_VALIDATION.pinRegex.test(body.pinCode.trim())) {
      patch.pinCode = body.pinCode.trim();
    }
    if (typeof body.farmerCategory === 'string' && SERVER_VALIDATION.categories.has(body.farmerCategory)) {
      patch.farmerCategory = body.farmerCategory;
    }
    if (body.landholdingSize !== undefined) {
      const num = Number(body.landholdingSize);
      if (Number.isFinite(num) && num >= 0 && num <= 10000) {
        patch.landholdingSize = Math.round(num * 100) / 100;
      }
    }
    if (typeof body.landholdingUnit === 'string' && SERVER_VALIDATION.units.has(body.landholdingUnit)) {
      patch.landholdingUnit = body.landholdingUnit;
    }
    if (typeof body.farmingType === 'string' && SERVER_VALIDATION.farmingTypes.has(body.farmingType)) {
      patch.farmingType = body.farmingType;
    }
    if (typeof body.irrigationSource === 'string' && body.irrigationSource.trim().length >= 2) {
      patch.irrigationSource = body.irrigationSource.trim().slice(0, 80);
    }
    if (typeof body.status === 'string') {
      if (!SERVER_VALIDATION.statuses.has(body.status)) {
        res.status(400).json({ error: 'Invalid registration status.' });
        return;
      }
      patch.status = body.status;
    }
    if (typeof body.adminNotes === 'string') {
      patch.adminNotes = body.adminNotes.trim().slice(0, 500);
    }

    try {
      const updated = await updateFarmerRecord(regId, patch);
      if (!updated) {
        res.status(404).json({ error: 'Registration record not found.' });
        return;
      }
      res.json({ record: updated });
    } catch (err) {
      console.error('Admin update error:', err);
      res.status(500).json({ error: 'Unable to update farmer record.' });
    }
  });

  // Protected Admin: Delete Farmer Record
  app.delete('/api/admin/registrations/:regId', requireAdminAuth, async (req, res) => {
    const regId = String(req.params.regId || '').trim();
    if (!SERVER_VALIDATION.regIdRegex.test(regId)) {
      res.status(400).json({ error: 'Invalid registration ID format.' });
      return;
    }

    try {
      const deleted = await deleteFarmerRecord(regId);
      if (!deleted) {
        res.status(404).json({ error: 'Registration record not found.' });
        return;
      }
      res.json({ deleted: true, registrationId: regId });
    } catch (err) {
      console.error('Admin delete error:', err);
      res.status(500).json({ error: 'Unable to delete registration record.' });
    }
  });

  // Protected Admin: Export Filtered Registrations to CSV (Excel-compatible UTF-8 BOM)
  app.get('/api/admin/export.csv', requireAdminAuth, async (req, res) => {
    try {
      const q = req.query;
      const records = await listFarmerRegistrations({
        search: typeof q.search === 'string' ? q.search : undefined,
        status: typeof q.status === 'string' ? q.status : undefined,
        block: typeof q.block === 'string' ? q.block : undefined,
        district: typeof q.district === 'string' ? q.district : undefined,
        village: typeof q.village === 'string' ? q.village : undefined,
        farmingType: typeof q.farmingType === 'string' ? q.farmingType : undefined,
        crop: typeof q.crop === 'string' ? q.crop : undefined,
      });

      const headers = [
        'Registration ID',
        'Registration Date',
        'Status',
        'Full Name',
        'Father / Spouse Name',
        'Gender',
        'Age / DOB',
        'Mobile Number',
        'Alternate Mobile',
        'Email',
        'Village',
        'Gram Panchayat',
        'Block',
        'District',
        'State',
        'PIN Code',
        'Farmer Category',
        'Landholding Size',
        'Landholding Unit',
        'Farming Type',
        'Major Crops',
        'Irrigation Source',
        'Training Interests',
        'KVK Activities',
        'Existing Reg No',
        'Additional Requirements',
        'Admin Remarks',
      ];

      const lines = [headers.map(escapeCsvCell).join(',')];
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
            r.majorCrops.join('; '),
            r.irrigationSource,
            r.trainingInterests.join('; '),
            r.kvkActivities.join('; '),
            r.existingRegistrationNumber,
            r.additionalRequirements,
            r.adminNotes,
          ]
            .map(escapeCsvCell)
            .join(','),
        );
      }

      const stamp = new Date().toISOString().slice(0, 10);
      res.setHeader('Content-Type', 'text/csv; charset=utf-8');
      res.setHeader(
        'Content-Disposition',
        `attachment; filename="kvk-durg-farmer-registrations-${stamp}.csv"`,
      );
      res.send(`\uFEFF${lines.join('\r\n')}`);
    } catch (err) {
      console.error('CSV export error:', err);
      res.status(500).json({ error: 'Unable to generate CSV export.' });
    }
  });

  // Frontend Serving (Vite dev middleware in dev, static dist/ in production)
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const indexHtml = path.join(distDir, 'index.html');
    app.use(express.static(distDir, { index: false }));
    app.get('*', (req, res) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API endpoint not found.' });
        return;
      }
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(503).send('Production build not found. Run npm run build first.');
      }
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`KVK Durg server listening on http://0.0.0.0:${port} (${process.env.NODE_ENV || 'development'})`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
