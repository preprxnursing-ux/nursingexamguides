import { generateStudyGuide, generateExamSet, renderStandaloneReplicaHtml } from '../server/examEngine.js';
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
import {
  getStats,
  listUniversities,
  listCourses,
  listAllCoursesForSitemap,
  listUnits,
  getUnitBundleContext,
  findPromo,
  createOrderRecord,
  listOrders,
  addUniversity,
  removeUniversity,
  addCourse,
  removeCourse,
  addUnit,
  removeUnit,
  searchCatalog
} from './store.js';

function getEnvConfig(env) {
  const appUrl = (env.APP_URL || 'https://nursingexamguides.com').replace(/\/+$/, '');
  return {
    appUrl,
    canonicalHost: env.CANONICAL_HOST || 'nursingexamguides.com',
    supportEmail: env.SUPPORT_EMAIL || 'support@nursingexamguides.com',
    authCallbackUrl: env.AUTH_CALLBACK_URL || `${appUrl}/api/auth/callback`,
    paymentSuccessUrl: env.PAYMENT_SUCCESS_URL || `${appUrl}/?checkout=success`,
    paymentCancelUrl: env.PAYMENT_CANCEL_URL || `${appUrl}/?checkout=cancelled`,
    allowedOrigins: (env.ALLOWED_ORIGINS || 'https://nursingexamguides.com,https://www.nursingexamguides.com')
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
  };
}

function corsHeaders(request, cfg) {
  const origin = request.headers.get('Origin');
  const headers = {
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  };
  if (origin && (cfg.allowedOrigins.includes(origin) || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin))) {
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Credentials'] = 'true';
  }
  return headers;
}

function jsonResponse(data, status = 200, request, cfg, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      ...corsHeaders(request, cfg),
      ...extraHeaders
    }
  });
}

function getWorkerAdminToken(request, url) {
  return extractAdminToken({
    cookieHeader: request.headers.get('Cookie'),
    authHeader: request.headers.get('Authorization'),
    queryToken: url.searchParams.get('adminToken')
  });
}

const workerLabOverrides = {};

async function readWorkerLabManifest(env, origin) {
  let manifest = { version: 1, syncedAt: null, totalAssets: 0, items: [] };
  if (env.ASSETS) {
    try {
      const mRes = await env.ASSETS.fetch(new Request(`${origin}/clinical-lab/manifest.json`));
      if (mRes.ok) manifest = await mRes.json();
    } catch {
      // ignore missing manifest
    }
  }
  return manifest;
}

async function getWorkerAssignedExhibits(env, origin, unitId, setLetter = 'A') {
  const manifest = await readWorkerLabManifest(env, origin);
  const lab = buildClinicalLabPayload({
    manifest,
    overrides: workerLabOverrides,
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

function parseJsonSafe(str, fallback = []) {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

export default {
  async fetch(request, env) {
    const cfg = getEnvConfig(env);
    const url = new URL(request.url);
    const pathname = url.pathname;
    const host = url.hostname.toLowerCase();

    // Canonical www -> apex redirect for custom domain (leave *.workers.dev / localhost untouched)
    if (host === `www.${cfg.canonicalHost}`) {
      return Response.redirect(`${cfg.appUrl}${url.pathname}${url.search}`, 301);
    }

    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(request, cfg) });
    }

    try {
      // ==================== ROBOTS & SITEMAP ====================
      if (request.method === 'GET' && pathname === '/robots.txt') {
        const body = `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /?tab=admin\n\nSitemap: ${cfg.appUrl}/sitemap.xml\n`;
        return new Response(body, { status: 200, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
      }

      if (request.method === 'GET' && pathname === '/sitemap.xml') {
        const [unis, courses] = await Promise.all([listUniversities(env), listAllCoursesForSitemap(env)]);
        const today = new Date().toISOString().slice(0, 10);
        const urls = [
          { loc: `${cfg.appUrl}/`, priority: '1.0', changefreq: 'weekly' },
          { loc: `${cfg.appUrl}/?tab=catalog`, priority: '0.9', changefreq: 'weekly' },
          ...unis.map((u) => ({
            loc: `${cfg.appUrl}/?tab=catalog&amp;uni=${encodeURIComponent(u.id)}`,
            priority: '0.8',
            changefreq: 'weekly'
          })),
          ...courses.map((c) => ({
            loc: `${cfg.appUrl}/?tab=catalog&amp;uni=${encodeURIComponent(c.university_id)}&amp;course=${encodeURIComponent(c.id)}`,
            priority: '0.7',
            changefreq: 'weekly'
          }))
        ];
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((u) => `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${u.changefreq}</changefreq>\n    <priority>${u.priority}</priority>\n  </url>`)
          .join('\n')}\n</urlset>`;
        return new Response(xml, { status: 200, headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
      }

      // ==================== HEALTH, CONFIG & AUTH CALLBACK ====================
      if (request.method === 'GET' && pathname === '/api/health') {
        const stats = await getStats(env);
        return jsonResponse(
          { ok: true, brand: 'NursingExamGuides.com', runtime: 'cloudflare-workers', appUrl: cfg.appUrl, supportEmail: cfg.supportEmail, stats },
          200,
          request,
          cfg
        );
      }

      if (request.method === 'GET' && pathname === '/api/config') {
        return jsonResponse(
          {
            appUrl: cfg.appUrl,
            canonicalHost: cfg.canonicalHost,
            supportEmail: cfg.supportEmail,
            authCallbackUrl: cfg.authCallbackUrl,
            paymentSuccessUrl: cfg.paymentSuccessUrl,
            paymentCancelUrl: cfg.paymentCancelUrl
          },
          200,
          request,
          cfg
        );
      }

      if (request.method === 'GET' && pathname === '/api/auth/callback') {
        return Response.redirect(`${cfg.appUrl}/?tab=library`, 302);
      }

      // ==================== 3-STEP CASCADING SELECTOR, SEARCH & CATALOG ====================
      if (request.method === 'GET' && pathname === '/api/universities') {
        return jsonResponse(await listUniversities(env), 200, request, cfg);
      }

      if (request.method === 'GET' && pathname === '/api/search') {
        const q = url.searchParams.get('q') || '';
        const limit = Math.min(Math.max(parseInt(url.searchParams.get('limit'), 10) || 12, 1), 30);
        return jsonResponse(await searchCatalog(env, q, limit), 200, request, cfg);
      }

      let match;
      if (request.method === 'GET' && (match = pathname.match(/^\/api\/universities\/([^/]+)\/courses$/))) {
        return jsonResponse(await listCourses(env, decodeURIComponent(match[1])), 200, request, cfg);
      }

      if (request.method === 'GET' && (match = pathname.match(/^\/api\/courses\/([^/]+)\/units$/))) {
        return jsonResponse(await listUnits(env, decodeURIComponent(match[1])), 200, request, cfg);
      }

      if (request.method === 'GET' && (match = pathname.match(/^\/api\/units\/([^/]+)\/products$/))) {
        const ctx = await getUnitBundleContext(env, decodeURIComponent(match[1]));
        if (!ctx) return jsonResponse({ error: 'Course unit not found' }, 404, request, cfg);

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

        return jsonResponse(
          {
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
          },
          200,
          request,
          cfg
        );
      }

      // ==================== AUTOMATED GENERATION & EXPORT ENGINE ====================
      if (request.method === 'GET' && (match = pathname.match(/^\/api\/generate\/study-guide\/([^/]+)$/))) {
        const ctx = await getUnitBundleContext(env, decodeURIComponent(match[1]));
        if (!ctx) return jsonResponse({ error: 'Course unit not found' }, 404, request, cfg);
        const candidateName = url.searchParams.get('candidateName') || 'Registered Nursing Candidate';
        const cohortLabel = url.searchParams.get('cohortLabel') || `${ctx.course.program_track} Cohort 2026`;
        return jsonResponse(generateStudyGuide({ ...ctx, candidateName, cohortLabel }), 200, request, cfg);
      }

      if (request.method === 'GET' && (match = pathname.match(/^\/api\/generate\/exam-set\/([^/]+)\/([^/]+)$/))) {
        const unitId = decodeURIComponent(match[1]);
        const setLetter = decodeURIComponent(match[2]);
        const ctx = await getUnitBundleContext(env, unitId);
        if (!ctx) return jsonResponse({ error: 'Course unit not found' }, 404, request, cfg);
        const candidateName = url.searchParams.get('candidateName') || 'Registered Nursing Candidate';
        const cohortLabel = url.searchParams.get('cohortLabel') || `${ctx.course.program_track} Cohort 2026`;
        const assignedExhibits = await getWorkerAssignedExhibits(env, url.origin, unitId, setLetter);
        return jsonResponse(
          generateExamSet({ ...ctx, setLetter, candidateName, cohortLabel, assignedExhibits }),
          200,
          request,
          cfg
        );
      }

      // ==================== ADMIN AUTH & EXPORT GUARD ====================
      if (request.method === 'POST' && pathname === '/api/admin/login') {
        const expected = getExpectedPassword(env);
        if (!expected) {
          return jsonResponse({ error: 'ADMIN_PASSWORD secret is not configured in Cloudflare Workers.' }, 503, request, cfg);
        }
        const body = await request.json().catch(() => ({}));
        const password = (body?.password ?? body?.passcode ?? '').toString();
        const valid = await verifyAdminPassword(password, env);
        if (!valid) {
          return jsonResponse({ error: 'Invalid Admin password.' }, 401, request, cfg);
        }
        const token = await signAdminToken(env);
        const cookie = buildAdminCookieHeader(token, { secure: url.protocol === 'https:' });
        return jsonResponse({ authenticated: true, token }, 200, request, cfg, { 'Set-Cookie': cookie });
      }

      if (request.method === 'POST' && pathname === '/api/admin/logout') {
        const cookie = buildAdminCookieHeader('', { secure: url.protocol === 'https:', maxAgeSeconds: 0 });
        return jsonResponse({ authenticated: false }, 200, request, cfg, { 'Set-Cookie': cookie });
      }

      if (request.method === 'GET' && pathname === '/api/admin/session') {
        const token = getWorkerAdminToken(request, url);
        const authenticated = await verifyAdminToken(token, env);
        return jsonResponse({ authenticated }, 200, request, cfg);
      }

      if (request.method === 'GET' && (match = pathname.match(/^\/api\/export\/html\/([^/]+)\/([^/]+)$/))) {
        const token = getWorkerAdminToken(request, url);
        if (!(await verifyAdminToken(token, env))) {
          return jsonResponse({ error: 'Admin authentication required for export and download.' }, 403, request, cfg);
        }
        const type = match[1] === 'guide' ? 'guide' : 'set';
        const ctx = await getUnitBundleContext(env, decodeURIComponent(match[2]));
        if (!ctx) return new Response('Course unit not found', { status: 404 });
        const setLetter = (url.searchParams.get('setLetter') || 'A').toUpperCase();
        const candidateName = url.searchParams.get('candidateName') || 'Registered Nursing Candidate';
        const cohortLabel = url.searchParams.get('cohortLabel') || `${ctx.course.program_track} Cohort 2026`;
        const payload =
          type === 'guide'
            ? generateStudyGuide({ ...ctx, candidateName, cohortLabel })
            : generateExamSet({ ...ctx, setLetter, candidateName, cohortLabel });
        const html = renderStandaloneReplicaHtml({ type, payload });
        return new Response(html, {
          status: 200,
          headers: {
            'Content-Type': 'text/html; charset=utf-8',
            'Content-Disposition': `attachment; filename="${payload.candidateMeta.documentCode}.html"`
          }
        });
      }

      // ==================== E-COMMERCE PROMO, ORDERS & LIBRARY ====================
      if (request.method === 'POST' && pathname === '/api/promo/validate') {
        const body = await request.json().catch(() => ({}));
        const code = (body?.code || '').trim().toUpperCase();
        if (!code) return jsonResponse({ error: 'Enter a promo code' }, 400, request, cfg);
        const promo = await findPromo(env, code);
        if (!promo) return jsonResponse({ error: 'Invalid or expired promo code' }, 404, request, cfg);
        return jsonResponse(promo, 200, request, cfg);
      }

      if (request.method === 'POST' && pathname === '/api/orders') {
        const body = await request.json().catch(() => ({}));
        const { customerName, customerEmail, cohortLabel, promoCode, items } = body || {};
        if (!customerName || !customerEmail || !Array.isArray(items) || items.length === 0) {
          return jsonResponse({ error: 'Customer name, email, and at least one cart item are required.' }, 400, request, cfg);
        }

        let subtotal = 0;
        const validatedItems = [];
        for (const item of items) {
          const ctx = await getUnitBundleContext(env, item.unitId);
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
          return jsonResponse({ error: 'No valid products found in order.' }, 400, request, cfg);
        }

        subtotal = Number(subtotal.toFixed(2));
        let discount = 0;
        let appliedPromo = null;
        if (promoCode) {
          const promo = await findPromo(env, promoCode.trim().toUpperCase());
          if (promo) {
            appliedPromo = promo.code;
            discount = Number((subtotal * (promo.discount_percent / 100)).toFixed(2));
          }
        }

        const total = Number(Math.max(0, subtotal - discount).toFixed(2));
        const order = {
          id: crypto.randomUUID(),
          orderNumber: `NEG-${Date.now().toString().slice(-6)}-${Math.floor(100 + Math.random() * 900)}`,
          customerName: customerName.trim(),
          customerEmail: customerEmail.trim(),
          cohortLabel: (cohortLabel || 'Cohort 2026').trim(),
          promoCode: appliedPromo,
          subtotal,
          discount,
          total,
          status: 'PAID',
          createdAt: new Date().toISOString()
        };

        await createOrderRecord(env, order, validatedItems);

        return jsonResponse(
          {
            ...order,
            supportEmail: cfg.supportEmail,
            redirectUrl: cfg.paymentSuccessUrl,
            cancelUrl: cfg.paymentCancelUrl,
            items: validatedItems
          },
          201,
          request,
          cfg
        );
      }

      if (request.method === 'GET' && pathname === '/api/orders') {
        const email = url.searchParams.get('email') || '';
        return jsonResponse(await listOrders(env, email), 200, request, cfg);
      }

      // ==================== ADMIN CURRICULUM MANAGER ====================
      const adminOnlyPaths = pathname.startsWith('/api/admin/') && pathname !== '/api/admin/login' && pathname !== '/api/admin/logout' && pathname !== '/api/admin/session';
      if (adminOnlyPaths || pathname === '/clinical-lab/manifest.json') {
        const token = getWorkerAdminToken(request, url);
        if (!(await verifyAdminToken(token, env))) {
          return jsonResponse({ error: 'Admin authentication required.' }, 403, request, cfg);
        }
      }

      if (request.method === 'GET' && pathname === '/api/admin/clinical-lab') {
        const manifest = await readWorkerLabManifest(env, url.origin);
        return jsonResponse(
          buildClinicalLabPayload({ manifest, overrides: workerLabOverrides, svgCatalog: CLINICAL_EXHIBIT_CATALOG }),
          200,
          request,
          cfg
        );
      }

      if (request.method === 'POST' && pathname === '/api/admin/clinical-lab/audit') {
        const b = await request.json().catch(() => ({}));
        const key = String(b?.exhibitKey || '').trim();
        if (!key) return jsonResponse({ error: 'exhibitKey is required.' }, 400, request, cfg);
        const licenseType = String(b?.licenseType || 'Proprietary / Owned').trim();
        const isOwned = licenseType.toLowerCase().includes('proprietary') || licenseType === 'original-svg';
        const sourceName = String(b?.sourceName || (isOwned ? 'NursingExamGuides.com' : '')).trim();
        const sourceAttribution = String(b?.sourceAttribution || b?.attribution || (isOwned ? '© NursingExamGuides.com' : '')).trim();
        const attribution = sourceAttribution;
        const criteriaPassed = b?.criteriaPassed || {};
        const desiredStatus = b?.auditStatus === 'verified' ? 'verified' : 'pending';
        if (desiredStatus === 'verified' && isCcByFlagged(licenseType, attribution)) {
          return jsonResponse({ error: 'Legal Check Blocked: CC-BY exhibits require attribution before verification.' }, 400, request, cfg);
        }
        if (desiredStatus === 'verified' && !checkAllFiveCriteria(criteriaPassed)) {
          return jsonResponse({ error: '5-Point Criteria Blocked: All 5 Exam Setting Criteria must pass.' }, 400, request, cfg);
        }
        workerLabOverrides[key] = {
          ...(workerLabOverrides[key] || {}),
          licenseType,
          sourceName,
          sourceAttribution,
          attribution,
          criteriaPassed,
          auditStatus: isCcByFlagged(licenseType, attribution) ? 'pending' : desiredStatus,
          ...(b?.hotspot !== undefined ? { hotspot: b.hotspot } : {})
        };
        const manifest = await readWorkerLabManifest(env, url.origin);
        return jsonResponse(
          buildClinicalLabPayload({ manifest, overrides: workerLabOverrides, svgCatalog: CLINICAL_EXHIBIT_CATALOG }),
          200,
          request,
          cfg
        );
      }

      if (request.method === 'POST' && pathname === '/api/admin/clinical-lab/assign') {
        const b = await request.json().catch(() => ({}));
        const key = String(b?.exhibitKey || '').trim();
        const unitIds = Array.isArray(b?.unitIds) ? b.unitIds.map(String).filter(Boolean) : [];
        const setLetters = Array.isArray(b?.setLetters) && b.setLetters.length ? b.setLetters.map((s) => String(s).toUpperCase()) : ['A'];
        if (!key) return jsonResponse({ error: 'exhibitKey is required.' }, 400, request, cfg);
        const manifest = await readWorkerLabManifest(env, url.origin);
        const lab = buildClinicalLabPayload({ manifest, overrides: workerLabOverrides, svgCatalog: CLINICAL_EXHIBIT_CATALOG });
        const targetItem = [...lab.manifest.items, ...lab.svgCatalog].find((i) => i.key === key);
        if (!targetItem) return jsonResponse({ error: 'Clinical Lab exhibit not found.' }, 404, request, cfg);
        if (targetItem.legalFlagged || targetItem.auditStatus !== 'verified') {
          return jsonResponse({ error: 'Publication Blocked: Exhibit must be Verified (5/5 Criteria) and legally attributed.' }, 400, request, cfg);
        }
        workerLabOverrides[key] = {
          ...(workerLabOverrides[key] || {}),
          assignedUnitIds: Array.from(new Set(unitIds)),
          assignedSets: setLetters
        };
        return jsonResponse(
          buildClinicalLabPayload({ manifest, overrides: workerLabOverrides, svgCatalog: CLINICAL_EXHIBIT_CATALOG }),
          200,
          request,
          cfg
        );
      }

      if (request.method === 'POST' && pathname === '/api/admin/universities') {
        const body = await request.json().catch(() => ({}));
        if (!body.name || !body.short_name) return jsonResponse({ error: 'Name and short_name are required' }, 400, request, cfg);
        return jsonResponse(await addUniversity(env, body), 201, request, cfg);
      }

      if (request.method === 'DELETE' && (match = pathname.match(/^\/api\/admin\/universities\/([^/]+)$/))) {
        await removeUniversity(env, decodeURIComponent(match[1]));
        return jsonResponse({ deleted: true }, 200, request, cfg);
      }

      if (request.method === 'POST' && pathname === '/api/admin/courses') {
        const body = await request.json().catch(() => ({}));
        if (!body.university_id || !body.code || !body.title) {
          return jsonResponse({ error: 'university_id, code, and title are required' }, 400, request, cfg);
        }
        return jsonResponse(await addCourse(env, body), 201, request, cfg);
      }

      if (request.method === 'DELETE' && (match = pathname.match(/^\/api\/admin\/courses\/([^/]+)$/))) {
        await removeCourse(env, decodeURIComponent(match[1]));
        return jsonResponse({ deleted: true }, 200, request, cfg);
      }

      if (request.method === 'POST' && pathname === '/api/admin/units') {
        const body = await request.json().catch(() => ({}));
        if (!body.course_id || !body.title) return jsonResponse({ error: 'course_id and title are required' }, 400, request, cfg);
        return jsonResponse(await addUnit(env, body), 201, request, cfg);
      }

      if (request.method === 'DELETE' && (match = pathname.match(/^\/api\/admin\/units\/([^/]+)$/))) {
        await removeUnit(env, decodeURIComponent(match[1]));
        return jsonResponse({ deleted: true }, 200, request, cfg);
      }

      // Pass non-API requests to Cloudflare Static Assets (SPA fallback handled by wrangler.jsonc)
      if (env.ASSETS) {
        return env.ASSETS.fetch(request);
      }

      return jsonResponse({ error: 'Not found' }, 404, request, cfg);
    } catch (err) {
      return jsonResponse({ error: err?.message || 'Internal Worker Error' }, 500, request, cfg);
    }
  }
};
