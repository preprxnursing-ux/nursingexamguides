import { UNIVERSITIES, COURSE_CATALOG, PROMO_CODES } from '../shared/curriculumData.js';

function createInitialMemoryStore() {
  const universities = UNIVERSITIES.map((u) => ({
    ...u,
    tracks_json: JSON.stringify(u.tracks),
    rubric_columns_json: JSON.stringify(u.rubric_columns),
    watermark_text: 'NursingExamGuides.com'
  }));

  const courses = [];
  const units = [];
  let cOrder = 1;

  for (const course of COURSE_CATALOG) {
    const slugCode = course.code.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const courseId = `${course.university_id}-${slugCode}`;
    courses.push({
      id: courseId,
      university_id: course.university_id,
      code: course.code,
      title: course.title,
      program_track: course.program_track,
      exam_format: course.exam_format,
      sort_order: cOrder++
    });

    for (const unit of course.units) {
      const unitId = `${courseId}-u${unit.unit_number}`;
      const isFinal =
        unit.unit_number >= 8 &&
        (unit.title.toLowerCase().includes('final') ||
          unit.title.toLowerCase().includes('predictor') ||
          unit.title.toLowerCase().includes('exit'));
      units.push({
        id: unitId,
        course_id: courseId,
        unit_number: unit.unit_number,
        title: unit.title,
        exam_type: unit.exam_type,
        topic_domain: unit.topic_domain,
        focus_tags_json: JSON.stringify(unit.focus_tags),
        guide_price: isFinal ? 24.99 : 19.99,
        set_price: isFinal ? 16.99 : 14.99,
        bundle_price: isFinal ? 89.99 : 79.99,
        sort_order: unit.unit_number
      });
    }
  }

  return {
    universities,
    courses,
    units,
    orders: [],
    promoCodes: [...PROMO_CODES]
  };
}

let memStore = null;
function getMem() {
  if (!memStore) {
    memStore = createInitialMemoryStore();
  }
  return memStore;
}

function parseJsonSafe(str, fallback = []) {
  try {
    return JSON.parse(str);
  } catch {
    return fallback;
  }
}

export async function ensureD1Seeded(db) {
  const row = await db.prepare('SELECT COUNT(*) as cnt FROM universities').first();
  if (row && Number(row.cnt) > 0) return;

  const mem = createInitialMemoryStore();
  const stmts = [];

  for (const u of mem.universities) {
    stmts.push(
      db
        .prepare(
          `INSERT OR IGNORE INTO universities (
            id, name, short_name, category, tracks_json, primary_color, secondary_color,
            accent_color, surface_color, font_style, exam_platform, header_subtitle,
            rubric_title, rubric_columns_json, watermark_text, sort_order
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          u.id, u.name, u.short_name, u.category, u.tracks_json, u.primary_color,
          u.secondary_color, u.accent_color, u.surface_color, u.font_style,
          u.exam_platform, u.header_subtitle, u.rubric_title, u.rubric_columns_json,
          u.watermark_text, u.sort_order
        )
    );
  }

  for (const c of mem.courses) {
    stmts.push(
      db
        .prepare(
          `INSERT OR IGNORE INTO courses (id, university_id, code, title, program_track, exam_format, sort_order)
           VALUES (?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(c.id, c.university_id, c.code, c.title, c.program_track, c.exam_format, c.sort_order)
    );
  }

  for (const unit of mem.units) {
    stmts.push(
      db
        .prepare(
          `INSERT OR IGNORE INTO course_units (
            id, course_id, unit_number, title, exam_type, topic_domain, focus_tags_json,
            guide_price, set_price, bundle_price, sort_order
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        )
        .bind(
          unit.id, unit.course_id, unit.unit_number, unit.title, unit.exam_type,
          unit.topic_domain, unit.focus_tags_json, unit.guide_price, unit.set_price,
          unit.bundle_price, unit.sort_order
        )
    );
  }

  for (const p of mem.promoCodes) {
    stmts.push(
      db
        .prepare('INSERT OR IGNORE INTO promo_codes (code, discount_percent, description, active) VALUES (?, ?, ?, 1)')
        .bind(p.code, p.discount_percent, p.description)
    );
  }

  for (let i = 0; i < stmts.length; i += 50) {
    await db.batch(stmts.slice(i, i + 50));
  }
}

export async function getStats(env) {
  if (env.DB) {
    await ensureD1Seeded(env.DB);
    const [u, c, cu, o] = await Promise.all([
      env.DB.prepare('SELECT COUNT(*) as c FROM universities').first(),
      env.DB.prepare('SELECT COUNT(*) as c FROM courses').first(),
      env.DB.prepare('SELECT COUNT(*) as c FROM course_units').first(),
      env.DB.prepare('SELECT COUNT(*) as c FROM orders').first()
    ]);
    return {
      universities: Number(u?.c || 0),
      courses: Number(c?.c || 0),
      units: Number(cu?.c || 0),
      orders: Number(o?.c || 0)
    };
  }
  const m = getMem();
  return {
    universities: m.universities.length,
    courses: m.courses.length,
    units: m.units.length,
    orders: m.orders.length
  };
}

export async function listUniversities(env) {
  if (env.DB) {
    await ensureD1Seeded(env.DB);
    const { results } = await env.DB.prepare(`
      SELECT u.*,
        (SELECT COUNT(*) FROM courses c WHERE c.university_id = u.id) as course_count,
        (SELECT COUNT(*) FROM course_units cu JOIN courses c2 ON cu.course_id = c2.id WHERE c2.university_id = u.id) as unit_count
      FROM universities u
      ORDER BY u.sort_order ASC, u.name ASC
    `).all();
    return results.map((u) => ({
      ...u,
      tracks: parseJsonSafe(u.tracks_json),
      rubric_columns: parseJsonSafe(u.rubric_columns_json)
    }));
  }

  const m = getMem();
  return [...m.universities]
    .sort((a, b) => (a.sort_order - b.sort_order) || a.name.localeCompare(b.name))
    .map((u) => {
      const uniCourses = m.courses.filter((c) => c.university_id === u.id);
      const courseIds = new Set(uniCourses.map((c) => c.id));
      const unitCount = m.units.filter((unit) => courseIds.has(unit.course_id)).length;
      return {
        ...u,
        course_count: uniCourses.length,
        unit_count: unitCount,
        tracks: parseJsonSafe(u.tracks_json),
        rubric_columns: parseJsonSafe(u.rubric_columns_json)
      };
    });
}

export async function listCourses(env, universityId) {
  if (env.DB) {
    await ensureD1Seeded(env.DB);
    const { results } = await env.DB.prepare(`
      SELECT c.*, (SELECT COUNT(*) FROM course_units cu WHERE cu.course_id = c.id) as unit_count
      FROM courses c WHERE c.university_id = ? ORDER BY c.sort_order ASC, c.code ASC
    `).bind(universityId).all();
    return results;
  }

  const m = getMem();
  return m.courses
    .filter((c) => c.university_id === universityId)
    .sort((a, b) => (a.sort_order - b.sort_order) || a.code.localeCompare(b.code))
    .map((c) => ({
      ...c,
      unit_count: m.units.filter((u) => u.course_id === c.id).length
    }));
}

export async function listAllCoursesForSitemap(env) {
  if (env.DB) {
    await ensureD1Seeded(env.DB);
    const { results } = await env.DB.prepare('SELECT id, university_id FROM courses ORDER BY sort_order ASC').all();
    return results;
  }
  return getMem().courses;
}

export async function listUnits(env, courseId) {
  if (env.DB) {
    await ensureD1Seeded(env.DB);
    const { results } = await env.DB.prepare(
      'SELECT * FROM course_units WHERE course_id = ? ORDER BY unit_number ASC, sort_order ASC'
    ).bind(courseId).all();
    return results.map((u) => ({ ...u, focus_tags: parseJsonSafe(u.focus_tags_json) }));
  }

  const m = getMem();
  return m.units
    .filter((u) => u.course_id === courseId)
    .sort((a, b) => (a.unit_number - b.unit_number) || (a.sort_order - b.sort_order))
    .map((u) => ({ ...u, focus_tags: parseJsonSafe(u.focus_tags_json) }));
}

export async function getUnitBundleContext(env, unitId) {
  if (env.DB) {
    await ensureD1Seeded(env.DB);
    const unit = await env.DB.prepare('SELECT * FROM course_units WHERE id = ?').bind(unitId).first();
    if (!unit) return null;
    const course = await env.DB.prepare('SELECT * FROM courses WHERE id = ?').bind(unit.course_id).first();
    if (!course) return null;
    const university = await env.DB.prepare('SELECT * FROM universities WHERE id = ?').bind(course.university_id).first();
    if (!university) return null;
    return { university, course, unit };
  }

  const m = getMem();
  const unit = m.units.find((u) => u.id === unitId);
  if (!unit) return null;
  const course = m.courses.find((c) => c.id === unit.course_id);
  if (!course) return null;
  const university = m.universities.find((u) => u.id === course.university_id);
  if (!university) return null;
  return { university, course, unit };
}

export async function findPromo(env, code) {
  if (env.DB) {
    await ensureD1Seeded(env.DB);
    return env.DB.prepare('SELECT * FROM promo_codes WHERE code = ? AND active = 1').bind(code).first();
  }
  return getMem().promoCodes.find((p) => p.code === code && p.active === 1) || null;
}

export async function createOrderRecord(env, order, items) {
  if (env.DB) {
    await ensureD1Seeded(env.DB);
    const stmts = [
      env.DB.prepare(`
        INSERT INTO orders (id, order_number, customer_name, customer_email, cohort_label, promo_code, subtotal, discount, total, status, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'PAID', ?)
      `).bind(
        order.id, order.orderNumber, order.customerName, order.customerEmail, order.cohortLabel,
        order.promoCode, order.subtotal, order.discount, order.total, order.createdAt
      )
    ];

    for (const vi of items) {
      stmts.push(
        env.DB.prepare(`
          INSERT INTO order_items (
            id, order_id, university_id, university_name, course_id, course_code,
            unit_id, unit_title, product_type, set_letter, sku, title, price, quantity
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `).bind(
          crypto.randomUUID(), order.id, vi.university_id, vi.university_name, vi.course_id,
          vi.course_code, vi.unit_id, vi.unit_title, vi.product_type, vi.set_letter,
          vi.sku, vi.title, vi.price, vi.quantity
        )
      );
    }

    await env.DB.batch(stmts);
    return;
  }

  getMem().orders.unshift({
    id: order.id,
    order_number: order.orderNumber,
    customer_name: order.customerName,
    customer_email: order.customerEmail,
    cohort_label: order.cohortLabel,
    promo_code: order.promoCode,
    subtotal: order.subtotal,
    discount: order.discount,
    total: order.total,
    status: 'PAID',
    created_at: order.createdAt,
    items: items.map((vi) => ({ id: crypto.randomUUID(), order_id: order.id, ...vi }))
  });
}

export async function listOrders(env, email = '') {
  const cleanEmail = email.trim().toLowerCase();
  if (env.DB) {
    await ensureD1Seeded(env.DB);
    const { results: orders } = cleanEmail
      ? await env.DB.prepare('SELECT * FROM orders WHERE LOWER(customer_email) = ? ORDER BY created_at DESC').bind(cleanEmail).all()
      : await env.DB.prepare('SELECT * FROM orders ORDER BY created_at DESC LIMIT 50').all();

    const enriched = [];
    for (const o of orders) {
      const { results: items } = await env.DB.prepare('SELECT * FROM order_items WHERE order_id = ?').bind(o.id).all();
      enriched.push({ ...o, items });
    }
    return enriched;
  }

  const m = getMem();
  return cleanEmail
    ? m.orders.filter((o) => o.customer_email.toLowerCase() === cleanEmail)
    : m.orders.slice(0, 50);
}

export async function addUniversity(env, b) {
  const id = (b.id || b.short_name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + Date.now().toString().slice(-4);
  const tracks = Array.isArray(b.tracks) ? b.tracks : ['BSN'];
  const rubricCols = Array.isArray(b.rubric_columns) ? b.rubric_columns : ['Unit Competency', 'NCJMM Focus', 'Item Mix', 'Benchmark'];
  const rec = {
    id,
    name: b.name.trim(),
    short_name: b.short_name.trim(),
    category: b.category || 'University',
    tracks_json: JSON.stringify(tracks),
    primary_color: b.primary_color || '#0B2545',
    secondary_color: b.secondary_color || '#1D4E89',
    accent_color: b.accent_color || '#C59B27',
    surface_color: b.surface_color || '#EBF1F6',
    font_style: b.font_style || 'serif-clinical',
    exam_platform: b.exam_platform || `${b.short_name} Proctored Sitting Exam`,
    header_subtitle: b.header_subtitle || `${b.name} — Official Proctored Assessment Slate`,
    rubric_title: b.rubric_title || `${b.short_name} Competency & Clinical Judgment Blueprint`,
    rubric_columns_json: JSON.stringify(rubricCols),
    watermark_text: 'NursingExamGuides.com',
    sort_order: Number(b.sort_order) || 50
  };

  if (env.DB) {
    await ensureD1Seeded(env.DB);
    await env.DB.prepare(`
      INSERT INTO universities (
        id, name, short_name, category, tracks_json, primary_color, secondary_color,
        accent_color, surface_color, font_style, exam_platform, header_subtitle,
        rubric_title, rubric_columns_json, watermark_text, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      rec.id, rec.name, rec.short_name, rec.category, rec.tracks_json, rec.primary_color,
      rec.secondary_color, rec.accent_color, rec.surface_color, rec.font_style,
      rec.exam_platform, rec.header_subtitle, rec.rubric_title, rec.rubric_columns_json,
      rec.watermark_text, rec.sort_order
    ).run();
  } else {
    getMem().universities.push(rec);
  }
  return { ...rec, tracks, rubric_columns: rubricCols };
}

export async function removeUniversity(env, id) {
  if (env.DB) {
    await env.DB.prepare('DELETE FROM universities WHERE id = ?').bind(id).run();
    return;
  }
  const m = getMem();
  const removedCourses = new Set(m.courses.filter((c) => c.university_id === id).map((c) => c.id));
  m.universities = m.universities.filter((u) => u.id !== id);
  m.courses = m.courses.filter((c) => c.university_id !== id);
  m.units = m.units.filter((u) => !removedCourses.has(u.course_id));
}

export async function addCourse(env, b) {
  const slug = b.code.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const id = `${b.university_id}-${slug}-${Date.now().toString().slice(-4)}`;
  const rec = {
    id,
    university_id: b.university_id,
    code: b.code.trim(),
    title: b.title.trim(),
    program_track: b.program_track || 'BSN',
    exam_format: b.exam_format || 'Proctored Unit & Cumulative Sitting Exam',
    sort_order: Number(b.sort_order) || 50
  };
  if (env.DB) {
    await ensureD1Seeded(env.DB);
    await env.DB.prepare(
      'INSERT INTO courses (id, university_id, code, title, program_track, exam_format, sort_order) VALUES (?, ?, ?, ?, ?, ?, ?)'
    ).bind(rec.id, rec.university_id, rec.code, rec.title, rec.program_track, rec.exam_format, rec.sort_order).run();
  } else {
    getMem().courses.push(rec);
  }
  return rec;
}

export async function removeCourse(env, id) {
  if (env.DB) {
    await env.DB.prepare('DELETE FROM courses WHERE id = ?').bind(id).run();
    return;
  }
  const m = getMem();
  m.courses = m.courses.filter((c) => c.id !== id);
  m.units = m.units.filter((u) => u.course_id !== id);
}

export async function addUnit(env, b) {
  const unitNum = Number(b.unit_number) || 1;
  const id = `${b.course_id}-u${unitNum}-${Date.now().toString().slice(-4)}`;
  const focusTags = Array.isArray(b.focus_tags)
    ? b.focus_tags
    : (b.focus_tags || 'Priority ABCs, Pharmacology Hold Limits').split(',').map((s) => s.trim()).filter(Boolean);

  const rec = {
    id,
    course_id: b.course_id,
    unit_number: unitNum,
    title: b.title.trim(),
    exam_type: b.exam_type || 'Proctored Unit Exam',
    topic_domain: b.topic_domain || 'nursing-process',
    focus_tags_json: JSON.stringify(focusTags),
    guide_price: Number(b.guide_price) || 19.99,
    set_price: Number(b.set_price) || 14.99,
    bundle_price: Number(b.bundle_price) || 79.99,
    sort_order: unitNum
  };

  if (env.DB) {
    await ensureD1Seeded(env.DB);
    await env.DB.prepare(`
      INSERT INTO course_units (
        id, course_id, unit_number, title, exam_type, topic_domain, focus_tags_json,
        guide_price, set_price, bundle_price, sort_order
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      rec.id, rec.course_id, rec.unit_number, rec.title, rec.exam_type,
      rec.topic_domain, rec.focus_tags_json, rec.guide_price, rec.set_price,
      rec.bundle_price, rec.sort_order
    ).run();
  } else {
    getMem().units.push(rec);
  }
  return { ...rec, focus_tags: focusTags };
}

export async function removeUnit(env, id) {
  if (env.DB) {
    await env.DB.prepare('DELETE FROM course_units WHERE id = ?').bind(id).run();
    return;
  }
  const m = getMem();
  m.units = m.units.filter((u) => u.id !== id);
}

export async function searchCatalog(env, rawQuery, maxPerGroup = 12) {
  const q = String(rawQuery || '').trim();
  if (!q) {
    return {
      query: '',
      counts: { universities: 0, courses: 0, units: 0, total: 0 },
      universities: [],
      courses: [],
      units: []
    };
  }

  const qLower = q.toLowerCase();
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

  let allUniversities = [];
  let allCourses = [];
  let allUnits = [];

  if (env.DB) {
    await ensureD1Seeded(env.DB);
    allUniversities = await listUniversities(env);
    const { results: cRows } = await env.DB.prepare(`
      SELECT c.*, u.name as university_name, u.short_name as university_short_name, u.primary_color, u.accent_color,
        (SELECT COUNT(*) FROM course_units cu WHERE cu.course_id = c.id) as unit_count
      FROM courses c JOIN universities u ON c.university_id = u.id
      ORDER BY u.sort_order ASC, c.sort_order ASC, c.code ASC
    `).all();
    allCourses = cRows;
    const { results: uRows } = await env.DB.prepare(`
      SELECT cu.*, c.id as course_id, c.code as course_code, c.title as course_title, c.program_track,
        u.id as university_id, u.name as university_name, u.short_name as university_short_name, u.primary_color, u.accent_color
      FROM course_units cu
      JOIN courses c ON cu.course_id = c.id
      JOIN universities u ON c.university_id = u.id
      ORDER BY u.sort_order ASC, c.sort_order ASC, cu.unit_number ASC
    `).all();
    allUnits = uRows;
  } else {
    const m = getMem();
    allUniversities = await listUniversities(env);
    const uniMap = new Map(allUniversities.map((u) => [u.id, u]));
    const courseMap = new Map();
    allCourses = m.courses.map((c) => {
      const u = uniMap.get(c.university_id);
      const unitCount = m.units.filter((cu) => cu.course_id === c.id).length;
      const item = {
        ...c,
        university_name: u?.name || '',
        university_short_name: u?.short_name || '',
        primary_color: u?.primary_color || '#0B2545',
        accent_color: u?.accent_color || '#C59B27',
        unit_count: unitCount
      };
      courseMap.set(c.id, item);
      return item;
    });
    allUnits = m.units.map((cu) => {
      const c = courseMap.get(cu.course_id);
      const u = c ? uniMap.get(c.university_id) : null;
      return {
        ...cu,
        course_id: cu.course_id,
        course_code: c?.code || '',
        course_title: c?.title || '',
        program_track: c?.program_track || '',
        university_id: u?.id || '',
        university_name: u?.name || '',
        university_short_name: u?.short_name || '',
        primary_color: u?.primary_color || '#0B2545',
        accent_color: u?.accent_color || '#C59B27'
      };
    });
  }

  const matchedUniversities = allUniversities
    .map((u) => {
      const tracks = Array.isArray(u.tracks) ? u.tracks : parseJsonSafe(u.tracks_json);
      const text = `${u.name} ${u.short_name} ${u.category} ${u.exam_platform} ${u.header_subtitle} ${tracks.join(' ')}`;
      if (!matchesTokens(text)) return null;
      let score = 1;
      if (u.short_name.toLowerCase() === qLower || u.name.toLowerCase().startsWith(qLower)) score += 10;
      else if (u.name.toLowerCase().includes(qLower)) score += 5;
      return { ...u, tracks, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));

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
      return { ...c, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.code.localeCompare(b.code));

  const matchedUnits = allUnits
    .map((unit) => {
      const focusTags = Array.isArray(unit.focus_tags) ? unit.focus_tags : parseJsonSafe(unit.focus_tags_json);
      const text = `Unit ${unit.unit_number} ${unit.title} ${unit.exam_type} ${unit.topic_domain} ${focusTags.join(' ')} ${unit.course_code} ${unit.course_title} ${unit.program_track} ${unit.university_name} ${unit.university_short_name}`;
      if (!matchesTokens(text)) return null;
      let score = 1;
      if (unit.title.toLowerCase().includes(qLower)) score += 12;
      if (focusTags.some((tag) => tag.toLowerCase().includes(qLower))) score += 9;
      if (unit.topic_domain.toLowerCase().includes(qLower)) score += 7;
      if (unit.course_code.toLowerCase().replace(/[^a-z0-9]/g, '').includes(qCompact) && qCompact.length >= 3) score += 5;
      return { ...unit, focus_tags: focusTags, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.unit_number - b.unit_number);

  return {
    query: q,
    counts: {
      universities: matchedUniversities.length,
      courses: matchedCourses.length,
      units: matchedUnits.length,
      total: matchedUniversities.length + matchedCourses.length + matchedUnits.length
    },
    universities: matchedUniversities.slice(0, maxPerGroup),
    courses: matchedCourses.slice(0, maxPerGroup),
    units: matchedUnits.slice(0, maxPerGroup)
  };
}
