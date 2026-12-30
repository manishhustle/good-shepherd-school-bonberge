import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import crypto from 'crypto';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const isProd = process.env.NODE_ENV === 'production';

// Session signing secret: uses env var when set, else random in-memory secret per server boot
const SESSION_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');
const SESSION_TTL_MS = 1000 * 60 * 60 * 8; // 8 hours

// Data persistence directory (ready to be replaced by Supabase/Firebase adapter)
const DATA_DIR = path.resolve(__dirname, '.data');
const DATA_FILE = path.join(DATA_DIR, 'school-store.json');

interface AdminAuthRecord {
  salt: string;
  hash: string;
  claimedAt: string;
}

interface PersistedStore {
  adminAuth: AdminAuthRecord | null;
  cmsState: Record<string, unknown> | null;
  admissions: Record<string, unknown>[];
  inquiries: Record<string, unknown>[];
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readStore(): PersistedStore {
  ensureDataDir();
  if (!fs.existsSync(DATA_FILE)) {
    return {
      adminAuth: null,
      cmsState: null,
      admissions: [],
      inquiries: [],
    };
  }
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<PersistedStore>;
    return {
      adminAuth: parsed.adminAuth || null,
      cmsState: parsed.cmsState || null,
      admissions: Array.isArray(parsed.admissions) ? parsed.admissions : [],
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
    };
  } catch {
    return {
      adminAuth: null,
      cmsState: null,
      admissions: [],
      inquiries: [],
    };
  }
}

function writeStore(store: PersistedStore): void {
  ensureDataDir();
  fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), 'utf-8');
}

function hashPassword(password: string, salt?: string): { salt: string; hash: string } {
  const actualSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, actualSalt, 64).toString('hex');
  return { salt: actualSalt, hash: derived };
}

function verifySecretEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

// Active session tokens (revoked on logout or expiry)
const revokedTokens = new Set<string>();

function createSessionToken(role: string): string {
  const payload = Buffer.from(
    JSON.stringify({
      role,
      jti: crypto.randomBytes(12).toString('hex'),
      exp: Date.now() + SESSION_TTL_MS,
    })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifySessionToken(token: string): { role: string } | null {
  if (!token || revokedTokens.has(token)) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  if (!verifySecretEqual(sig, expectedSig)) return null;
  try {
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf-8')) as {
      role?: string;
      exp?: number;
    };
    if (!decoded.role || typeof decoded.exp !== 'number' || decoded.exp < Date.now()) {
      return null;
    }
    return { role: decoded.role };
  } catch {
    return null;
  }
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  const session = verifySessionToken(token);
  if (!session || session.role !== 'admin') {
    res.status(401).json({ error: 'Unauthorized. Please sign in to the Staff CMS.' });
    return;
  }
  next();
}

function sanitizeText(value: unknown, maxLen = 2000): string {
  if (typeof value !== 'string') return '';
  return value
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

function hasEnvAdminPasscode(): boolean {
  return typeof process.env.ADMIN_PASSCODE === 'string' && process.env.ADMIN_PASSCODE.trim().length > 0;
}

const app = express();
app.use(express.json({ limit: '6mb' }));

// Security headers (iframe-safe)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Simple API health endpoint
app.get('/api/health', (_req, res) => {
  res.json({ ok: true });
});

// Admin auth status
app.get('/api/auth/admin/status', (_req, res) => {
  const store = readStore();
  const envConfigured = hasEnvAdminPasscode();
  const claimed = Boolean(store.adminAuth);
  res.json({
    envConfigured,
    needsSetup: !envConfigured && !claimed,
  });
});

// One-time first-run admin password setup (locked once claimed or env passcode set)
app.post('/api/auth/admin/setup', (req, res) => {
  if (hasEnvAdminPasscode()) {
    res.status(403).json({
      error: 'Admin passcode is managed via server environment configuration.',
    });
    return;
  }
  const store = readStore();
  if (store.adminAuth) {
    res.status(409).json({
      error: 'Admin password has already been configured. Please sign in.',
    });
    return;
  }
  const password = sanitizeText(req.body?.password, 128);
  if (password.length < 8) {
    res.status(400).json({ error: 'Please choose a password of at least 8 characters.' });
    return;
  }
  const { salt, hash } = hashPassword(password);
  store.adminAuth = { salt, hash, claimedAt: new Date().toISOString() };
  writeStore(store);

  const token = createSessionToken('admin');
  res.status(201).json({ token, role: 'admin' });
});

// Admin login
app.post('/api/auth/admin/login', (req, res) => {
  const password = sanitizeText(req.body?.password, 128);
  if (!password) {
    res.status(400).json({ error: 'Password is required.' });
    return;
  }

  let valid = false;
  if (hasEnvAdminPasscode()) {
    valid = verifySecretEqual(password, process.env.ADMIN_PASSCODE!.trim());
  } else {
    const store = readStore();
    if (!store.adminAuth) {
      res.status(409).json({ error: 'Admin password has not been set up yet.' });
      return;
    }
    const { hash } = hashPassword(password, store.adminAuth.salt);
    valid = verifySecretEqual(hash, store.adminAuth.hash);
  }

  if (!valid) {
    res.status(401).json({ error: 'Incorrect staff password.' });
    return;
  }

  const token = createSessionToken('admin');
  res.json({ token, role: 'admin' });
});

// Admin logout
app.post('/api/auth/admin/logout', (req, res) => {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (token) {
    revokedTokens.add(token);
  }
  res.json({ ok: true });
});

// Public read of CMS content (news, events, calendar, gallery, announcements)
app.get('/api/cms/data', (_req, res) => {
  const store = readStore();
  res.json({ cmsState: store.cmsState });
});

// Protected update of CMS content
app.put('/api/cms/data', requireAdminAuth, (req, res) => {
  const cmsState = req.body?.cmsState;
  if (!cmsState || typeof cmsState !== 'object' || Array.isArray(cmsState)) {
    res.status(400).json({ error: 'Invalid CMS payload.' });
    return;
  }
  const store = readStore();
  store.cmsState = cmsState as Record<string, unknown>;
  writeStore(store);
  res.json({ ok: true, updatedAt: new Date().toISOString() });
});

// Public submission: Admission Application (with honeypot + validation)
app.post('/api/admissions', (req, res) => {
  const body = req.body || {};
  // Honeypot spam protection
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    res.status(200).json({ ok: true, reference: `GSNPS-${new Date().getFullYear()}-0000` });
    return;
  }

  const studentName = sanitizeText(body.studentName, 160);
  const dateOfBirth = sanitizeText(body.dateOfBirth, 20);
  const applyingClass = sanitizeText(body.applyingClass, 60);
  const admissionType = body.admissionType === 'transfer' ? 'transfer' : 'new';
  const sdmsCode = sanitizeText(body.sdmsCode, 60).toUpperCase();
  const previousSchool = sanitizeText(body.previousSchool, 160);
  const lastGrade = sanitizeText(body.lastGrade, 60);
  const parentName = sanitizeText(body.parentName, 160);
  const parentPhone = sanitizeText(body.parentPhone, 40);
  const parentEmail = sanitizeText(body.parentEmail, 160);
  const rawDocUrl = sanitizeText(body.documentUrl, 500);
  const documentUrl =
    rawDocUrl.startsWith('https://') || rawDocUrl.startsWith('http://') ? rawDocUrl : '';
  const notes = sanitizeText(body.notes, 1000);
  const privacyConsent = Boolean(body.privacyConsent);
  const attachmentName = sanitizeText(body.attachmentName, 200);
  const attachmentType = sanitizeText(body.attachmentType, 80);

  if (!studentName || !dateOfBirth || !applyingClass || !parentName || !parentPhone) {
    res.status(400).json({ error: 'Missing required admission fields.' });
    return;
  }
  if (!privacyConsent) {
    res.status(400).json({ error: 'Data privacy consent under Law N° 058/2021 is required.' });
    return;
  }
  if (admissionType === 'transfer' && (!sdmsCode || !previousSchool || !lastGrade)) {
    res.status(400).json({
      error: 'SDMS Code, Previous School Name, and Last Grade Completed are required for transfer students.',
    });
    return;
  }

  const reference = `GSNPS-${new Date().getFullYear()}-${String(
    crypto.randomInt(1000, 9999)
  )}`;

  const record = {
    id: crypto.randomUUID(),
    reference,
    submittedAt: new Date().toISOString(),
    status: 'pending',
    studentName,
    dateOfBirth,
    applyingClass,
    admissionType,
    sdmsCode: admissionType === 'transfer' ? sdmsCode : '',
    previousSchool: admissionType === 'transfer' ? previousSchool : '',
    lastGrade: admissionType === 'transfer' ? lastGrade : '',
    parentName,
    parentPhone,
    parentEmail,
    documentUrl,
    notes,
    privacyConsent,
    attachmentName,
    attachmentType,
  };

  const store = readStore();
  store.admissions.unshift(record);
  writeStore(store);
  res.status(201).json({ ok: true, application: record });
});

// Protected read/update of Admissions
app.get('/api/admissions', requireAdminAuth, (_req, res) => {
  const store = readStore();
  res.json({ admissions: store.admissions });
});

app.patch('/api/admissions/:id', requireAdminAuth, (req, res) => {
  const id = sanitizeText(req.params.id, 100);
  const status = sanitizeText(req.body?.status, 30);
  if (!['pending', 'reviewed', 'accepted', 'waitlisted'].includes(status)) {
    res.status(400).json({ error: 'Invalid application status.' });
    return;
  }
  const store = readStore();
  const idx = store.admissions.findIndex((item) => item.id === id);
  if (idx === -1) {
    res.status(404).json({ error: 'Application not found.' });
    return;
  }
  store.admissions[idx] = { ...store.admissions[idx], status };
  writeStore(store);
  res.json({ ok: true, application: store.admissions[idx] });
});

// Public submission: Inquiry / Contact form
app.post('/api/inquiries', (req, res) => {
  const body = req.body || {};
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    res.status(200).json({ ok: true });
    return;
  }
  const name = sanitizeText(body.name, 160);
  const email = sanitizeText(body.email, 160);
  const phone = sanitizeText(body.phone, 40);
  const inquiryType = sanitizeText(body.inquiryType, 100) || sanitizeText(body.subject, 160) || 'General Inquiry';
  const subject = sanitizeText(body.subject, 160) || inquiryType;
  const message = sanitizeText(body.message, 2000);
  const source = sanitizeText(body.source, 40) || 'contact';

  if (!name || !message) {
    res.status(400).json({ error: 'Name and message are required.' });
    return;
  }

  const record = {
    id: crypto.randomUUID(),
    submittedAt: new Date().toISOString(),
    name,
    email,
    phone,
    inquiryType,
    subject,
    message,
    source,
    status: 'new',
  };

  const store = readStore();
  store.inquiries.unshift(record);
  writeStore(store);
  res.status(201).json({ ok: true, inquiry: record });
});

app.get('/api/inquiries', requireAdminAuth, (_req, res) => {
  const store = readStore();
  res.json({ inquiries: store.inquiries });
});

// Protected full JSON backup export (ready for Supabase/Firebase migration or GitHub Actions)
app.get('/api/backup/export', requireAdminAuth, (_req, res) => {
  const store = readStore();
  res.json({
    exportedAt: new Date().toISOString(),
    school: 'Good Shepherd Nursery and Primary School (BonBerge)',
    nesaCode: '121302',
    cmsState: store.cmsState,
    admissions: store.admissions,
    inquiries: store.inquiries,
  });
});

async function startServer(): Promise<void> {
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: false,
        ws: false,
        ...(process.env.DISABLE_HMR === 'true' ? { watch: null } : {}),
      },
      appType: 'spa',
    });

    // Vite 8's /@vite/client still calls transport.connect() unconditionally in
    // middlewareMode even with hmr/ws disabled, causing a failing WebSocket error.
    app.get('/@vite/client', async (_req, res, next) => {
      try {
        const result = await vite.transformRequest('/@vite/client');
        if (!result?.code) {
          next();
          return;
        }
        const patched = result.code.replace(
          /transport\.connect\(createHMRHandler\(handleMessage\)\);?/,
          '/* HMR WebSocket connection disabled */'
        );
        res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache');
        res.send(patched);
      } catch (err) {
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname);
    const publicDir = fs.existsSync(path.join(distPath, 'index.html'))
      ? distPath
      : path.resolve(__dirname, 'dist');
    app.use(express.static(publicDir));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      res.sendFile(path.join(publicDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
