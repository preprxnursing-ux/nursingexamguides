import React, { useEffect, useState } from 'react';
import { Printer, Download, BookOpen, CheckSquare, Clock, Award, RotateCcw, FileCheck2, Flag, ShieldCheck, ClipboardList, ChevronDown, ChevronUp } from 'lucide-react';
import { api } from '../api.js';
import StackedEagleLogo from './StackedEagleLogo.jsx';
import ClinicalExhibit, { isPointInsideHotspot } from './ClinicalExhibit.jsx';

function loadSavedScores() {
  try {
    return JSON.parse(localStorage.getItem('neg_exam_scores_v1') || '{}');
  } catch {
    return {};
  }
}

export default function ReplicaExamViewer({
  unitId,
  initialMode = 'set',
  initialSetLetter = 'A',
  isPurchased = false,
  isAdmin = false,
  adminToken = '',
  onAddBundleToCart
}) {
  const [docMode, setDocMode] = useState(initialMode); // 'guide' | 'set'
  const [setLetter, setSetLetter] = useState(initialSetLetter);
  const [examMode, setExamMode] = useState('audit'); // 'audit' | 'proctored'
  const [candidateName, setCandidateName] = useState('Jordan Taylor, SN');
  const [cohortLabel, setCohortLabel] = useState('Cohort 2026');
  const [studentId, setStudentId] = useState('SID-2026-0842');
  const [honorInitials, setHonorInitials] = useState('J.T.');
  const [showInstructions, setShowInstructions] = useState(true);
  const [payload, setPayload] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Interactive Proctored Sitting Simulator state
  const [answers, setAnswers] = useState({}); // { [questionNumber]: ['A', ...] }
  const [hotspotAnswers, setHotspotAnswers] = useState({}); // { [questionNumber]: { xPct, yPct } }
  const [flagged, setFlagged] = useState({}); // { [questionNumber]: true }
  const [itemFilter, setItemFilter] = useState('all'); // 'all' | 'sata' | 'missed'
  const [savedScores, setSavedScores] = useState(loadSavedScores);
  const [submitted, setSubmitted] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(45 * 60);

  useEffect(() => {
    setDocMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    setSetLetter(initialSetLetter);
  }, [initialSetLetter]);

  useEffect(() => {
    if (!unitId) return;
    let cancelled = false;
    setLoading(true);
    setError('');
    setAnswers({});
    setHotspotAnswers({});
    setFlagged({});
    setItemFilter('all');
    setSubmitted(false);
    setSecondsLeft(45 * 60);

    const loader = docMode === 'guide'
      ? api.generateStudyGuide(unitId, candidateName, cohortLabel)
      : api.generateExamSet(unitId, setLetter, candidateName, cohortLabel);

    loader
      .then((data) => {
        if (!cancelled) setPayload(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.message);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [unitId, docMode, setLetter]);

  // Countdown timer in Proctored Sitting Mode
  useEffect(() => {
    if (docMode !== 'set' || examMode !== 'proctored' || submitted) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [docMode, examMode, submitted]);

  const toggleAnswer = (qNum, optKey, type) => {
    if (examMode !== 'proctored' || submitted) return;
    setAnswers((prev) => {
      const current = prev[qNum] || [];
      if (type === 'single') {
        return { ...prev, [qNum]: [optKey] };
      }
      const next = current.includes(optKey)
        ? current.filter((k) => k !== optKey)
        : [...current, optKey].sort();
      return { ...prev, [qNum]: next };
    });
  };

  const handleHotspotSelect = (qNum, point) => {
    if (examMode === 'proctored' && submitted) return;
    setHotspotAnswers((prev) => ({ ...prev, [qNum]: point }));
  };

  const isItemAnswered = (item) => {
    if (item.type === 'hotspot') return Boolean(hotspotAnswers[item.questionNumber]);
    return (answers[item.questionNumber] || []).length > 0;
  };

  const isItemCorrect = (item) => {
    if (item.type === 'hotspot') {
      return isPointInsideHotspot(hotspotAnswers[item.questionNumber], item.hotspotTarget);
    }
    const userAns = [...(answers[item.questionNumber] || [])].sort().join(',');
    const truth = [...item.correctKeys].sort().join(',');
    return userAns === truth;
  };

  const computeScore = () => {
    if (!payload || !payload.items) return { correct: 0, total: 25, pct: 0 };
    let correct = 0;
    for (const item of payload.items) {
      if (isItemCorrect(item)) correct++;
    }
    return {
      correct,
      total: payload.items.length,
      pct: Math.round((correct / payload.items.length) * 100)
    };
  };

  const toggleFlag = (qNum) => {
    setFlagged((prev) => ({ ...prev, [qNum]: !prev[qNum] }));
  };

  const handleSubmitExam = () => {
    setSubmitted(true);
    const summary = computeScore();
    const key = `${unitId}::${setLetter}`;
    const nextScores = { ...savedScores, [key]: summary.pct };
    setSavedScores(nextScores);
    try {
      localStorage.setItem('neg_exam_scores_v1', JSON.stringify(nextScores));
    } catch {
      // ignore storage quota errors
    }
  };

  const jumpToQuestion = (qNum) => {
    const el = document.getElementById(`exam-q-${qNum}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60).toString().padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  if (!unitId) {
    return (
      <div className="container page-section">
        <div className="selector-panel" style={{ textAlign: 'center', padding: 48 }}>
          <FileCheck2 size={40} color="#0b2545" />
          <h2 style={{ margin: '12px 0 6px', color: '#0b2545' }}>School-Specific Replica Exam Engine</h2>
          <p style={{ color: '#64748b', maxWidth: 560, margin: '0 auto 18px' }}>
            Use the 3-Step Cascading Selector on the Storefront or Catalog page to select any University, Course Code, and Course Unit to launch its authentic proctored replica template.
          </p>
        </div>
      </div>
    );
  }

  const u = payload?.university;
  const c = payload?.course;
  const unit = payload?.unit;
  const isSerif = u?.font_style?.includes('serif');
  const scoreSummary = submitted ? computeScore() : null;
  const showAuditBoxes = examMode === 'audit' || submitted;

  const handleAdminPrint = () => {
    if (!isAdmin) return;
    window.print();
  };

  const exportUrl = isAdmin && adminToken
    ? `/api/export/html/${docMode === 'guide' ? 'guide' : 'set'}/${encodeURIComponent(unitId)}?setLetter=${encodeURIComponent(setLetter)}&candidateName=${encodeURIComponent(candidateName)}&cohortLabel=${encodeURIComponent(cohortLabel)}&adminToken=${encodeURIComponent(adminToken)}`
    : '';

  return (
    <div className="container page-section">
      {/* Interactive Toolbar (Hidden in PDF Print) */}
      <div className="replica-controls no-print">
        <div className="replica-toolbar-group">
          <button
            className={docMode === 'guide' ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setDocMode('guide')}
          >
            <BookOpen size={15} /> Blended Master Study Guide
          </button>
          <button
            className={docMode === 'set' ? 'btn-primary' : 'btn-secondary'}
            onClick={() => setDocMode('set')}
          >
            <CheckSquare size={15} /> Post-Exam Sets A–G
          </button>

          {docMode === 'set' && (
            <div style={{ display: 'inline-flex', flexWrap: 'wrap', gap: 5 }}>
              {['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((letter) => {
                const scoreBadge = savedScores[`${unitId}::${letter}`];
                return (
                  <button
                    key={letter}
                    className={`set-pill-btn ${setLetter === letter ? 'selected' : ''}`}
                    onClick={() => setSetLetter(letter)}
                  >
                    {letter}{scoreBadge !== undefined ? ` (${scoreBadge}%)` : ''}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="replica-toolbar-group">
          {docMode === 'set' && (
            <>
              <button
                className={examMode === 'audit' ? 'btn-primary' : 'btn-secondary'}
                onClick={() => { setExamMode('audit'); setSubmitted(false); }}
              >
                Post-Exam Audit View
              </button>
              <button
                className={examMode === 'proctored' ? 'btn-gold' : 'btn-secondary'}
                onClick={() => { setExamMode('proctored'); setSubmitted(false); setAnswers({}); setSecondsLeft(45 * 60); }}
              >
                <Clock size={14} /> Sitting Exam Simulator
              </button>
            </>
          )}

          {isAdmin && (
            <>
              <button className="btn-secondary" onClick={handleAdminPrint}>
                <Printer size={15} /> Export PDF / Print
              </button>
              <a className="btn-secondary" href={exportUrl}>
                <Download size={15} /> Download HTML
              </a>
            </>
          )}
        </div>
      </div>

      {/* Candidate Personalization Strip & Proctored Timer Bar */}
      <div className="replica-controls no-print" style={{ padding: '12px 20px' }}>
        <div className="replica-candidate-inputs">
          <label>
            Candidate Name:
            <input
              className="input-field"
              style={{ width: 'auto', minWidth: 170, padding: '6px 10px' }}
              value={candidateName}
              onChange={(e) => setCandidateName(e.target.value)}
            />
          </label>
          <label>
            Cohort / Term:
            <input
              className="input-field"
              style={{ width: 'auto', minWidth: 130, padding: '6px 10px' }}
              value={cohortLabel}
              onChange={(e) => setCohortLabel(e.target.value)}
            />
          </label>
          <label>
            Student ID:
            <input
              className="input-field"
              style={{ width: 'auto', minWidth: 120, padding: '6px 10px' }}
              placeholder="[Student ID]"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
            />
          </label>
          <label>
            Honor Sign-Off:
            <input
              className="input-field"
              style={{ width: 'auto', minWidth: 74, padding: '6px 10px' }}
              placeholder="[Initials]"
              value={honorInitials}
              onChange={(e) => setHonorInitials(e.target.value)}
            />
          </label>
          <span style={{ fontSize: 12.5, color: isPurchased ? '#15803d' : '#0b2545', fontWeight: 700 }}>
            {isPurchased ? 'Full Purchased Access Unlocked' : 'Interactive Storefront Preview (All 25 Items & Rationales Active)'}
          </span>
        </div>

        {docMode === 'set' && examMode === 'proctored' && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontWeight: 800, fontSize: 14, color: secondsLeft < 300 ? '#b91c1c' : '#0b2545' }}>
              <Clock size={14} style={{ verticalAlign: '-2px', marginRight: 4 }} />
              {formatTimer(secondsLeft)}
            </span>
            {!submitted ? (
              <button className="btn-primary" onClick={handleSubmitExam}>
                Submit Sitting Exam
              </button>
            ) : (
              <button className="btn-secondary" onClick={() => { setSubmitted(false); setAnswers({}); setFlagged({}); setItemFilter('all'); setSecondsLeft(45 * 60); }}>
                <RotateCcw size={14} /> Retake Set {setLetter}
              </button>
            )}
          </div>
        )}
      </div>

      {submitted && scoreSummary && (
        <div
          className="replica-controls no-print"
          style={{
            background: scoreSummary.pct >= 78 ? '#ecfdf5' : '#fef2f2',
            borderColor: scoreSummary.pct >= 78 ? '#10b981' : '#ef4444'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <Award size={22} color={scoreSummary.pct >= 78 ? '#047857' : '#b91c1c'} />
            <div>
              <strong style={{ fontSize: 15 }}>
                Sitting Exam Score: {scoreSummary.correct} / {scoreSummary.total} ({scoreSummary.pct}%)
              </strong>
              <div style={{ fontSize: 12.5, color: '#334155' }}>
                {scoreSummary.pct >= 78
                  ? 'Benchmark Met (≥ 78%) — Post-Examination Distractor Audit Boxes unlocked below for every question.'
                  : 'Below 78% Institutional Benchmark — Review all shaded Post-Examination Distractor Audit Boxes below.'}
              </div>
            </div>
          </div>
          {onAddBundleToCart && !isPurchased && (
            <button className="btn-gold" onClick={() => onAddBundleToCart(unitId)}>
              Unlock Complete Unit Mastery Bundle
            </button>
          )}
        </div>
      )}

      {loading && (
        <div className="replica-paper" style={{ padding: 48, textAlign: 'center', fontWeight: 600 }}>
          Rendering {docMode === 'guide' ? 'Blended Master Study Guide' : `Post-Examination Set ${setLetter}`} inside school replica template...
        </div>
      )}

      {error && (
        <div className="replica-paper" style={{ padding: 32, color: '#b91c1c', fontWeight: 700 }}>
          {error}
        </div>
      )}

      {/* ==================== AUTHENTIC SCHOOL REPLICA TEMPLATE ==================== */}
      {payload && !loading && (
        <div className={`replica-paper ${isSerif ? 'font-serif' : 'font-sans'}`}>
          {/* School-Specific Banner with Authentic Institutional Logo */}
          <div
            className="replica-banner"
            style={{
              background: u.primary_color,
              borderBottom: `5px solid ${u.accent_color}`
            }}
          >
            <div className="replica-banner-brand">
              {(() => {
                const tpl = payload.examSpecification?.template;
                if (!tpl?.logoPath) return null;
                return (
                  <div
                    className={`replica-school-logo-box ${tpl.darkLogoBackdrop ? 'is-dark-plate' : 'is-light-plate'}`}
                    style={tpl.darkLogoBackdrop ? { background: '#071b34' } : { background: '#ffffff' }}
                  >
                    <img src={tpl.logoPath} alt={`${u.name} official crest`} />
                  </div>
                );
              })()}
              <div>
                <div className="replica-office-eyebrow">
                  {payload.examSpecification?.template?.officeTitle || u.header_subtitle}
                </div>
                <h1 className="replica-school-title">{u.name}</h1>
                <p className="replica-school-sub">
                  {payload.examSpecification?.template?.replicaTitle || u.exam_platform}
                </p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
              <StackedEagleLogo surface="dark" size="compact" />
              <span className="replica-doc-pill" style={{ background: u.accent_color }}>
                {docMode === 'guide' ? 'Blended Master Study Guide' : `Post-Exam Set ${payload.setLetter} (${payload.totalQuestions} Qs • ${payload.sataCount} SATA)`}
              </span>
            </div>
          </div>

          {/* Candidate Metadata Strip */}
          <div className="candidate-strip" style={{ background: u.surface_color }}>
            <div>
              <label style={{ color: u.primary_color }}>Program Track &amp; Course</label>
              <strong>{c.code} ({c.program_track})</strong>
            </div>
            <div>
              <label style={{ color: u.primary_color }}>Exam Module / Unit</label>
              <strong>{unit.title}</strong>
            </div>
            <div>
              <label style={{ color: u.primary_color }}>Candidate / Cohort</label>
              <strong>{candidateName} ({cohortLabel})</strong>
            </div>
            <div>
              <label style={{ color: u.primary_color }}>Exam Form / Date</label>
              <strong>{payload.examSpecification?.formCode || payload.candidateMeta.documentCode} &bull; {payload.candidateMeta.examDate}</strong>
            </div>
          </div>

          {/* Original Proctored Cover Sheet Placeholders & Verification Grid */}
          {payload.examSpecification && (
            <div className="cover-placeholder-strip">
              <div className="cover-placeholder-bar" style={{ color: u.primary_color }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <ShieldCheck size={14} /> Official Proctored Verification &amp; Sitting Cover Sheet Placeholders
                </span>
                <span>{payload.examSpecification.template?.deliveryEnvironment}</span>
              </div>
              <div className="cover-placeholder-grid">
                <div>
                  <label>Institutional Student ID</label>
                  <span>{studentId || '[ Enter Student / Banner ID ]'}</span>
                </div>
                <div>
                  <label>Proctor / Attempt Status</label>
                  <span>PIN Verified &bull; Attempt 1 of 1</span>
                </div>
                <div>
                  <label>Time &amp; Calculator Policy</label>
                  <span>{payload.examSpecification.template?.timeAllocation} &bull; Pop-Up Basic Calc</span>
                </div>
                <div>
                  <label>Passing Benchmark &amp; Honor Pledge</label>
                  <span>{payload.examSpecification.template?.passingBenchmark} &bull; Initials: [{honorInitials || '___'}]</span>
                </div>
              </div>
            </div>
          )}

          <div className="replica-body">
            {/* Proctored Sitting Examination Instructions Box */}
            {payload.examSpecification?.template?.proctoredInstructions && (
              <div className="proctored-instructions-panel">
                <button
                  type="button"
                  className="proctored-instructions-toggle"
                  style={{ background: u.surface_color, color: u.primary_color }}
                  onClick={() => setShowInstructions((prev) => !prev)}
                >
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 800 }}>
                    <ClipboardList size={15} />
                    Official Sitting Examination Rules &amp; Instructions ({u.short_name})
                  </span>
                  {showInstructions ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {showInstructions && (
                  <div className="proctored-instructions-body">
                    <div className="proctored-policy-pills">
                      <span><strong>Navigation:</strong> {payload.examSpecification.template.navigationRule}</span>
                      <span><strong>Scratch Sheet:</strong> {payload.examSpecification.template.scratchPolicy}</span>
                    </div>
                    <ol className="proctored-instructions-list">
                      {payload.examSpecification.template.proctoredInstructions.map((rule, idx) => (
                        <li key={idx}>{rule}</li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            )}

            {/* Examination Making Criteria & Areas of Testing Composition Blueprint */}
            {payload.examSpecification?.areasOfTesting && (
              <div className="rubric-panel">
                <div className="rubric-bar" style={{ background: u.primary_color }}>
                  Examination Making Criteria &amp; Composition — {payload.examSpecification.domainLabel}
                </div>
                <div className="criteria-approach-banner">
                  <strong>Examination Making Approach:</strong> {payload.examSpecification.approach}
                  {payload.examSpecification.cognitiveMix && (
                    <span style={{ display: 'block', marginTop: 4, color: u.secondary_color, fontWeight: 700 }}>
                      Cognitive Mix: {payload.examSpecification.cognitiveMix.singleBestAnswerCount} Single Best Answer + {payload.examSpecification.cognitiveMix.sataNgnCount} NGN SATA &bull; {payload.examSpecification.cognitiveMix.bloomTarget}
                    </span>
                  )}
                </div>
                <div className="table-scroll">
                  <table className="clinical-table">
                    <thead>
                      <tr style={{ background: u.surface_color, color: u.primary_color }}>
                        <th>Area of Testing / Clinical Sub-Topic</th>
                        <th>Blueprint Weight</th>
                        <th>Items (Per 25-Q Set)</th>
                        <th>Cognitive &amp; Clinical Testing Focus</th>
                      </tr>
                    </thead>
                    <tbody>
                      {payload.examSpecification.areasOfTesting.map((areaItem, idx) => (
                        <tr key={idx}>
                          <td><strong>{areaItem.area}</strong></td>
                          <td><strong>{areaItem.weightPct}%</strong></td>
                          <td>{areaItem.itemsPerSet} Items</td>
                          <td>{areaItem.focus}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* School-Specific Rubric / Competency Grid */}
            <div className="rubric-panel">
              <div className="rubric-bar" style={{ background: u.secondary_color }}>
                {u.rubric_title}
              </div>
              <div className="table-scroll">
                <table className="clinical-table">
                  <thead>
                    <tr style={{ background: u.surface_color, color: u.primary_color }}>
                      {payload.rubric.columns.map((col, idx) => (
                        <th key={idx}>{col}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {payload.rubric.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} dangerouslySetInnerHTML={{ __html: cell }} />
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* BLENDED STUDY GUIDE RENDERER */}
            {docMode === 'guide' && payload.sections && (
              <>
                <section className="replica-guide-card">
                  <h2 className="guide-section-title" style={{ color: u.primary_color }}>
                    I. Pathophysiology &amp; Bedside Clinical Mechanics
                  </h2>
                  <p style={{ fontWeight: 700, fontSize: 13.5, color: u.secondary_color, margin: '0 0 10px' }}>
                    {payload.sections.unitFocusHeader}
                  </p>
                  <ul style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 8 }}>
                    {payload.sections.pathophysiology.map((para, idx) => (
                      <li key={idx} dangerouslySetInnerHTML={{ __html: para }} />
                    ))}
                  </ul>
                </section>

                <section className="replica-guide-card">
                  <h2 className="guide-section-title" style={{ color: u.primary_color }}>
                    II. Pharmacology &amp; Hold-Limit Safety Matrix
                  </h2>
                  <div className="table-scroll">
                    <table className="clinical-table">
                      <thead>
                        <tr style={{ background: u.surface_color, color: u.primary_color }}>
                          <th>Medication</th>
                          <th>Class</th>
                          <th>Hold Parameter / Contraindication</th>
                          <th>Rescue / Antidote</th>
                          <th>Priority Bedside Cue</th>
                        </tr>
                      </thead>
                      <tbody>
                        {payload.sections.holdLimits.map((row, idx) => (
                          <tr key={idx}>
                            <td><strong dangerouslySetInnerHTML={{ __html: row.drug }} /></td>
                            <td dangerouslySetInnerHTML={{ __html: row.className }} />
                            <td dangerouslySetInnerHTML={{ __html: row.holdLimit }} />
                            <td dangerouslySetInnerHTML={{ __html: row.rescue }} />
                            <td dangerouslySetInnerHTML={{ __html: row.cue }} />
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                <section className="replica-guide-card">
                  <h2
                    className="guide-section-title"
                    style={{ color: u.primary_color }}
                    dangerouslySetInnerHTML={{ __html: `III. ${payload.sections.comparisonMatrix.title}` }}
                  />
                  <div className="table-scroll">
                    <table className="clinical-table">
                      <thead>
                        <tr style={{ background: u.surface_color, color: u.primary_color }}>
                          {payload.sections.comparisonMatrix.headers.map((h, i) => (
                            <th key={i} dangerouslySetInnerHTML={{ __html: h }} />
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {payload.sections.comparisonMatrix.rows.map((r, rIdx) => (
                          <tr key={rIdx}>
                            {r.map((cell, cIdx) => (
                              <td key={cIdx} dangerouslySetInnerHTML={{ __html: cell }} />
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                <section className="replica-guide-card">
                  <h2 className="guide-section-title" style={{ color: u.primary_color }}>
                    IV. Bedside Priority Algorithm &amp; Clinical Cue Callouts
                  </h2>
                  <ol style={{ margin: '0 0 12px', paddingLeft: 20, display: 'grid', gap: 6 }}>
                    {payload.sections.priorityAlgorithm.map((step, idx) => (
                      <li key={idx} dangerouslySetInnerHTML={{ __html: step }} />
                    ))}
                  </ol>
                  {payload.sections.clinicalCueCallouts.map((cue, idx) => (
                    <div key={idx} className="cue-callout-box" dangerouslySetInnerHTML={{ __html: cue }} />
                  ))}
                </section>
              </>
            )}

            {/* POST-EXAMINATION ANALYSIS REVIEW SET RENDERER (25 ITEMS, 5-6 SATA) */}
            {docMode === 'set' && payload.items && (
              <>
                <div
                  style={{
                    background: u.surface_color,
                    borderLeft: `4px solid ${u.primary_color}`,
                    padding: '10px 14px',
                    borderRadius: 6,
                    marginBottom: 16,
                    fontSize: 13,
                    fontWeight: 600,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 10
                  }}
                >
                  <span>
                    {payload.setLabel} &bull; {payload.totalQuestions} Items ({payload.sataCount} SATA) &bull; Yellow-highlighted clinical cues &amp; hold limits.
                  </span>
                  <div className="no-print" style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className={`set-pill-btn ${itemFilter === 'all' ? 'selected' : ''}`}
                      onClick={() => setItemFilter('all')}
                    >
                      All ({payload.items.length})
                    </button>
                    <button
                      type="button"
                      className={`set-pill-btn ${itemFilter === 'sata' ? 'selected' : ''}`}
                      onClick={() => setItemFilter('sata')}
                    >
                      SATA Only ({payload.sataCount})
                    </button>
                    {submitted && (
                      <button
                        type="button"
                        className={`set-pill-btn ${itemFilter === 'missed' ? 'selected' : ''}`}
                        onClick={() => setItemFilter('missed')}
                      >
                        Missed Only
                      </button>
                    )}
                  </div>
                </div>

                {/* Proctored Question Navigator Grid */}
                {examMode === 'proctored' && (
                  <div className="q-nav-panel no-print">
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#334155', marginBottom: 8 }}>
                      Sitting Exam Navigator &bull; Answered {payload.items.filter((it) => isItemAnswered(it)).length} / {payload.items.length}
                    </div>
                    <div className="q-nav-grid">
                      {payload.items.map((it) => {
                        const isAnswered = isItemAnswered(it);
                        const isFlagged = Boolean(flagged[it.questionNumber]);
                        const isCorrect = isItemCorrect(it);
                        let dotCls = 'q-nav-dot';
                        if (submitted) {
                          dotCls += isCorrect ? ' dot-correct' : ' dot-missed';
                        } else if (isFlagged) {
                          dotCls += ' dot-flagged';
                        } else if (isAnswered) {
                          dotCls += ' dot-answered';
                        }
                        return (
                          <button
                            type="button"
                            key={it.questionNumber}
                            className={dotCls}
                            onClick={() => jumpToQuestion(it.questionNumber)}
                            title={`Jump to Question ${it.questionNumber}`}
                          >
                            {it.questionNumber}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {payload.items
                  .filter((item) => {
                    if (itemFilter === 'sata') return item.type === 'sata';
                    if (itemFilter === 'missed' && submitted) {
                      return !isItemCorrect(item);
                    }
                    return true;
                  })
                  .map((item) => {
                  const selectedKeys = answers[item.questionNumber] || [];

                  return (
                    <article id={`exam-q-${item.questionNumber}`} key={`${payload.setLetter}-${item.questionNumber}`} className="replica-question-card">
                      <div className="q-meta-bar">
                        <strong style={{ color: u.primary_color, fontSize: 14 }}>
                          Question {item.questionNumber} of {payload.totalQuestions}
                        </strong>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                          {examMode === 'proctored' && !submitted && (
                            <button
                              type="button"
                              className={`set-pill-btn no-print ${flagged[item.questionNumber] ? 'selected' : ''}`}
                              style={{ padding: '3px 8px', fontSize: 11, display: 'inline-flex', alignItems: 'center', gap: 4 }}
                              onClick={() => toggleFlag(item.questionNumber)}
                            >
                              <Flag size={11} /> {flagged[item.questionNumber] ? 'Flagged' : 'Flag'}
                            </button>
                          )}
                          <span className={`q-type-badge ${item.type === 'sata' ? 'q-type-sata' : 'q-type-sba'}`}>
                            {item.type === 'sata'
                              ? 'SATA — Select All That Apply'
                              : item.type === 'hotspot'
                                ? 'HOT-SPOT — Click Clinical Zone'
                                : 'Single Best Answer'}
                          </span>
                          <span className="q-type-badge q-type-sba">{item.ncjmm}</span>
                        </div>
                      </div>

                      <div
                        className="q-cues-bar"
                        style={{ borderLeft: `3px solid ${u.accent_color}` }}
                      >
                        <strong>Patient Cues: </strong>
                        <span dangerouslySetInnerHTML={{ __html: item.cues }} />
                      </div>

                      {(item.exhibit || (Array.isArray(item.exhibits) && item.exhibits.length > 0)) && (
                        <ClinicalExhibit
                          exhibit={item.exhibit}
                          exhibits={item.exhibits}
                          primaryColor={u.primary_color}
                          isAdmin={isAdmin}
                          hotspotMode={item.type === 'hotspot'}
                          selectedPoint={hotspotAnswers[item.questionNumber] || null}
                          hotspotTarget={item.hotspotTarget}
                          showTargetZone={item.type === 'hotspot' && showAuditBoxes}
                          onHotspotSelect={(pt) => handleHotspotSelect(item.questionNumber, pt)}
                        />
                      )}

                      <div className="q-stem-text" dangerouslySetInnerHTML={{ __html: item.stem }} />

                      {item.type === 'hotspot' ? (
                        <div className="hotspot-prompt-bar">
                          <span>
                            {hotspotAnswers[item.questionNumber]
                              ? `Selected Coordinates: (${hotspotAnswers[item.questionNumber].xPct}%, ${hotspotAnswers[item.questionNumber].yPct}%)`
                              : 'Click directly on the anatomical diagram above to mark your target landmark.'}
                          </span>
                          {showAuditBoxes && hotspotAnswers[item.questionNumber] && (
                            <strong style={{ color: isItemCorrect(item) ? '#15803d' : '#b91c1c' }}>
                              {isItemCorrect(item) ? '✓ Accurate Landmark Identified' : '✕ Outside Target Zone — Compare Against Green Dashed Zone'}
                            </strong>
                          )}
                        </div>
                      ) : (
                        <div className="q-options-stack">
                          {item.options.map((opt) => {
                            const isSelected = selectedKeys.includes(opt.key);
                            const isCorrect = item.correctKeys.includes(opt.key);

                            let cls = 'q-option-item';
                            if (showAuditBoxes) {
                              if (isCorrect) cls += ' correct-revealed';
                              else if (isSelected && !isCorrect) cls += ' wrong-revealed';
                            } else if (isSelected) {
                              cls += ' selected';
                            }

                            return (
                              <button
                                type="button"
                                key={opt.key}
                                className={cls}
                                onClick={() => toggleAnswer(item.questionNumber, opt.key, item.type)}
                              >
                                <span style={{ fontWeight: 800, color: u.primary_color, minWidth: 22 }}>
                                  {item.type === 'sata' ? (isSelected || (showAuditBoxes && isCorrect) ? '☑' : '☐') : ''} {opt.key}.
                                </span>
                                <span dangerouslySetInnerHTML={{ __html: opt.text }} />
                              </button>
                            );
                          })}
                        </div>
                      )}

                      {/* Shaded 4-Part Post-Examination Analysis & Distractor Audit Box */}
                      {showAuditBoxes && (
                        <div
                          className="audit-box"
                          style={{
                            background: u.surface_color,
                            borderLeft: `4px solid ${u.primary_color}`
                          }}
                        >
                          <div className="audit-box-header" style={{ color: u.primary_color }}>
                            Post-Examination Analysis &amp; Distractor Audit Box
                          </div>

                          <p style={{ margin: '0 0 6px' }}>
                            <strong>1. Correct Answer: </strong>
                            <span dangerouslySetInnerHTML={{ __html: item.correctAnswerSummary }} />
                          </p>

                          <p style={{ margin: '0 0 6px' }}>
                            <strong>2. Pathophysiology &amp; Priority Clinical Rationale (Why This Comes First): </strong>
                            <span dangerouslySetInnerHTML={{ __html: item.pathoRationale }} />
                          </p>

                          {item.rationaleVisualCue && (
                            <div className="visual-cue-audit-box">
                              <strong>Visual Exhibit Landmark Cue: </strong>
                              <span dangerouslySetInnerHTML={{ __html: item.rationaleVisualCue }} />
                            </div>
                          )}

                          <div>
                            <strong>3. Option-by-Option Distractor Trap Analysis (Why Every Wrong Option Is Unsafe/Premature):</strong>
                            <ul className="audit-sublist">
                              {item.type === 'hotspot' ? (
                                <li>
                                  <strong>Landmark Boundary Audit:</strong>{' '}
                                  <span dangerouslySetInnerHTML={{ __html: item.distractorAudit?.HOTSPOT || item.correctAnswerSummary }} />
                                </li>
                              ) : (
                                item.options.map((opt) => (
                                  <li key={opt.key}>
                                    <strong>Option {opt.key}:</strong>{' '}
                                    <span dangerouslySetInnerHTML={{ __html: item.distractorAudit[opt.key] || '' }} />
                                  </li>
                                ))
                              )}
                            </ul>
                          </div>

                          <div className="mastery-rule-line" style={{ color: u.primary_color }}>
                            <strong>4. Unit Mastery Rule: </strong>
                            <span dangerouslySetInnerHTML={{ __html: item.masteryRule }} />
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </>
            )}
          </div>

          <footer className="replica-watermark">
            <img src="/logo-transparent.png" alt="NursingExamGuides.com" style={{ height: 34, width: 'auto', display: 'block', margin: '0 auto 6px' }} />
            {u.watermark_text} &bull; Official Institutional Sitting-Exam Replica Template &bull; Support: support@nursingexamguides.com &bull; Doc ID: {payload.candidateMeta.documentCode}
          </footer>
        </div>
      )}
    </div>
  );
}
