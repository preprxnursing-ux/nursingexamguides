import { getGuideProfile } from './clinicalBank.js';
import { QUESTION_BANK } from './questionSeeds.js';
import { QUESTION_BANK_EXTRA } from './questionSeedsExtra.js';
import { QUESTION_BANK_CLINICAL } from './questionSeedsClinical.js';
import { QUESTION_BANK_BOOST } from './questionSeedsDomainBoost.js';

const ALL_QUESTIONS = [
  ...QUESTION_BANK,
  ...QUESTION_BANK_EXTRA,
  ...QUESTION_BANK_CLINICAL,
  ...QUESTION_BANK_BOOST
];

const RELATED_DOMAINS = {
  'nursing-process': ['asepsis-infection', 'vital-signs-assessment', 'safety-restraints', 'leadership-predictor'],
  'asepsis-infection': ['nursing-process', 'pharm-antiinfective', 'safety-restraints', 'mobility-skin'],
  'vital-signs-assessment': ['nursing-process', 'oxygenation-airway', 'cardiovascular', 'neuro-msk'],
  'mobility-skin': ['safety-restraints', 'vital-signs-assessment', 'perioperative', 'geriatrics-polypharm'],
  'safety-restraints': ['nursing-process', 'leadership-predictor', 'geriatrics-cognition', 'mh-mood'],
  'med-admin-calc': ['pharm-basics', 'pharm-high-alert', 'pharm-endocrine', 'pharm-cv'],
  'oxygenation-airway': ['respiratory', 'crit-resp-vent', 'cardiovascular', 'nursing-process'],
  'elimination': ['renal', 'fluid-electrolytes', 'gi-hepatic', 'mobility-skin'],
  'fluid-electrolytes': ['renal', 'endocrine', 'crit-renal', 'respiratory'],
  'foundations-final': ['nursing-process', 'asepsis-infection', 'fluid-electrolytes', 'med-admin-calc', 'leadership-predictor'],
  'perioperative': ['respiratory', 'fluid-electrolytes', 'mobility-skin', 'hematology-immune'],
  'respiratory': ['oxygenation-airway', 'crit-resp-vent', 'pharm-resp-gi', 'cardiovascular'],
  'cardiovascular': ['crit-cardiac', 'pharm-cv', 'crit-hf-shock', 'respiratory'],
  'hematology-immune': ['asepsis-infection', 'crit-sepsis-burns', 'pharm-antiinfective', 'cardiovascular'],
  'endocrine': ['crit-endocrine', 'pharm-endocrine', 'fluid-electrolytes', 'gi-hepatic'],
  'gi-hepatic': ['endocrine', 'renal', 'pharm-resp-gi', 'fluid-electrolytes'],
  'renal': ['fluid-electrolytes', 'crit-renal', 'pharm-cv', 'cardiovascular'],
  'neuro-msk': ['crit-neuro', 'mobility-skin', 'cardiovascular', 'vital-signs-assessment'],
  'medsurg-final': ['cardiovascular', 'respiratory', 'endocrine', 'renal', 'fluid-electrolytes'],
  'pharm-basics': ['med-admin-calc', 'pharm-ans', 'pharm-cv', 'pharm-high-alert'],
  'pharm-ans': ['pharm-cv', 'pharm-cns', 'cardiovascular', 'pharm-high-alert'],
  'pharm-cv': ['cardiovascular', 'crit-cardiac', 'pharm-high-alert', 'renal'],
  'pharm-resp-gi': ['respiratory', 'gi-hepatic', 'pharm-endocrine', 'pharm-basics'],
  'pharm-endocrine': ['endocrine', 'crit-endocrine', 'med-admin-calc', 'pharm-high-alert'],
  'pharm-antiinfective': ['asepsis-infection', 'hematology-immune', 'crit-sepsis-burns', 'renal'],
  'pharm-cns': ['mh-psychopharm', 'mh-mood', 'mh-substance', 'pharm-high-alert'],
  'pharm-high-alert': ['pharm-cv', 'pharm-endocrine', 'crit-sepsis-burns', 'ob-bleeding-pih'],
  'ob-antepartum': ['ob-bleeding-pih', 'ob-intrapartum', 'ob-postpartum', 'newborn'],
  'ob-bleeding-pih': ['ob-antepartum', 'ob-emergencies', 'ob-postpartum', 'pharm-high-alert'],
  'ob-intrapartum': ['ob-emergencies', 'ob-bleeding-pih', 'ob-postpartum', 'newborn'],
  'ob-emergencies': ['ob-intrapartum', 'ob-bleeding-pih', 'ob-postpartum', 'newborn'],
  'ob-postpartum': ['newborn', 'ob-emergencies', 'ob-bleeding-pih', 'ob-intrapartum'],
  'newborn': ['ob-postpartum', 'peds-growth', 'ob-antepartum', 'peds-resp-cardiac'],
  'peds-growth': ['peds-resp-cardiac', 'peds-gi-renal-neuro', 'newborn', 'ob-peds-final'],
  'peds-resp-cardiac': ['peds-growth', 'peds-gi-renal-neuro', 'respiratory', 'cardiovascular'],
  'peds-gi-renal-neuro': ['peds-growth', 'peds-resp-cardiac', 'fluid-electrolytes', 'endocrine'],
  'ob-peds-final': ['ob-bleeding-pih', 'ob-intrapartum', 'ob-postpartum', 'newborn', 'peds-resp-cardiac', 'peds-gi-renal-neuro'],
  'mh-communication': ['mh-mood', 'mh-psychosis', 'mh-substance', 'leadership-predictor'],
  'mh-mood': ['mh-psychopharm', 'mh-communication', 'mh-substance', 'safety-restraints'],
  'mh-psychosis': ['mh-psychopharm', 'mh-communication', 'mh-mood', 'pharm-cns'],
  'mh-anxiety-personality': ['mh-communication', 'mh-mood', 'mh-psychopharm', 'mh-substance'],
  'mh-substance': ['mh-psychopharm', 'mh-mood', 'mh-communication', 'geriatrics-cognition'],
  'mh-psychopharm': ['pharm-cns', 'mh-mood', 'mh-psychosis', 'mh-substance'],
  'geriatrics-cognition': ['geriatrics-polypharm', 'mh-communication', 'safety-restraints', 'leadership-predictor'],
  'geriatrics-polypharm': ['geriatrics-cognition', 'pharm-cv', 'safety-restraints', 'leadership-predictor'],
  'crit-cardiac': ['cardiovascular', 'crit-hf-shock', 'pharm-cv', 'crit-sepsis-burns'],
  'crit-hf-shock': ['crit-cardiac', 'crit-sepsis-burns', 'cardiovascular', 'crit-resp-vent'],
  'crit-resp-vent': ['respiratory', 'crit-sepsis-burns', 'oxygenation-airway', 'crit-cardiac'],
  'crit-endocrine': ['endocrine', 'fluid-electrolytes', 'pharm-endocrine', 'crit-renal'],
  'crit-renal': ['renal', 'fluid-electrolytes', 'crit-sepsis-burns', 'crit-endocrine'],
  'crit-neuro': ['neuro-msk', 'crit-cardiac', 'crit-sepsis-burns', 'perioperative'],
  'crit-sepsis-burns': ['crit-hf-shock', 'crit-resp-vent', 'hematology-immune', 'pharm-high-alert'],
  'leadership-predictor': ['nursing-process', 'safety-restraints', 'crit-sepsis-burns', 'pharm-high-alert', 'ob-bleeding-pih']
};

const SET_PROFILES = {
  A: { label: 'Set A — Core Blueprint & Cue Recognition', sataTarget: 6, seedOffset: 0 },
  B: { label: 'Set B — Pharmacology Hold Limits & Antidotes', sataTarget: 5, seedOffset: 7 },
  C: { label: 'Set C — Priority Bedside Actions & ABCs', sataTarget: 6, seedOffset: 13 },
  D: { label: 'Set D — Abnormal Labs & Pathophysiology Audit', sataTarget: 5, seedOffset: 19 },
  E: { label: 'Set E — Distractor Traps & Scope Boundaries', sataTarget: 6, seedOffset: 23 },
  F: { label: 'Set F — Complex Multi-System Deterioration', sataTarget: 5, seedOffset: 29 },
  G: { label: 'Set G — Cumulative Proctored Readiness', sataTarget: 6, seedOffset: 37 }
};

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function createRng(seedStr) {
  let s = hashString(seedStr) || 123456789;
  return () => {
    s = (Math.imul(1664525, s) + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function buildRubricRows(university, course, unit) {
  const tags = safeParseArray(unit.focus_tags_json);
  const cols = safeParseArray(university.rubric_columns_json);
  const primaryFocus = tags[0] || unit.title;
  const secondaryFocus = tags[1] || 'Pharmacology Hold Limits';
  const tertiaryFocus = tags[2] || 'Priority ABCs & Safety';

  return {
    columns: cols,
    rows: [
      [`${course.code} — ${primaryFocus}`, `${unit.exam_type} Core Domain`, '25 Items (19–20 SBA, 5–6 SATA)', '≥ 78% Mastery'],
      [`Clinical Judgment: ${secondaryFocus}`, 'NCJMM Analyze Cues & Prioritize Hypotheses', 'Highlighted <mark> Lab/Vital Cues', '≥ 80% Mastery'],
      [`Safety & Scope: ${tertiaryFocus}`, `${course.program_track} Proctored Readiness Standard`, '4-Part Distractor Trap Audit', 'Zero Unsafe Actions']
    ]
  };
}

function safeParseArray(jsonStr) {
  try {
    const parsed = JSON.parse(jsonStr);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function generateStudyGuide({ university, course, unit, candidateName = 'Registered Candidate', cohortLabel = 'Cohort 2026' }) {
  const focusTags = safeParseArray(unit.focus_tags_json);
  const guide = getGuideProfile(unit.topic_domain, unit.title, focusTags);
  const rubric = buildRubricRows(university, course, unit);

  return {
    documentType: 'BLENDED_STUDY_GUIDE',
    title: `${course.code}: ${unit.title} — Blended Master Study Guide`,
    university: {
      ...university,
      tracks: safeParseArray(university.tracks_json),
      rubric_columns: safeParseArray(university.rubric_columns_json)
    },
    course,
    unit: {
      ...unit,
      focus_tags: focusTags
    },
    candidateMeta: {
      candidateName,
      cohortLabel,
      examDate: new Date().toISOString().slice(0, 10),
      documentCode: `${university.short_name.toUpperCase().replace(/[^A-Z0-9]/g, '')}-${course.code.replace(/[^A-Z0-9]/g, '')}-U${unit.unit_number}-SG`
    },
    rubric,
    sections: {
      unitFocusHeader: guide.unitFocusHeader,
      pathophysiology: guide.pathophysiology,
      holdLimits: guide.holdLimits,
      comparisonMatrix: {
        title: guide.comparisonTitle,
        headers: guide.comparisonHeaders,
        rows: guide.comparisonRows
      },
      priorityAlgorithm: guide.algorithm,
      clinicalCueCallouts: guide.cueCallouts
    }
  };
}

function scoreQuestionRelevance(question, topicDomain, relatedDomains) {
  if (question.domains.includes(topicDomain)) return 3;
  if (question.domains.some((d) => relatedDomains.includes(d))) return 2;
  return 1;
}

function permuteQuestionOptions(question, rng) {
  const letters = ['A', 'B', 'C', 'D', 'E', 'F'];
  const indexed = question.options.map((opt) => ({
    oldKey: opt.key,
    text: opt.text,
    isCorrect: question.correctKeys.includes(opt.key),
    auditText: question.distractorAudit[opt.key] || ''
  }));

  for (let i = indexed.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
  }

  const newOptions = [];
  const newCorrectKeys = [];
  const newDistractorAudit = {};

  indexed.forEach((item, idx) => {
    const newKey = letters[idx];
    newOptions.push({ key: newKey, text: item.text });
    if (item.isCorrect) newCorrectKeys.push(newKey);
    newDistractorAudit[newKey] = item.auditText;
  });

  const correctLabel = newCorrectKeys
    .map((k) => {
      const opt = newOptions.find((o) => o.key === k);
      return `${k}. ${opt ? opt.text : ''}`;
    })
    .join(' | ');

  return {
    id: question.id,
    type: question.type,
    ncjmm: question.ncjmm,
    stem: question.stem,
    cues: question.cues,
    options: newOptions,
    correctKeys: newCorrectKeys,
    correctAnswerSummary: correctLabel,
    pathoRationale: question.pathoRationale,
    distractorAudit: newDistractorAudit,
    masteryRule: question.masteryRule
  };
}

export function generateExamSet({ university, course, unit, setLetter = 'A', candidateName = 'Registered Candidate', cohortLabel = 'Cohort 2026' }) {
  const normalizedSet = ['A', 'B', 'C', 'D', 'E', 'F', 'G'].includes(setLetter.toUpperCase())
    ? setLetter.toUpperCase()
    : 'A';

  const setProfile = SET_PROFILES[normalizedSet];
  const focusTags = safeParseArray(unit.focus_tags_json);
  const related = RELATED_DOMAINS[unit.topic_domain] || [];
  const rng = createRng(`${university.id}|${course.id}|${unit.id}|SET-${normalizedSet}`);

  // Score and sort questions into SATA and Single pools so every set gets exact domain priority + deterministic rotation
  const scored = ALL_QUESTIONS.map((q) => ({
    q,
    rel: scoreQuestionRelevance(q, unit.topic_domain, related),
    tie: rng()
  }));

  const sataPool = scored
    .filter((item) => item.q.type === 'sata')
    .sort((a, b) => (b.rel - a.rel) || (a.tie - b.tie));

  const singlePool = scored
    .filter((item) => item.q.type === 'single')
    .sort((a, b) => (b.rel - a.rel) || (a.tie - b.tie));

  // Rotate within relevance tiers by Set offset so Sets A..G surface different leading items
  const rotatePool = (pool, offset) => {
    const tier3 = pool.filter((x) => x.rel === 3);
    const tier2 = pool.filter((x) => x.rel === 2);
    const tier1 = pool.filter((x) => x.rel === 1);
    const rot = (arr) => {
      if (arr.length <= 1) return arr;
      const shift = offset % arr.length;
      return [...arr.slice(shift), ...arr.slice(0, shift)];
    };
    return [...rot(tier3), ...rot(tier2), ...rot(tier1)];
  };

  const selectedSata = rotatePool(sataPool, setProfile.seedOffset).slice(0, setProfile.sataTarget);
  const neededSingle = 25 - selectedSata.length;
  const selectedSingle = rotatePool(singlePool, setProfile.seedOffset).slice(0, neededSingle);

  // Interleave SATA items cleanly at standardized sitting-exam positions (e.g., #4, #8, #12, #17, #21, #25)
  const sataPositions = selectedSata.length === 6
    ? new Set([4, 8, 12, 17, 21, 25])
    : new Set([4, 9, 14, 19, 24]);

  const items = [];
  let sIdx = 0;
  let qIdx = 0;

  for (let pos = 1; pos <= 25; pos++) {
    let picked;
    if (sataPositions.has(pos) && sIdx < selectedSata.length) {
      picked = selectedSata[sIdx++].q;
    } else if (qIdx < selectedSingle.length) {
      picked = selectedSingle[qIdx++].q;
    } else {
      picked = selectedSata[sIdx++].q;
    }

    const formatted = permuteQuestionOptions(picked, rng);
    items.push({
      questionNumber: pos,
      setLetter: normalizedSet,
      ...formatted
    });
  }

  const rubric = buildRubricRows(university, course, unit);

  return {
    documentType: 'POST_EXAM_REVIEW_SET',
    setLetter: normalizedSet,
    setLabel: setProfile.label,
    totalQuestions: items.length,
    sataCount: items.filter((i) => i.type === 'sata').length,
    title: `${course.code}: ${unit.title} — Post-Examination Analysis Set ${normalizedSet}`,
    university: {
      ...university,
      tracks: safeParseArray(university.tracks_json),
      rubric_columns: safeParseArray(university.rubric_columns_json)
    },
    course,
    unit: {
      ...unit,
      focus_tags: focusTags
    },
    candidateMeta: {
      candidateName,
      cohortLabel,
      examDate: new Date().toISOString().slice(0, 10),
      documentCode: `${university.short_name.toUpperCase().replace(/[^A-Z0-9]/g, '')}-${course.code.replace(/[^A-Z0-9]/g, '')}-U${unit.unit_number}-SET${normalizedSet}`
    },
    rubric,
    items
  };
}

// Generates a self-contained, print-ready HTML replica exam document with strict break-inside: avoid & zero disclaimers
export function renderStandaloneReplicaHtml({ type, payload }) {
  const u = payload.university;
  const c = payload.course;
  const unit = payload.unit;
  const meta = payload.candidateMeta;

  const fontStack = u.font_style.includes('serif')
    ? "'Georgia', 'Times New Roman', serif"
    : "'Inter', 'Segoe UI', system-ui, sans-serif";

  const rubricHeaderHtml = payload.rubric.columns.map((col) => `<th>${col}</th>`).join('');
  const rubricBodyHtml = payload.rubric.rows
    .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`)
    .join('');

  let bodyHtml = '';

  if (type === 'guide') {
    const s = payload.sections;
    bodyHtml = `
      <section class="card">
        <h2 class="section-title">I. Pathophysiology &amp; Bedside Clinical Mechanics</h2>
        <p class="focus-line">${s.unitFocusHeader}</p>
        <ul class="bullet-list">
          ${s.pathophysiology.map((p) => `<li>${p}</li>`).join('')}
        </ul>
      </section>

      <section class="card">
        <h2 class="section-title">II. Pharmacology &amp; Hold-Limit Safety Matrix</h2>
        <table>
          <thead><tr><th>Medication</th><th>Class</th><th>Hold Parameter / Contraindication</th><th>Rescue / Antidote</th><th>Bedside Cue</th></tr></thead>
          <tbody>
            ${s.holdLimits.map((h) => `<tr><td><strong>${h.drug}</strong></td><td>${h.className}</td><td>${h.holdLimit}</td><td>${h.rescue}</td><td>${h.cue}</td></tr>`).join('')}
          </tbody>
        </table>
      </section>

      <section class="card">
        <h2 class="section-title">III. ${s.comparisonMatrix.title}</h2>
        <table>
          <thead><tr>${s.comparisonMatrix.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
          <tbody>
            ${s.comparisonMatrix.rows.map((r) => `<tr>${r.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </section>

      <section class="card">
        <h2 class="section-title">IV. Bedside Priority Algorithm &amp; Clinical Cue Callouts</h2>
        <ol class="algo-list">
          ${s.priorityAlgorithm.map((step) => `<li>${step}</li>`).join('')}
        </ol>
        <div class="callout-stack">
          ${s.clinicalCueCallouts.map((cue) => `<div class="cue-callout">${cue}</div>`).join('')}
        </div>
      </section>
    `;
  } else {
    bodyHtml = payload.items.map((item) => {
      const optionsHtml = item.options.map((opt) => {
        const isCorrect = item.correctKeys.includes(opt.key);
        return `<div class="opt-row ${isCorrect ? 'opt-correct' : ''}">
          <span class="opt-key">${opt.key}.</span>
          <span class="opt-text">${opt.text}</span>
        </div>`;
      }).join('');

      const auditRows = item.options.map((opt) => `
        <li><strong>Option ${opt.key}:</strong> ${item.distractorAudit[opt.key] || ''}</li>
      `).join('');

      return `
        <article class="question-card">
          <div class="q-header">
            <span class="q-num">Question ${item.questionNumber} of ${payload.totalQuestions}</span>
            <span class="q-badges">
              <span class="badge ${item.type === 'sata' ? 'badge-sata' : 'badge-sba'}">${item.type === 'sata' ? 'SATA — Select All That Apply' : 'Single Best Answer'}</span>
              <span class="badge badge-ncjmm">${item.ncjmm}</span>
            </span>
          </div>
          <div class="q-cues"><strong>Clinical Cues:</strong> ${item.cues}</div>
          <p class="q-stem">${item.stem}</p>
          <div class="options-list">${optionsHtml}</div>
          <div class="audit-box">
            <div class="audit-title">Post-Examination Analysis &amp; Distractor Audit Box</div>
            <p><strong>1. Correct Answer:</strong> ${item.correctAnswerSummary}</p>
            <p><strong>2. Pathophysiology &amp; Priority Clinical Rationale (Why This Comes First):</strong> ${item.pathoRationale}</p>
            <div><strong>3. Option-by-Option Distractor Trap Analysis (Why Every Wrong Option Is Unsafe/Premature):</strong>
              <ul class="audit-list">${auditRows}</ul>
            </div>
            <p class="mastery-rule"><strong>4. Unit Mastery Rule:</strong> ${item.masteryRule}</p>
          </div>
        </article>
      `;
    }).join('');
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${payload.title}</title>
<link rel="canonical" href="https://nursingexamguides.com/" />
<style>
  @page { size: letter; margin: 0.55in; }
  * { box-sizing: border-box; -webkit-print-color-adjust: exact !important; print-color-adjust: exact !important; }
  body { margin: 0; font-family: ${fontStack}; color: #1a2433; background: #ffffff; font-size: 13px; line-height: 1.5; }
  mark { background: #fef08a; color: #111827; padding: 1px 4px; border-radius: 3px; font-weight: 600; }
  .exam-shell { max-width: 900px; margin: 0 auto; padding: 24px; }
  .school-banner { background: ${u.primary_color}; color: #ffffff; padding: 18px 22px; border-bottom: 5px solid ${u.accent_color}; border-radius: 6px 6px 0 0; }
  .school-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; }
  .school-name { margin: 0; font-size: 21px; letter-spacing: 0.02em; }
  .school-sub { margin: 4px 0 0; font-size: 12px; opacity: 0.9; }
  .doc-badge { background: ${u.accent_color}; color: #111827; font-weight: 700; font-size: 11px; padding: 5px 10px; border-radius: 4px; text-transform: uppercase; }
  .candidate-strip { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; background: ${u.surface_color}; border: 1px solid #cbd5e1; border-top: none; padding: 10px 16px; font-size: 12px; }
  .candidate-strip div strong { display: block; font-size: 10px; text-transform: uppercase; color: ${u.primary_color}; }
  .rubric-box { margin: 16px 0; border: 1px solid #cbd5e1; border-radius: 6px; overflow: hidden; break-inside: avoid; }
  .rubric-title { background: ${u.secondary_color}; color: #fff; padding: 8px 14px; font-weight: 700; font-size: 12px; text-transform: uppercase; letter-spacing: 0.04em; }
  table { width: 100%; border-collapse: collapse; font-size: 12px; }
  th, td { border: 1px solid #cbd5e1; padding: 7px 10px; text-align: left; vertical-align: top; }
  th { background: ${u.surface_color}; color: ${u.primary_color}; font-weight: 700; }
  .card, .question-card { border: 1px solid #cbd5e1; border-radius: 6px; padding: 16px 18px; margin-bottom: 18px; background: #fff; break-inside: avoid; page-break-inside: avoid; }
  .section-title { margin: 0 0 8px; color: ${u.primary_color}; font-size: 16px; border-bottom: 2px solid ${u.surface_color}; padding-bottom: 4px; }
  .q-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; }
  .q-num { font-weight: 700; color: ${u.primary_color}; font-size: 13px; }
  .badge { font-size: 10px; font-weight: 700; padding: 3px 8px; border-radius: 999px; margin-left: 6px; text-transform: uppercase; }
  .badge-sata { background: #fef3c7; color: #92400e; border: 1px solid #f59e0b; }
  .badge-sba { background: ${u.surface_color}; color: ${u.primary_color}; }
  .badge-ncjmm { background: #e2e8f0; color: #334155; }
  .q-cues { background: #f8fafc; border-left: 3px solid ${u.accent_color}; padding: 6px 10px; margin-bottom: 10px; font-size: 12px; }
  .q-stem { font-weight: 600; margin: 8px 0 12px; font-size: 13.5px; }
  .options-list { display: grid; gap: 6px; margin-bottom: 12px; }
  .opt-row { padding: 7px 10px; border: 1px solid #cbd5e1; border-radius: 4px; display: flex; gap: 8px; }
  .opt-correct { background: #ecfdf5; border-color: #10b981; font-weight: 600; }
  .opt-key { font-weight: 700; color: ${u.primary_color}; min-width: 20px; }
  .audit-box { background: ${u.surface_color}; border: 1px solid #94a3b8; border-left: 4px solid ${u.primary_color}; border-radius: 4px; padding: 12px 14px; font-size: 12px; }
  .audit-title { font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: ${u.primary_color}; margin-bottom: 6px; font-size: 11px; }
  .audit-list { margin: 4px 0 8px; padding-left: 18px; }
  .audit-list li { margin-bottom: 3px; }
  .mastery-rule { margin: 6px 0 0; padding-top: 6px; border-top: 1px dashed #94a3b8; color: ${u.primary_color}; }
  .cue-callout { background: #fefce8; border-left: 4px solid #eab308; padding: 8px 12px; margin-top: 8px; border-radius: 4px; }
  .footer-watermark { text-align: center; font-size: 11px; color: #64748b; margin-top: 24px; padding-top: 10px; border-top: 1px solid #e2e8f0; }
</style>
</head>
<body>
  <div class="exam-shell">
    <header class="school-banner">
      <div class="school-top">
        <div>
          <h1 class="school-name">${u.name}</h1>
          <p class="school-sub">${u.header_subtitle} | ${u.exam_platform}</p>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <img src="https://nursingexamguides.com/favicon.png" alt="NursingExamGuides.com" style="height:36px;width:auto;filter:drop-shadow(0 0 2px rgba(255,255,255,0.5));" />
          <span class="doc-badge">${type === 'guide' ? 'Master Study Guide' : `Post-Exam Set ${payload.setLetter}`}</span>
        </div>
      </div>
    </header>
    <div class="candidate-strip">
      <div><strong>Course &amp; Track</strong>${c.code} (${c.program_track})</div>
      <div><strong>Unit / Exam Module</strong>${unit.title}</div>
      <div><strong>Candidate / Cohort</strong>${meta.candidateName} (${meta.cohortLabel})</div>
      <div><strong>Exam ID / Date</strong>${meta.documentCode} | ${meta.examDate}</div>
    </div>
    <div class="rubric-box">
      <div class="rubric-title">${u.rubric_title}</div>
      <table>
        <thead><tr>${rubricHeaderHtml}</tr></thead>
        <tbody>${rubricBodyHtml}</tbody>
      </table>
    </div>
    ${bodyHtml}
    <footer class="footer-watermark">
      <img src="https://nursingexamguides.com/logo-transparent.png" alt="NursingExamGuides.com" style="height:32px;width:auto;display:block;margin:0 auto 6px;" />
      ${u.watermark_text} &bull; Official Institutional Replica Blueprint &bull; Support: support@nursingexamguides.com &bull; Doc ID: ${meta.documentCode}
    </footer>
  </div>
</body>
</html>`;
}
