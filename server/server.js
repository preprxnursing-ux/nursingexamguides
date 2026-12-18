import express from 'express';
import cors from 'cors';
import path from 'node:path';
import fs from 'node:fs';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { db, initSchema } from './db.js';
import { seedDatabase } from './seedData.js';
import { generateStudyGuide, generateExamSet, renderStandaloneReplicaHtml } from './examEngine.js';
import {
  getExpectedPassword,
  verifyAdminPassword,
  signAdminToken,
  verifyAdminToken,
  extractAdminToken,
  buildAdminCookieHeader
} from '../shared/adminAuth.js';
import { CLINICAL_EXHIBIT_CATALOG } from '../shared/clinicalExhibits.js';
import {
  buildClinicalLabPayload,
  checkAllFiveCriteria,
  isCcByFlagged
} from '../shared/clinicalLabHelpers.js';
import { syncClinicalLab } from '../scripts/sync-lab.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load local .env secrets when running Node locally (never overwrites existing process.env)
try {
  const envPath = path.join(__dirname, '..', '.env');
  if (fs.existsSync(envPath)) {
    const rawEnv = fs.readFileSync(envPath, 'utf8');
    for (const line of rawEnv.split(/\r?\n/)) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx <= 0) continue;
      const k = trimmed.slice(0, eqIdx).trim();
      const v = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
      if (!(k in process.env)) {
        process.env[k] = v;
      }
    }
  }
} catch {
  // ignore local .env parse issues
}

initSchema();
seedDatabase();

const app = express();
app.set('trust proxy', 1);

const APP_URL = (process.env.APP_URL || 'https://nursingexamguides.com').replace(/\/+$/, '');
const CANONICAL_HOST = process.env.CANONICAL_HOST || 'nursingexamguides.com';
const SUPPORT_EMAIL = process.env.SUPPORT_EMAIL || 'support@nursingexamguides.com';
const AUTH_CALLBACK_URL = process.env.AUTH_CALLBACK_URL || `${APP_URL}/api/auth/callback`;
const PAYMENT_SUCCESS_URL = process.env.PAYMENT_SUCCESS_URL || `${APP_URL}/?checkout=success`;
const PAYMENT_CANCEL_URL = process.env.PAYMENT_CANCEL_URL || `${APP_URL}/?checkout=cancelled`;
const ALLOWED_ORIGINS = (
  process.env.ALLOWED_ORIGINS || 'https://nursingexamguides.com,https://www.nursingexamguides.com'
)
  .split(',')
  .map((s) => s.trim())
  .filter(Boolean);

// Canonical HTTPS & non-www redirect for custom domain traffic (disabled on Vercel edge where Vercel Domains handles redirects)
app.use((req, res, next) => {
  if (process.env.VERCEL || req.path === '/api/health') return next();
  const rawHost = (req.headers['x-forwarded-host'] || req.headers.host || '').toLowerCase();
  const host = rawHost.split(':')[0];
  const proto = (req.headers['x-forwarded-proto'] || req.protocol || 'http').toLowerCase();

  if (host === `www.${CANONICAL_HOST}`) {
    return res.redirect(301, `${APP_URL}${req.originalUrl}`);
  }
  if (process.env.NODE_ENV === 'production' && host === CANONICAL_HOST && proto !== 'https') {
    return res.redirect(301, `${APP_URL}${req.originalUrl}`);
  }
  next();
});

app.use(
  cors({
    origin(origin, callback) {
      if (!origin) return callback(null, true);
      if (ALLOWED_ORIGINS.includes(origin) || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true
  })
);
app.use(express.json({ limit: '2mb' }));

function parseJsonSafe(str, fallback = []) {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

function getUnitBundleContext(unitId) {
  const unit = db.prepare('SELECT * FROM course_units WHERE id = ?').get(unitId);
  if (!unit) return null;
  const course = db.prepare('SELECT * FROM courses WHERE id = ?').get(unit.course_id);
  if (!course) return null;
  const university = db.prepare('SELECT * FROM universities WHERE id = ?').get(course.university_id);
  if (!university) return null;
  return { university, course, unit };
}

// ==================== HEALTH, CONFIG, ROBOTS & SITEMAP ====================
app.get('/api/health', (req, res) => {
  const stats = {
    universities: db.prepare('SELECT COUNT(*) as c FROM universities').get().c,
    courses: db.prepare('SELECT COUNT(*) as c FROM courses').get().c,
    units: db.prepare('SELECT COUNT(*) as c FROM course_units').get().c,
    orders: db.prepare('SELECT COUNT(*) as c FROM orders').get().c
  };
  res.json({ ok: true, brand: 'NursingExamGuides.com', appUrl: APP_URL, supportEmail: SUPPORT_EMAIL, stats });
});

app.get('/api/config', (req, res) => {
  res.json({
    appUrl: APP_URL,
    canonicalHost: CANONICAL_HOST,
    supportEmail: SUPPORT_EMAIL,
    authCallbackUrl: AUTH_CALLBACK_URL,
    paymentSuccessUrl: PAYMENT_SUCCESS_URL,
    paymentCancelUrl: PAYMENT_CANCEL_URL
  });
});

app.get('/api/auth/callback', (req, res) => {
  res.redirect(302, `${APP_URL}/?tab=library`);
});

app.get('/robots.txt', (req, res) => {
  res.type('text/plain');
  res.send(
    `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /?tab=admin\n\nSitemap: ${APP_URL}/sitemap.xml\n`
  );
});

app.get('/sitemap.xml', (req, res) => {
  const unis = db.prepare('SELECT id FROM universities ORDER BY sort_order ASC').all();
  const courses = db.prepare('SELECT id, university_id FROM courses ORDER BY sort_order ASC').all();
  const today = new Date().toISOString().slice(0, 10);

  const urls = [
    { loc: `${APP_URL}/`, priority: '1.0', changefreq: 'weekly' },
    { loc: `${APP_URL}/?tab=catalog`, priority: '0.9', changefreq: 'weekly' },
    ...unis.map((u) => ({
      loc: `${APP_URL}/?tab=catalog&amp;uni=${encodeURIComponent(u.id)}`,
      priority: '0.8',
      changefreq: 'weekly'
    })),
    ...courses.map((c) => ({
      loc: `${APP_URL}/?tab=catalog&amp;uni=${encodeURIComponent(c.university_id)}&amp;course=${encodeURIComponent(c.id)}`,
      priority: '0.7',
      changefreq: 'weekly'
    }))
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  res.type('application/xml');
  res.send(xml);
});

// ==================== 3-STEP CASCADING SELECTOR & CATALOG ====================
app.get('/api/universities', (req, res) => {
  const rows = db.prepare(`
    SELECT u.*,
      (SELECT COUNT(*) FROM courses c WHERE c.university_id = u.id) as course_count,
      (SELECT COUNT(*) FROM course_units cu JOIN courses c2 ON cu.course_id = c2.id WHERE c2.university_id = u.id) as unit_count
    FROM universities u
    ORDER BY u.sort_order ASC, u.name ASC
  `).all();

  res.json(rows.map((u) => ({
    ...u,
    tracks: parseJsonSafe(u.tracks_json),
    rubric_columns: parseJsonSafe(u.rubric_columns_json)
  })));
});

app.get('/api/search', (req, res) => {
  const rawQuery = String(req.query.q || '').trim();
  const maxPerGroup = Math.min(Math.max(parseInt(req.query.limit, 10) || 12, 1), 30);

  if (!rawQuery) {
    return res.json({
      query: '',
      counts: { universities: 0, courses: 0, units: 0, total: 0 },
      universities: [],
      courses: [],
      units: []
    });
  }

  const qLower = rawQuery.toLowerCase();
  const qCompact = qLower.replace(/[^a-z0-9]/g, '');
  const tokens = qLower.split(/\s+/).filter(Boolean);

  const matchesTokens = (haystack) => {
    const hLower = haystack.toLowerCase();
    const hCompact = hLower.replace(/[^a-z0-9]/g, '');
    if (qCompact.length >= 3 && hCompact.includes(qCompact)) return true;
    return tokens.every((tok) => {
      const tokCompact = tok.replace(/[^a-z0-9]/g, '');
      return hLower.includes(tok) || (tokCompact.length >= 2 && hCompact.includes(tokCompact));
    });
  };

  const allUniversities = db.prepare(`
    SELECT u.*,
      (SELECT COUNT(*) FROM courses c WHERE c.university_id = u.id) as course_count,
      (SELECT COUNT(*) FROM course_units cu JOIN courses c2 ON cu.course_id = c2.id WHERE c2.university_id = u.id) as unit_count
    FROM universities u
    ORDER BY u.sort_order ASC, u.name ASC
  `).all();

  const matchedUniversities = allUniversities
    .map((u) => {
      const tracks = parseJsonSafe(u.tracks_json);
      const text = `${u.name} ${u.short_name} ${u.category} ${u.exam_platform} ${u.header_subtitle} ${tracks.join(' ')}`;
      if (!matchesTokens(text)) return null;
      let score = 1;
      if (u.short_name.toLowerCase() === qLower || u.name.toLowerCase().startsWith(qLower)) score += 10;
      else if (u.name.toLowerCase().includes(qLower)) score += 5;
      return {
        id: u.id,
        name: u.name,
        short_name: u.short_name,
        category: u.category,
        tracks,
        primary_color: u.primary_color,
        accent_color: u.accent_color,
        exam_platform: u.exam_platform,
        course_count: u.course_count,
        unit_count: u.unit_count,
        score
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));

  const allCourses = db.prepare(`
    SELECT c.*,
      u.name as university_name,
      u.short_name as university_short_name,
      u.primary_color,
      u.accent_color,
      (SELECT COUNT(*) FROM course_units cu WHERE cu.course_id = c.id) as unit_count
    FROM courses c
    JOIN universities u ON c.university_id = u.id
    ORDER BY u.sort_order ASC, c.sort_order ASC, c.code ASC
  `).all();

  const matchedCourses = allCourses
    .map((c) => {
      const text = `${c.code} ${c.title} ${c.program_track} ${c.exam_format} ${c.university_name} ${c.university_short_name}`;
      if (!matchesTokens(text)) return null;
      let score = 1;
      const codeLower = c.code.toLowerCase();
      const codeCompact = codeLower.replace(/[^a-z0-9]/g, '');
      if (codeLower === qLower || codeCompact === qCompact) score += 20;
      else if (codeLower.startsWith(qLower) || (qCompact && codeCompact.includes(qCompact))) score += 12;
      else if (c.title.toLowerCase().includes(qLower)) score += 6;
      return {
        id: c.id,
        code: c.code,
        title: c.title,
        program_track: c.program_track,
        exam_format: c.exam_format,
        unit_count: c.unit_count,
        university_id: c.university_id,
        university_name: c.university_name,
        university_short_name: c.university_short_name,
        primary_color: c.primary_color,
        accent_color: c.accent_color,
        score
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.code.localeCompare(b.code));

  const allUnits = db.prepare(`
    SELECT cu.*,
      c.id as course_id,
      c.code as course_code,
      c.title as course_title,
      c.program_track,
      u.id as university_id,
      u.name as university_name,
      u.short_name as university_short_name,
      u.primary_color,
      u.accent_color
    FROM course_units cu
    JOIN courses c ON cu.course_id = c.id
    JOIN universities u ON c.university_id = u.id
    ORDER BY u.sort_order ASC, c.sort_order ASC, cu.unit_number ASC
  `).all();

  const matchedUnits = allUnits
    .map((unit) => {
      const focusTags = parseJsonSafe(unit.focus_tags_json);
      const text = `Unit ${unit.unit_number} ${unit.title} ${unit.exam_type} ${unit.topic_domain} ${focusTags.join(' ')} ${unit.course_code} ${unit.course_title} ${unit.program_track} ${unit.university_name} ${unit.university_short_name}`;
      if (!matchesTokens(text)) return null;
      let score = 1;
      const titleLower = unit.title.toLowerCase();
      const domainLower = unit.topic_domain.toLowerCase();
      if (titleLower.includes(qLower)) score += 12;
      if (focusTags.some((tag) => tag.toLowerCase().includes(qLower))) score += 9;
      if (domainLower.includes(qLower)) score += 7;
      if (unit.course_code.toLowerCase().replace(/[^a-z0-9]/g, '').includes(qCompact) && qCompact.length >= 3) score += 5;
      return {
        id: unit.id,
        unit_number: unit.unit_number,
        title: unit.title,
        exam_type: unit.exam_type,
        topic_domain: unit.topic_domain,
        focus_tags: focusTags,
        guide_price: unit.guide_price,
        set_price: unit.set_price,
        bundle_price: unit.bundle_price,
        course_id: unit.course_id,
        course_code: unit.course_code,
        course_title: unit.course_title,
        program_track: unit.program_track,
        university_id: unit.university_id,
        university_name: unit.university_name,
        university_short_name: unit.university_short_name,
        primary_color: unit.primary_color,
        accent_color: unit.accent_color,
        score
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.unit_number - b.unit_number);

  res.json({
    query: rawQuery,
    counts: {
      universities: matchedUniversities.length,
      courses: matchedCourses.length,
      units: matchedUnits.length,
      total: matchedUniversities.length + matchedCourses.length + matchedUnits.length
    },
    universities: matchedUniversities.slice(0, maxPerGroup),
    courses: matchedCourses.slice(0, maxPerGroup),
    units: matchedUnits.slice(0, maxPerGroup)
  });
});

app.get('/api/universities/:universityId/courses', (req, res) => {
  const { universityId } = req.params;
  const rows = db.prepare(`
    SELECT c.*,
      (SELECT COUNT(*) FROM course_units cu WHERE cu.course_id = c.id) as unit_count
    FROM courses c
    WHERE c.university_id = ?
    ORDER BY c.sort_order ASC, c.code ASC
  `).all(universityId);
  res.json(rows);
});

app.get('/api/courses/:courseId/units', (req, res) => {
  const { courseId } = req.params;
  const rows = db.prepare(`
    SELECT * FROM course_units
    WHERE course_id = ?
    ORDER BY unit_number ASC, sort_order ASC
  `).all(courseId);

  res.json(rows.map((u) => ({
    ...u,
    focus_tags: parseJsonSafe(u.focus_tags_json)
  })));
});

app.get('/api/units/:unitId/products', (req, res) => {
  const ctx = getUnitBundleContext(req.params.unitId);
  if (!ctx) return res.status(404).json({ error: 'Course unit not found' });

  const { university, course, unit } = ctx;
  const focusTags = parseJsonSafe(unit.focus_tags_json);
  const fullSetsValue = Number((unit.set_price * 7).toFixed(2));
  const individualTotal = Number((unit.guide_price + fullSetsValue).toFixed(2));
  const savings = Number((individualTotal - unit.bundle_price).toFixed(2));

  const setLetters = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];
  const setDescriptions = {
    A: 'Core Blueprint & Cue Recognition (25 Qs | 6 SATA)',
    B: 'Pharmacology Hold Limits & Antidotes (25 Qs | 5 SATA)',
    C: 'Priority Bedside Actions & ABCs (25 Qs | 6 SATA)',
    D: 'Abnormal Labs & Pathophysiology Audit (25 Qs | 5 SATA)',
    E: 'Distractor Traps & Scope Boundaries (25 Qs | 6 SATA)',
    F: 'Complex Multi-System Deterioration (25 Qs | 5 SATA)',
    G: 'Cumulative Proctored Readiness (25 Qs | 6 SATA)'
  };

  const skuBase = `${university.short_name.toUpperCase().replace(/[^A-Z0-9]/g, '')}-${course.code.replace(/[^A-Z0-9]/g, '')}-U${unit.unit_number}`;

  res.json({
    university: {
      ...university,
      tracks: parseJsonSafe(university.tracks_json),
      rubric_columns: parseJsonSafe(university.rubric_columns_json)
    },
    course,
    unit: { ...unit, focus_tags: focusTags },
    products: {
      studyGuide: {
        sku: `${skuBase}-SG`,
        productType: 'STUDY_GUIDE',
        title: `${course.code} ${unit.title} — Blended Unit Master Study Guide`,
        subtitle: `Authentic ${university.short_name} ${course.program_track} blueprint with pathophysiology, hold limits, comparison matrices & bedside priority algorithms.`,
        price: unit.guide_price,
        format: 'Interactive Online Study Guide'
      },
      reviewSets: setLetters.map((letter) => ({
        sku: `${skuBase}-SET-${letter}`,
        productType: 'EXAM_SET',
        setLetter: letter,
        title: `${course.code} ${unit.title} — Post-Exam Analysis Set ${letter}`,
        subtitle: setDescriptions[letter],
        questionCount: 25,
        sataCount: ['A', 'C', 'E', 'G'].includes(letter) ? 6 : 5,
        price: unit.set_price,
        format: 'Interactive Proctored Simulator + Distractor Audit'
      })),
      masteryBundle: {
        sku: `${skuBase}-BUNDLE`,
        productType: 'MASTERY_BUNDLE',
        title: `${course.code} ${unit.title} — Complete Unit Mastery Bundle`,
        subtitle: 'Includes Blended Unit Master Study Guide + All 7 Post-Examination Analysis Sets (Sets A–G | 175 Questions, 39 SATA Items).',
        price: unit.bundle_price,
        compareAtPrice: individualTotal,
        savings,
        format: 'Full Online Suite + All 7 Interactive Sets'
      }
    }
  });
});

// ==================== AUTOMATED GENERATION & EXPORT ENGINE ====================
app.get('/api/generate/study-guide/:unitId', (req, res) => {
  const ctx = getUnitBundleContext(req.params.unitId);
  if (!ctx) return res.status(404).json({ error: 'Course unit not found' });

  const candidateName = (req.query.candidateName || 'Registered Nursing Candidate').toString();
  const cohortLabel = (req.query.cohortLabel || `${ctx.course.program_track} Cohort 2026`).toString();
  const guide = generateStudyGuide({ ...ctx, candidateName, cohortLabel });
  res.json(guide);
});

function readLabManifest() {
  const manifestPath = path.join(__dirname, '..', 'public', 'clinical-lab', 'manifest.json');
  let manifest = { version: 1, syncedAt: null, totalAssets: 0, items: [] };
  if (fs.existsSync(manifestPath)) {
    try {
      manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    } catch {
      manifest = { version: 1, syncedAt: null, totalAssets: 0, items: [] };
    }
  }
  return manifest;
}

function readLabOverrides() {
  const rows = db.prepare('SELECT exhibit_key, metadata_json FROM clinical_lab_overrides').all();
  const map = {};
  for (const r of rows) {
    map[r.exhibit_key] = parseJsonSafe(r.metadata_json, {});
  }
  return map;
}

function saveLabOverride(exhibitKey, patch) {
  const current = readLabOverrides()[exhibitKey] || {};
  const merged = { ...current, ...patch };
  db.prepare(`
    INSERT INTO clinical_lab_overrides (exhibit_key, metadata_json, updated_at)
    VALUES (?, ?, ?)
    ON CONFLICT(exhibit_key) DO UPDATE SET metadata_json = excluded.metadata_json, updated_at = excluded.updated_at
  `).run(exhibitKey, JSON.stringify(merged), new Date().toISOString());
  return merged;
}

function getAssignedExhibitsForUnit(unitId, setLetter) {
  const lab = buildClinicalLabPayload({
    manifest: readLabManifest(),
    overrides: readLabOverrides(),
    svgCatalog: CLINICAL_EXHIBIT_CATALOG
  });
  const normSet = String(setLetter || 'A').toUpperCase();
  return [...lab.manifest.items, ...lab.svgCatalog].filter(
    (item) =>
      item.auditStatus === 'verified' &&
      !item.legalFlagged &&
      Array.isArray(item.assignedUnitIds) &&
      item.assignedUnitIds.includes(unitId) &&
      (!item.assignedSets || item.assignedSets.includes(normSet))
  );
}

app.get('/api/generate/exam-set/:unitId/:setLetter', (req, res) => {
  const ctx = getUnitBundleContext(req.params.unitId);
  if (!ctx) return res.status(404).json({ error: 'Course unit not found' });

  const candidateName = (req.query.candidateName || 'Registered Nursing Candidate').toString();
  const cohortLabel = (req.query.cohortLabel || `${ctx.course.program_track} Cohort 2026`).toString();
  const assignedExhibits = getAssignedExhibitsForUnit(ctx.unit.id, req.params.setLetter);
  const examSet = generateExamSet({
    ...ctx,
    setLetter: req.params.setLetter,
    candidateName,
    cohortLabel,
    assignedExhibits
  });
  res.json(examSet);
});

async function requireAdmin(req, res, next) {
  const token = extractAdminToken({
    cookieHeader: req.headers.cookie,
    authHeader: req.headers.authorization,
    queryToken: req.query.adminToken
  });
  const ok = await verifyAdminToken(token, process.env);
  if (!ok) {
    return res.status(403).json({ error: 'Admin authentication required for this action.' });
  }
  next();
}

app.post('/api/admin/login', async (req, res) => {
  const expected = getExpectedPassword(process.env);
  if (!expected) {
    return res.status(503).json({
      error: 'ADMIN_PASSWORD is not configured on the server.'
    });
  }
  const password = (req.body?.password ?? req.body?.passcode ?? '').toString();
  const valid = await verifyAdminPassword(password, process.env);
  if (!valid) {
    return res.status(401).json({ error: 'Invalid Admin password.' });
  }
  const token = await signAdminToken(process.env);
  const proto = (req.headers['x-forwarded-proto'] || req.protocol || 'http').toLowerCase();
  res.setHeader('Set-Cookie', buildAdminCookieHeader(token, { secure: proto === 'https' }));
  res.json({ authenticated: true, token });
});

app.post('/api/admin/logout', (req, res) => {
  const proto = (req.headers['x-forwarded-proto'] || req.protocol || 'http').toLowerCase();
  res.setHeader('Set-Cookie', buildAdminCookieHeader('', { secure: proto === 'https', maxAgeSeconds: 0 }));
  res.json({ authenticated: false });
});

app.get('/api/admin/session', async (req, res) => {
  const token = extractAdminToken({
    cookieHeader: req.headers.cookie,
    authHeader: req.headers.authorization,
    queryToken: req.query.adminToken
  });
  const authenticated = await verifyAdminToken(token, process.env);
  res.json({ authenticated });
});

app.get('/api/admin/clinical-lab', requireAdmin, (req, res) => {
  res.json(
    buildClinicalLabPayload({
      manifest: readLabManifest(),
      overrides: readLabOverrides(),
      svgCatalog: CLINICAL_EXHIBIT_CATALOG
    })
  );
});

app.post('/api/admin/clinical-lab/sync', requireAdmin, (req, res) => {
  const manifest = syncClinicalLab();
  res.json(
    buildClinicalLabPayload({
      manifest,
      overrides: readLabOverrides(),
      svgCatalog: CLINICAL_EXHIBIT_CATALOG
    })
  );
});

app.post('/api/admin/clinical-lab/audit', requireAdmin, (req, res) => {
  const b = req.body || {};
  const key = String(b.exhibitKey || '').trim();
  if (!key) return res.status(400).json({ error: 'exhibitKey is required.' });

  const licenseType = String(b.licenseType || 'Proprietary / Owned').trim();
  const isOwned = licenseType.toLowerCase().includes('proprietary') || licenseType === 'original-svg';
  const sourceName = String(b.sourceName || (isOwned ? 'NursingExamGuides.com' : '')).trim();
  const sourceAttribution = String(b.sourceAttribution || b.attribution || (isOwned ? '© NursingExamGuides.com' : '')).trim();
  const attribution = sourceAttribution;
  const criteriaPassed = b.criteriaPassed || {};
  const desiredStatus = b.auditStatus === 'verified' ? 'verified' : 'pending';

  if (desiredStatus === 'verified' && isCcByFlagged(licenseType, attribution)) {
    return res.status(400).json({
      error: 'Legal Check Blocked: CC-BY exhibits require a non-empty attribution string before verification or publication.'
    });
  }
  if (desiredStatus === 'verified' && !checkAllFiveCriteria(criteriaPassed)) {
    return res.status(400).json({
      error: '5-Point Criteria Blocked: All 5 Exam Setting Criteria (Relevance, Significance, Accuracy, Specificity, Exam Inclusion) must pass.'
    });
  }

  saveLabOverride(key, {
    licenseType,
    sourceName,
    sourceAttribution,
    attribution,
    criteriaPassed,
    auditStatus: isCcByFlagged(licenseType, attribution) ? 'pending' : desiredStatus,
    ...(b.hotspot !== undefined ? { hotspot: b.hotspot } : {})
  });

  res.json(
    buildClinicalLabPayload({
      manifest: readLabManifest(),
      overrides: readLabOverrides(),
      svgCatalog: CLINICAL_EXHIBIT_CATALOG
    })
  );
});

app.post('/api/admin/clinical-lab/assign', requireAdmin, (req, res) => {
  const b = req.body || {};
  const key = String(b.exhibitKey || '').trim();
  const unitIds = Array.isArray(b.unitIds) ? b.unitIds.map(String).filter(Boolean) : [];
  const setLetters = Array.isArray(b.setLetters) && b.setLetters.length
    ? b.setLetters.map((s) => String(s).toUpperCase())
    : ['A'];
  if (!key) return res.status(400).json({ error: 'exhibitKey is required.' });

  const lab = buildClinicalLabPayload({
    manifest: readLabManifest(),
    overrides: readLabOverrides(),
    svgCatalog: CLINICAL_EXHIBIT_CATALOG
  });
  const targetItem = [...lab.manifest.items, ...lab.svgCatalog].find((i) => i.key === key);
  if (!targetItem) return res.status(404).json({ error: 'Clinical Lab exhibit not found.' });

  if (targetItem.legalFlagged) {
    return res.status(400).json({
      error: 'Publication Blocked: Add required CC-BY attribution before assigning this exhibit to units.'
    });
  }
  if (targetItem.auditStatus !== 'verified') {
    return res.status(400).json({
      error: 'Publication Blocked: Exhibit must pass all 5 Exam Setting Criteria (Verified) before assigning to units.'
    });
  }

  saveLabOverride(key, {
    assignedUnitIds: Array.from(new Set(unitIds)),
    assignedSets: setLetters
  });

  res.json(
    buildClinicalLabPayload({
      manifest: readLabManifest(),
      overrides: readLabOverrides(),
      svgCatalog: CLINICAL_EXHIBIT_CATALOG
    })
  );
});

app.get('/api/export/html/:type/:unitId', requireAdmin, (req, res) => {
  const ctx = getUnitBundleContext(req.params.unitId);
  if (!ctx) return res.status(404).send('Course unit not found');

  const type = req.params.type === 'guide' ? 'guide' : 'set';
  const setLetter = (req.query.setLetter || 'A').toString().toUpperCase();
  const candidateName = (req.query.candidateName || 'Registered Nursing Candidate').toString();
  const cohortLabel = (req.query.cohortLabel || `${ctx.course.program_track} Cohort 2026`).toString();

  const payload = type === 'guide'
    ? generateStudyGuide({ ...ctx, candidateName, cohortLabel })
    : generateExamSet({ ...ctx, setLetter, candidateName, cohortLabel });

  const html = renderStandaloneReplicaHtml({ type, payload });
  const filename = `${payload.candidateMeta.documentCode}.html`;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.send(html);
});

// ==================== E-COMMERCE PROMO, ORDERS & LIBRARY ====================
app.post('/api/promo/validate', (req, res) => {
  const code = (req.body?.code || '').trim().toUpperCase();
  if (!code) return res.status(400).json({ error: 'Enter a promo code' });
  const promo = db.prepare('SELECT * FROM promo_codes WHERE code = ? AND active = 1').get(code);
  if (!promo) return res.status(404).json({ error: 'Invalid or expired promo code' });
  res.json(promo);
});

app.post('/api/orders', (req, res) => {
  const { customerName, customerEmail, cohortLabel, promoCode, items } = req.body || {};
  if (!customerName || !customerEmail || !Array.isArray(items) || items.length === 0) {
    return res.status(400).json({ error: 'Customer name, email, and at least one cart item are required.' });
  }

  let subtotal = 0;
  const validatedItems = [];

  for (const item of items) {
    const ctx = getUnitBundleContext(item.unitId);
    if (!ctx) continue;

    let price = ctx.unit.guide_price;
    if (item.productType === 'EXAM_SET') price = ctx.unit.set_price;
    if (item.productType === 'MASTERY_BUNDLE') price = ctx.unit.bundle_price;

    const qty = Math.max(1, Number(item.quantity) || 1);
    subtotal += price * qty;
    validatedItems.push({
      university_id: ctx.university.id,
      university_name: ctx.university.name,
      course_id: ctx.course.id,
      course_code: ctx.course.code,
      unit_id: ctx.unit.id,
      unit_title: ctx.unit.title,
      product_type: item.productType,
      set_letter: item.setLetter || null,
      sku: item.sku,
      title: item.title,
      price,
      quantity: qty
    });
  }

  if (validatedItems.length === 0) {
    return res.status(400).json({ error: 'No valid products found in order.' });
  }

  subtotal = Number(subtotal.toFixed(2));
  let discount = 0;
  let appliedPromo = null;
  if (promoCode) {
    const promo = db.prepare('SELECT * FROM promo_codes WHERE code = ? AND active = 1').get(promoCode.trim().toUpperCase());
    if (promo) {
      appliedPromo = promo.code;
      discount = Number((subtotal * (promo.discount_percent / 100)).toFixed(2));
    }
  }

  const total = Number(Math.max(0, subtotal - discount).toFixed(2));
  const orderId = crypto.randomUUID();
  const orderNumber = `NEG-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`;
  const createdAt = new Date().toISOString();

  const insertOrder = db.prepare(`
    INSERT INTO orders (id, order_number, customer_name, customer_email, cohort_label, promo_code, subtotal, discount, total, status, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'PAID', ?)
  `);
  const insertItem = db.prepare(`
    INSERT INTO order_items (
      id, order_id, university_id, university_name, course_id, course_code,
      unit_id, unit_title, product_type, set_letter, sku, title, price, quantity
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  db.exec('BEGIN TRANSACTION');
  try {
    insertOrder.run(orderId, orderNumber, customerName.trim(), customerEmail.trim(), (cohortLabel || 'Cohort 2026').trim(), appliedPromo, subtotal, discount, total, createdAt);
    for (const vi of validatedItems) {
      insertItem.run(
        crypto.randomUUID(),
        orderId,
        vi.university_id,
        vi.university_name,
        vi.course_id,
        vi.course_code,
        vi.unit_id,
        vi.unit_title,
        vi.product_type,
        vi.set_letter,
        vi.sku,
        vi.title,
        vi.price,
        vi.quantity
      );
    }
    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }

  res.status(201).json({
    id: orderId,
    orderNumber,
    customerName: customerName.trim(),
    customerEmail: customerEmail.trim(),
    cohortLabel: (cohortLabel || 'Cohort 2026').trim(),
    promoCode: appliedPromo,
    subtotal,
    discount,
    total,
    status: 'PAID',
    createdAt,
    supportEmail: SUPPORT_EMAIL,
    redirectUrl: PAYMENT_SUCCESS_URL,
    cancelUrl: PAYMENT_CANCEL_URL,
    items: validatedItems
  });
});

app.get('/api/orders', (req, res) => {
  const email = (req.query.email || '').trim().toLowerCase();
  const orders = email
    ? db.prepare('SELECT * FROM orders WHERE LOWER(customer_email) = ? ORDER BY created_at DESC').all(email)
    : db.prepare('SELECT * FROM orders ORDER BY created_at DESC LIMIT 50').all();

  const itemStmt = db.prepare('SELECT * FROM order_items WHERE order_id = ?');
  const enriched = orders.map((o) => ({
    ...o,
    items: itemStmt.all(o.id)
  }));
  res.json(enriched);
});

// ==================== ADMIN CURRICULUM MANAGER CRUD ====================
app.post('/api/admin/universities', requireAdmin, (req, res) => {
  const b = req.body || {};
  if (!b.name || !b.short_name) return res.status(400).json({ error: 'Name and short_name are required' });

  const id = (b.id || b.short_name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + Date.now().toString().slice(-4);
  const tracks = Array.isArray(b.tracks) ? b.tracks : ['BSN'];
  const rubricCols = Array.isArray(b.rubric_columns) ? b.rubric_columns : ['Unit Competency', 'NCJMM Focus', 'Item Mix', 'Benchmark'];

  db.prepare(`
    INSERT INTO universities (
      id, name, short_name, category, tracks_json, primary_color, secondary_color,
      accent_color, surface_color, font_style, exam_platform, header_subtitle,
      rubric_title, rubric_columns_json, watermark_text, sort_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    b.name.trim(),
    b.short_name.trim(),
    b.category || 'University',
    JSON.stringify(tracks),
    b.primary_color || '#0B2545',
    b.secondary_color || '#1D4E89',
    b.accent_color || '#C59B27',
    b.surface_color || '#EBF1F6',
    b.font_style || 'serif-clinical',
    b.exam_platform || `${b.short_name} Proctored Sitting Exam`,
    b.header_subtitle || `${b.name} — Official Proctored Assessment Slate`,
    b.rubric_title || `${b.short_name} Competency & Clinical Judgment Blueprint`,
    JSON.stringify(rubricCols),
    'NursingExamGuides.com',
    Number(b.sort_order) || 50
  );

  const created = db.prepare('SELECT * FROM universities WHERE id = ?').get(id);
  res.status(201).json({ ...created, tracks, rubric_columns: rubricCols });
});

app.delete('/api/admin/universities/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM universities WHERE id = ?').run(req.params.id);
  res.json({ deleted: true });
});

app.post('/api/admin/courses', requireAdmin, (req, res) => {
  const b = req.body || {};
  if (!b.university_id || !b.code || !b.title) {
    return res.status(400).json({ error: 'university_id, code, and title are required' });
  }
  const slug = b.code.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const id = `${b.university_id}-${slug}-${Date.now().toString().slice(-4)}`;

  db.prepare(`
    INSERT INTO courses (id, university_id, code, title, program_track, exam_format, sort_order)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    b.university_id,
    b.code.trim(),
    b.title.trim(),
    b.program_track || 'BSN',
    b.exam_format || 'Proctored Unit & Cumulative Sitting Exam',
    Number(b.sort_order) || 50
  );

  const created = db.prepare('SELECT * FROM courses WHERE id = ?').get(id);
  res.status(201).json(created);
});

app.delete('/api/admin/courses/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM courses WHERE id = ?').run(req.params.id);
  res.json({ deleted: true });
});

app.post('/api/admin/units', requireAdmin, (req, res) => {
  const b = req.body || {};
  if (!b.course_id || !b.title) {
    return res.status(400).json({ error: 'course_id and title are required' });
  }
  const unitNum = Number(b.unit_number) || 1;
  const id = `${b.course_id}-u${unitNum}-${Date.now().toString().slice(-4)}`;
  const focusTags = Array.isArray(b.focus_tags)
    ? b.focus_tags
    : (b.focus_tags || 'Priority ABCs, Pharmacology Hold Limits').split(',').map((s) => s.trim()).filter(Boolean);

  db.prepare(`
    INSERT INTO course_units (
      id, course_id, unit_number, title, exam_type, topic_domain, focus_tags_json,
      guide_price, set_price, bundle_price, sort_order
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(
    id,
    b.course_id,
    unitNum,
    b.title.trim(),
    b.exam_type || 'Proctored Unit Exam',
    b.topic_domain || 'nursing-process',
    JSON.stringify(focusTags),
    Number(b.guide_price) || 19.99,
    Number(b.set_price) || 14.99,
    Number(b.bundle_price) || 79.99,
    unitNum
  );

  const created = db.prepare('SELECT * FROM course_units WHERE id = ?').get(id);
  res.status(201).json({ ...created, focus_tags: focusTags });
});

app.delete('/api/admin/units/:id', requireAdmin, (req, res) => {
  db.prepare('DELETE FROM course_units WHERE id = ?').run(req.params.id);
  res.json({ deleted: true });
});

// ==================== PRODUCTION SPA SERVING ====================
app.get('/clinical-lab/manifest.json', requireAdmin, (req, res) => {
  const manifestPath = path.join(__dirname, '..', 'public', 'clinical-lab', 'manifest.json');
  if (!fs.existsSync(manifestPath)) return res.status(404).json({ error: 'Manifest not initialized' });
  res.sendFile(manifestPath);
});

if (!process.env.VERCEL) {
  const distDir = path.join(__dirname, '..', 'dist');
  if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('/{*splat}', (req, res, next) => {
      if (req.path.startsWith('/api')) return next();
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const PORT = process.env.PORT || 4000;
  app.listen(PORT, () => {
    console.log(`NursingExamGuides.com server running on http://localhost:${PORT}`);
  });
}

export default app;
