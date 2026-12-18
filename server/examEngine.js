import { getGuideProfile } from './clinicalBank.js';
import { COURSE_CATALOG } from '../shared/curriculumData.js';
import { buildExamCriteriaSpecification } from '../shared/examBlueprints.js';
import { QUESTION_BANK } from './questionSeeds.js';
import { QUESTION_BANK_EXTRA } from './questionSeedsExtra.js';
import { QUESTION_BANK_CLINICAL } from './questionSeedsClinical.js';
import { QUESTION_BANK_BOOST } from './questionSeedsDomainBoost.js';
import { BANK_FOUNDATIONS_1 } from './banks/bankFoundations1.js';
import { BANK_FOUNDATIONS_2 } from './banks/bankFoundations2.js';
import { BANK_MEDSURG_1 } from './banks/bankMedSurg1.js';
import { BANK_MEDSURG_2 } from './banks/bankMedSurg2.js';
import { BANK_PHARM_1 } from './banks/bankPharm1.js';
import { BANK_PHARM_2 } from './banks/bankPharm2.js';
import { BANK_OB_1 } from './banks/bankOb1.js';
import { BANK_OB_2 } from './banks/bankOb2.js';
import { BANK_PEDS_1 } from './banks/bankPeds1.js';
import { BANK_PEDS_2 } from './banks/bankPeds2.js';
import { BANK_MENTAL_GERO_1 } from './banks/bankMentalGero1.js';
import { BANK_MENTAL_GERO_2 } from './banks/bankMentalGero2.js';
import { BANK_CRITICAL_1 } from './banks/bankCritical1.js';
import { BANK_CRITICAL_2 } from './banks/bankCritical2.js';
import { VISUAL_EXAM_QUESTIONS } from './visualExamSeeds.js';
import { renderClinicalExhibitSvg } from '../shared/clinicalExhibits.js';

function ensureCueHighlight(question) {
  const hasStemMark = question.stem && question.stem.includes('<mark>');
  const hasCueMark = question.cues && question.cues.includes('<mark>');
  if (hasStemMark && hasCueMark) return question;

  const fixedCues = hasCueMark
    ? question.cues
    : `<mark>${question.cues || question.ncjmm || 'Priority Clinical Cue'}</mark>`;

  let fixedStem = question.stem || '';
  if (!hasStemMark && fixedStem) {
    // Highlight key vital/lab phrase or lead assessment phrase automatically if legacy item lacked <mark>
    const replaced = fixedStem.replace(
      /(\b\d+(?:\.\d+)?(?:\s?(?:mg\/dL|mEq\/L|mmHg|\/min|bpm|%|hr|hours|weeks|months|kg|lb|mL\/hr|mcg\/kg\/min|U\/L|°F|°C))[^,.?;]*)/i,
      '<mark>$1</mark>'
    );
    if (replaced !== fixedStem) {
      fixedStem = replaced;
    } else {
      const words = fixedStem.split(' ');
      if (words.length > 6) {
        const start = Math.min(4, Math.floor(words.length / 4));
        const end = Math.min(words.length, start + 5);
        fixedStem = [
          ...words.slice(0, start),
          `<mark>${words.slice(start, end).join(' ')}</mark>`,
          ...words.slice(end)
        ].join(' ');
      } else {
        fixedStem = `<mark>${fixedStem}</mark>`;
      }
    }
  }

  return {
    ...question,
    stem: fixedStem,
    cues: fixedCues
  };
}

const ALL_QUESTIONS = [
  ...QUESTION_BANK,
  ...QUESTION_BANK_EXTRA,
  ...QUESTION_BANK_CLINICAL,
  ...QUESTION_BANK_BOOST,
  ...BANK_FOUNDATIONS_1,
  ...BANK_FOUNDATIONS_2,
  ...BANK_MEDSURG_1,
  ...BANK_MEDSURG_2,
  ...BANK_PHARM_1,
  ...BANK_PHARM_2,
  ...BANK_OB_1,
  ...BANK_OB_2,
  ...BANK_PEDS_1,
  ...BANK_PEDS_2,
  ...BANK_MENTAL_GERO_1,
  ...BANK_MENTAL_GERO_2,
  ...BANK_CRITICAL_1,
  ...BANK_CRITICAL_2,
  ...VISUAL_EXAM_QUESTIONS
].map(ensureCueHighlight);

const SUBJECT_POOLS = {
  foundations: [
    'nursing-process', 'asepsis-infection', 'vital-signs-assessment', 'mobility-skin',
    'safety-restraints', 'med-admin-calc', 'oxygenation-airway', 'elimination',
    'fluid-electrolytes', 'foundations-final'
  ],
  medsurg: [
    'perioperative', 'fluid-electrolytes', 'respiratory', 'cardiovascular',
    'hematology-immune', 'endocrine', 'gi-hepatic', 'renal', 'neuro-msk', 'medsurg-final'
  ],
  pharm: [
    'pharm-basics', 'pharm-ans', 'pharm-cv', 'pharm-resp-gi',
    'pharm-endocrine', 'pharm-antiinfective', 'pharm-cns', 'pharm-high-alert', 'med-admin-calc'
  ],
  obpeds: [
    'ob-antepartum', 'ob-bleeding-pih', 'ob-intrapartum', 'ob-emergencies',
    'ob-postpartum', 'newborn', 'peds-growth', 'peds-resp-cardiac',
    'peds-gi-renal-neuro', 'ob-peds-final'
  ],
  mentalgero: [
    'mh-communication', 'mh-mood', 'mh-psychosis', 'mh-anxiety-personality',
    'mh-substance', 'mh-psychopharm', 'geriatrics-cognition', 'geriatrics-polypharm', 'pharm-cns'
  ],
  critical: [
    'crit-cardiac', 'crit-hf-shock', 'crit-resp-vent', 'crit-endocrine',
    'crit-renal', 'crit-neuro', 'crit-sepsis-burns', 'leadership-predictor'
  ]
};

function getSameSubjectDomains(topicDomain) {
  const matched = new Set();
  for (const domains of Object.values(SUBJECT_POOLS)) {
    if (domains.includes(topicDomain)) {
      for (const d of domains) matched.add(d);
    }
  }
  return Array.from(matched);
}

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
  const examSpecification = buildExamCriteriaSpecification({ university, course, unit });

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
    examSpecification,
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

function scoreQuestionRelevance(question, topicDomain, relatedDomains, sameSubjectDomains) {
  if (question.domains.includes(topicDomain)) return 4;
  if (question.domains.some((d) => relatedDomains.includes(d) && sameSubjectDomains.includes(d))) return 3;
  if (question.domains.some((d) => sameSubjectDomains.includes(d))) return 2;
  if (question.domains.some((d) => relatedDomains.includes(d))) return 1;
  return 0;
}

function permuteQuestionOptions(question, rng) {
  const exhibitsList = Array.isArray(question.exhibits) && question.exhibits.length > 0
    ? question.exhibits
    : question.exhibit
      ? [question.exhibit]
      : null;

  if (question.type === 'hotspot') {
    return {
      id: question.id,
      type: 'hotspot',
      ncjmm: question.ncjmm,
      stem: question.stem,
      cues: question.cues,
      exhibit: question.exhibit || exhibitsList?.[0] || null,
      exhibits: exhibitsList,
      hotspotTarget: question.hotspotTarget || null,
      rationaleVisualCue: question.rationaleVisualCue || '',
      options: [],
      correctKeys: ['HOTSPOT'],
      correctAnswerSummary: question.hotspotTarget?.label || 'Click inside the highlighted clinical zone',
      pathoRationale: question.pathoRationale,
      distractorAudit: question.distractorAudit || {},
      masteryRule: question.masteryRule
    };
  }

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
    exhibit: question.exhibit || exhibitsList?.[0] || null,
    exhibits: exhibitsList,
    hotspotTarget: null,
    rationaleVisualCue: question.rationaleVisualCue || '',
    options: newOptions,
    correctKeys: newCorrectKeys,
    correctAnswerSummary: correctLabel,
    pathoRationale: question.pathoRationale,
    distractorAudit: newDistractorAudit,
    masteryRule: question.masteryRule
  };
}

export function generateExamSet({ university, course, unit, setLetter = 'A', candidateName = 'Registered Candidate', cohortLabel = 'Cohort 2026', assignedExhibits = [] }) {
  const normalizedSet = ['A', 'B', 'C', 'D', 'E', 'F', 'G'].includes(setLetter.toUpperCase())
    ? setLetter.toUpperCase()
    : 'A';

  const setProfile = SET_PROFILES[normalizedSet];
  const focusTags = safeParseArray(unit.focus_tags_json);
  const related = RELATED_DOMAINS[unit.topic_domain] || [];
  const sameSubject = getSameSubjectDomains(unit.topic_domain);
  const rawSpec = buildExamCriteriaSpecification({ university, course, unit, setLetter: normalizedSet });
  const examSpecification = {
    ...rawSpec,
    formCode: `${rawSpec.template?.formCodePrefix || university.short_name.toUpperCase().replace(/[^A-Z0-9]/g, '')}-${course.code.replace(/[^A-Z0-9]/g, '')}-U${unit.unit_number}-F${normalizedSet}`
  };

  // Check if multiple units inside the SAME course share this topic_domain
  const catalogCourse = COURSE_CATALOG.find(
    (cc) => cc.university_id === university.id && cc.code === course.code
  );
  const sameDomainSiblings = catalogCourse
    ? catalogCourse.units.filter((cu) => cu.topic_domain === unit.topic_domain)
    : [unit];
  const siblingIndex = Math.max(0, sameDomainSiblings.findIndex((cu) => Number(cu.unit_number) === Number(unit.unit_number)));
  const siblingCount = Math.max(1, sameDomainSiblings.length);

  // Deterministic unit-level seed so Sets A..G partition cleanly without ANY repeated questions inside the same unit
  const poolSeed = siblingCount > 1
    ? `${university.id}|${course.id}|DOMAIN-${unit.topic_domain}|SIBLING-POOL`
    : `${university.id}|${course.id}|${unit.id}|POOL-ORDER`;
  const unitRng = createRng(poolSeed);
  const scored = ALL_QUESTIONS.map((q) => ({
    q,
    rel: scoreQuestionRelevance(q, unit.topic_domain, related, sameSubject),
    tie: unitRng()
  })).filter((item) => item.rel >= 1);

  const rotateByOffset = (arr, offset) => {
    if (arr.length <= 1 || offset === 0) return arr;
    const shift = offset % arr.length;
    return [...arr.slice(shift), ...arr.slice(0, shift)];
  };

  // When a course shares a topic_domain across 2-4 sibling units, partition Sets A-B cleanly across siblingIndex
  // by interleaving tier4 + same-subject tier3 so siblings never serve identical Set A exams!
  const buildOrderedTypePool = (itemType, targetPerSetFn) => {
    const typeItems = scored.filter((x) =>
      itemType === 'single' ? (x.q.type === 'single' || x.q.type === 'hotspot') : x.q.type === itemType
    );
    const rawTier4 = typeItems.filter((x) => x.rel === 4).sort((a, b) => a.tie - b.tie);
    const visual4 = rawTier4.filter((x) => Boolean(x.q.exhibit || (Array.isArray(x.q.exhibits) && x.q.exhibits.length > 0)));
    const plain4 = rawTier4.filter((x) => !x.q.exhibit && !(Array.isArray(x.q.exhibits) && x.q.exhibits.length > 0));
    // Spread visual exhibit items across the top of Sets A -> G so every clinical set stays visually grounded
    const tier4 = [];
    let vi = 0;
    let pi = 0;
    while (vi < visual4.length || pi < plain4.length) {
      if (vi < visual4.length) tier4.push(visual4[vi++]);
      for (let k = 0; k < 2 && pi < plain4.length; k += 1) {
        tier4.push(plain4[pi++]);
      }
    }
    const tier3 = typeItems.filter((x) => x.rel === 3).sort((a, b) => a.tie - b.tie);
    const tier2 = typeItems.filter((x) => x.rel === 2).sort((a, b) => a.tie - b.tie);
    const tier1 = typeItems.filter((x) => x.rel === 1).sort((a, b) => a.tie - b.tie);

    if (siblingCount <= 1) {
      return [...tier4, ...tier3, ...tier2, ...tier1];
    }

    // Round-robin partition [tier4 + tier3 + tier2] across siblingCount, with current siblingIndex's slice FIRST!
    const combinedCore = [...tier4, ...tier3, ...tier2];
    const mySlice = [];
    const otherSlices = [];
    combinedCore.forEach((entry, idx) => {
      if (idx % siblingCount === siblingIndex) mySlice.push(entry);
      else otherSlices.push(entry);
    });
    return [...mySlice, ...rotateByOffset(otherSlices, siblingIndex * 5), ...tier1];
  };

  const orderedSata = buildOrderedTypePool('sata');
  const orderedSingle = buildOrderedTypePool('single');

  // Reserve non-overlapping slices sequentially across Sets A -> G (zero duplicate question IDs across the 7-set bundle)
  const usedIds = new Set();
  let chosenSata = [];
  let chosenSingle = [];
  const lettersOrder = ['A', 'B', 'C', 'D', 'E', 'F', 'G'];

  for (const letter of lettersOrder) {
    const targetSata = SET_PROFILES[letter].sataTarget;
    const targetSingle = 25 - targetSata;

    const pickFrom = (pool, count) => {
      const picked = [];
      for (const entry of pool) {
        if (picked.length >= count) break;
        if (!usedIds.has(entry.q.id)) {
          usedIds.add(entry.q.id);
          picked.push(entry);
        }
      }
      return picked;
    };

    const sPick = pickFrom(orderedSata, targetSata);
    const qPick = pickFrom(orderedSingle, targetSingle);

    if (letter === normalizedSet) {
      chosenSata = sPick;
      chosenSingle = qPick;
      break;
    }
  }

  const rng = createRng(`${university.id}|${course.id}|${unit.id}|SET-${normalizedSet}`);

  // Interleave SATA items cleanly at standardized sitting-exam positions (e.g., #4, #8, #12, #17, #21, #25)
  const sataPositions = chosenSata.length === 6
    ? new Set([4, 8, 12, 17, 21, 25])
    : new Set([4, 9, 14, 19, 24]);

  const items = [];
  let sIdx = 0;
  let qIdx = 0;

  for (let pos = 1; pos <= 25; pos++) {
    let picked;
    if (sataPositions.has(pos) && sIdx < chosenSata.length) {
      picked = chosenSata[sIdx++].q;
    } else if (qIdx < chosenSingle.length) {
      picked = chosenSingle[qIdx++].q;
    } else if (sIdx < chosenSata.length) {
      picked = chosenSata[sIdx++].q;
    }

    if (!picked) break;
    const formatted = permuteQuestionOptions(picked, rng);
    items.push({
      questionNumber: pos,
      setLetter: normalizedSet,
      ...formatted
    });
  }

  // Surface any Admin Quick-Assigned 5/5-verified Clinical Lab exhibits that aren't already in this set
  if (Array.isArray(assignedExhibits) && assignedExhibits.length > 0) {
    for (const ex of assignedExhibits) {
      if (ex.auditStatus !== 'verified' || ex.legalFlagged) continue;
      const alreadyPresent = items.some((it) =>
        (it.exhibits || (it.exhibit ? [it.exhibit] : [])).some((e) => e.preset === ex.preset || (ex.url && e.imageUrl === ex.url))
      );
      if (alreadyPresent) continue;
      const slot = items.find((it) => it.type === 'single' && !it.exhibit && (!it.exhibits || it.exhibits.length === 0));
      if (slot) {
        const mapped = ex.sourceType === 'local-image'
          ? {
              tabLabel: ex.title || 'Clinical Photo',
              id: ex.id || ex.key,
              type: 'local-image',
              imageUrl: ex.url,
              title: ex.title,
              altText: ex.altText || ex.title,
              caption: `Verified Clinical Exhibit • ${ex.sourceAttribution || ex.attribution || '© NursingExamGuides.com'}`
            }
          : {
              tabLabel: ex.type?.toUpperCase() || 'Exhibit',
              id: ex.key,
              type: ex.type,
              preset: ex.preset,
              title: ex.title,
              caption: ex.sourceAttribution || ex.attribution ? `Verified Clinical Exhibit • ${ex.sourceAttribution || ex.attribution}` : 'Calibrated Clinical Exhibit'
            };
        slot.exhibit = mapped;
        slot.exhibits = [mapped];
        if (!slot.rationaleVisualCue) {
          slot.rationaleVisualCue = ex.rationaleVisualCue || `Inspect key clinical landmarks in <mark>${ex.title}</mark> alongside patient cues before prioritizing interventions.`;
        }
      }
    }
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
    examSpecification,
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
  const spec = payload.examSpecification || {};
  const tpl = spec.template || {};
  const areas = spec.areasOfTesting || [];
  const placeholderFields = tpl.placeholderFields || [];

  const fontStack = u.font_style.includes('serif')
    ? "'Georgia', 'Times New Roman', serif"
    : "'Inter', 'Segoe UI', system-ui, sans-serif";

  const logoSrc = tpl.logoPath ? `https://nursingexamguides.com${tpl.logoPath}` : 'https://nursingexamguides.com/favicon.png';
  const rubricHeaderHtml = payload.rubric.columns.map((col) => `<th>${col}</th>`).join('');
  const rubricBodyHtml = payload.rubric.rows
    .map((row) => `<tr>${row.map((cell) => `<td>${cell}</td>`).join('')}</tr>`)
    .join('');

  const placeholdersHtml = placeholderFields.length > 0
    ? `<div class="cover-placeholders">
        <div class="cover-title">Official Proctored Examination Cover Sheet &amp; Verification Record (${tpl.deliveryEnvironment || u.exam_platform})</div>
        <div class="placeholder-grid">
          ${placeholderFields.map((label) => {
            let val = '[ ________________ ]';
            if (/name/i.test(label)) val = meta.candidateName;
            else if (/cohort|track/i.test(label)) val = `${meta.cohortLabel} (${c.program_track})`;
            else if (/course|form/i.test(label)) val = `${c.code} | ${spec.formCode || meta.documentCode}`;
            else if (/date|time/i.test(label)) val = `${meta.examDate} | ${tpl.timeAllocation || '45 Min'}`;
            else if (/pin|proctor/i.test(label)) val = '[ Proctor PIN Verified ]';
            return `<div><strong>${label}</strong><span>${val}</span></div>`;
          }).join('')}
        </div>
      </div>`
    : '';

  const instructionsHtml = Array.isArray(tpl.proctoredInstructions) && tpl.proctoredInstructions.length > 0
    ? `<div class="instructions-box">
        <div class="rubric-title" style="background:${u.primary_color}">Candidate Proctored Sitting Exam Instructions &amp; Policies (${tpl.deliveryEnvironment || u.exam_platform})</div>
        <ol class="inst-list">${tpl.proctoredInstructions.map((line) => `<li>${line}</li>`).join('')}</ol>
      </div>`
    : '';

  const criteriaHtml = areas.length > 0
    ? `<div class="rubric-box">
        <div class="rubric-title" style="background:${u.primary_color}">Examination Composition Blueprint — Areas of Testing (${spec.domainLabel || unit.title})</div>
        <p class="approach-note"><strong>Examination Making Approach:</strong> ${spec.approach || ''}</p>
        <table>
          <thead><tr><th>Testing Domain / Sub-Topic Area</th><th>Exam Weight</th><th>Item Count</th><th>Core Clinical Focus</th></tr></thead>
          <tbody>
            ${areas.map((a) => `<tr><td><strong>${a.area}</strong></td><td><strong>${a.weightPct}%</strong></td><td>${a.itemsPerSet} Items</td><td>${a.focus}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>`
    : '';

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

      const linkedExhibits = Array.isArray(item.exhibits) && item.exhibits.length > 0
        ? item.exhibits
        : item.exhibit
          ? [item.exhibit]
          : [];

      const exhibitHtml = linkedExhibits.map((ex, eIdx) => {
        const svgOrImg = ex.type === 'local-image' && ex.imageUrl
          ? `<img src="${ex.imageUrl}" alt="${ex.title || 'Clinical Exhibit'}" style="max-width:100%;height:auto;display:block;border-radius:6px;" />`
          : renderClinicalExhibitSvg(ex);
        const tabTag = linkedExhibits.length > 1 && ex.tabLabel
          ? `<div style="font-size:11px;font-weight:800;color:#0b2545;margin-bottom:5px;text-transform:uppercase;">Exhibit Tab ${eIdx + 1}: ${ex.tabLabel}</div>`
          : '';
        return `<div class="exhibit-frame">
          ${tabTag}
          ${svgOrImg}
          ${ex.caption ? `<div class="exhibit-caption">${ex.caption}</div>` : ''}
        </div>`;
      }).join('');

      const auditRows = item.type === 'hotspot'
        ? `<li><strong>Hot-Spot Clinical Landmark:</strong> ${item.distractorAudit?.HOTSPOT || item.correctAnswerSummary}</li>`
        : item.options.map((opt) => `
            <li><strong>Option ${opt.key}:</strong> ${item.distractorAudit[opt.key] || ''}</li>
          `).join('');

      const badgeLabel = item.type === 'sata'
        ? 'SATA — Select All That Apply'
        : item.type === 'hotspot'
          ? 'HOT-SPOT — Click Clinical Zone'
          : 'Single Best Answer';

      const visualCueHtml = item.rationaleVisualCue
        ? `<p><strong>Visual Exhibit Landmark Cue:</strong> ${item.rationaleVisualCue}</p>`
        : '';

      return `
        <article class="question-card">
          <div class="q-header">
            <span class="q-num">Question ${item.questionNumber} of ${payload.totalQuestions}</span>
            <span class="q-badges">
              <span class="badge ${item.type === 'sata' ? 'badge-sata' : 'badge-sba'}">${badgeLabel}</span>
              <span class="badge badge-ncjmm">${item.ncjmm}</span>
            </span>
          </div>
          <div class="q-cues"><strong>Clinical Cues:</strong> ${item.cues}</div>
          ${exhibitHtml}
          <p class="q-stem">${item.stem}</p>
          <div class="options-list">${optionsHtml}</div>
          <div class="audit-box">
            <div class="audit-title">Post-Examination Analysis &amp; Distractor Audit Box</div>
            <p><strong>1. Correct Answer:</strong> ${item.correctAnswerSummary}</p>
            <p><strong>2. Pathophysiology &amp; Priority Clinical Rationale (Why This Comes First):</strong> ${item.pathoRationale}</p>
            ${visualCueHtml}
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
  .exhibit-frame { margin: 10px 0 12px; padding: 8px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 6px; break-inside: avoid; }
  .exhibit-caption { margin-top: 6px; font-size: 11px; color: #475569; font-style: italic; }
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
  .school-logo-lockup { background: ${tpl.darkLogoBackdrop ? '#0B2545' : '#ffffff'}; border-radius: 6px; padding: 6px 10px; display: inline-flex; align-items: center; border: 1px solid rgba(255,255,255,0.25); }
  .school-logo-lockup img { height: 34px; width: auto; display: block; object-fit: contain; }
  .cover-placeholders { margin: 14px 0; border: 1px solid #94a3b8; border-radius: 6px; overflow: hidden; break-inside: avoid; }
  .cover-title { background: ${u.surface_color}; color: ${u.primary_color}; font-weight: 700; font-size: 11px; padding: 6px 14px; text-transform: uppercase; letter-spacing: 0.04em; border-bottom: 1px solid #cbd5e1; }
  .placeholder-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; padding: 10px 14px; background: #fff; font-size: 11px; }
  .placeholder-grid div { border-bottom: 1px dashed #cbd5e1; padding-bottom: 4px; }
  .placeholder-grid strong { display: block; font-size: 9.5px; text-transform: uppercase; color: ${u.secondary_color}; }
  .instructions-box { margin: 14px 0; border: 1px solid #cbd5e1; border-radius: 6px; overflow: hidden; background: #f8fafc; break-inside: avoid; }
  .inst-list { margin: 0; padding: 10px 18px 12px 30px; font-size: 11.5px; line-height: 1.45; }
  .inst-list li { margin-bottom: 4px; }
  .approach-note { margin: 0; padding: 8px 14px; background: #f8fafc; border-bottom: 1px solid #e2e8f0; font-size: 11.5px; color: #334155; }
</style>
</head>
<body>
  <div class="exam-shell">
    <header class="school-banner">
      <div class="school-top">
        <div style="display:flex;align-items:center;gap:14px;">
          <div class="school-logo-lockup">
            <img src="${logoSrc}" alt="${u.name}" />
          </div>
          <div>
            <div style="font-size:10px;text-transform:uppercase;letter-spacing:0.08em;opacity:0.85;margin-bottom:2px;">${tpl.officeTitle || u.header_subtitle}</div>
            <h1 class="school-name">${u.name}</h1>
            <p class="school-sub">${tpl.replicaTitle || u.exam_platform}</p>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <span class="doc-badge">${type === 'guide' ? 'Master Study Guide' : `Post-Exam Set ${payload.setLetter}`}</span>
        </div>
      </div>
    </header>
    <div class="candidate-strip">
      <div><strong>Course &amp; Track</strong>${c.code} (${c.program_track})</div>
      <div><strong>Unit / Exam Module</strong>${unit.title}</div>
      <div><strong>Candidate / Cohort</strong>${meta.candidateName} (${meta.cohortLabel})</div>
      <div><strong>Exam Form / Date</strong>${spec.formCode || meta.documentCode} | ${meta.examDate}</div>
    </div>
    ${placeholdersHtml}
    ${instructionsHtml}
    ${criteriaHtml}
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
