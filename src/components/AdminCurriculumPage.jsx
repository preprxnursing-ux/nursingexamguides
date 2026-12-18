import React, { useEffect, useState } from 'react';
import {
  PlusCircle,
  Trash2,
  Building2,
  BookMarked,
  Layers,
  Lock,
  LogOut,
  Printer,
  ShieldCheck,
  Image,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Crosshair,
  Link2
} from 'lucide-react';
import { api } from '../api.js';
import ClinicalExhibit from './ClinicalExhibit.jsx';

const CRITERIA_LABELS = [
  ['relevance', '1. Relevance (Matches Unit Blueprint)'],
  ['significance', '2. Significance (Tests Priority Safety/Harm)'],
  ['accuracy', '3. Accuracy (Calibrated Grids / Units / Ranges)'],
  ['specificity', '4. Specificity (Unambiguous Single Interpretation)'],
  ['examInclusion', '5. Exam Inclusion Criteria (Visual Required to Solve)']
];

const DOMAIN_OPTIONS = [
  'nursing-process', 'asepsis-infection', 'vital-signs-assessment', 'mobility-skin',
  'safety-restraints', 'med-admin-calc', 'oxygenation-airway', 'elimination',
  'fluid-electrolytes', 'foundations-final', 'perioperative', 'respiratory',
  'cardiovascular', 'hematology-immune', 'endocrine', 'gi-hepatic', 'renal',
  'neuro-msk', 'medsurg-final', 'pharm-basics', 'pharm-ans', 'pharm-cv',
  'pharm-resp-gi', 'pharm-endocrine', 'pharm-antiinfective', 'pharm-cns',
  'pharm-high-alert', 'ob-antepartum', 'ob-bleeding-pih', 'ob-intrapartum',
  'ob-emergencies', 'ob-postpartum', 'newborn', 'peds-growth', 'peds-resp-cardiac',
  'peds-gi-renal-neuro', 'ob-peds-final', 'mh-communication', 'mh-mood',
  'mh-psychosis', 'mh-anxiety-personality', 'mh-substance', 'mh-psychopharm',
  'geriatrics-cognition', 'geriatrics-polypharm', 'crit-cardiac', 'crit-hf-shock',
  'crit-resp-vent', 'crit-endocrine', 'crit-renal', 'crit-neuro',
  'crit-sepsis-burns', 'leadership-predictor'
];

export default function AdminCurriculumPage({
  universities,
  onCurriculumChanged,
  isAdmin = false,
  onAdminLogin,
  onAdminLogout,
  onOpenAdminExportStudio
}) {
  const [passcode, setPasscode] = useState('');
  const [authError, setAuthError] = useState('');
  const [authSubmitting, setAuthSubmitting] = useState(false);

  const [adminView, setAdminView] = useState('curriculum'); // 'curriculum' | 'lab'
  const [labData, setLabData] = useState(null);
  const [labSyncing, setLabSyncing] = useState(false);
  const [previewExhibitKey, setPreviewExhibitKey] = useState('ecg:inferior-rv-stemi');
  const [labFeedback, setLabFeedback] = useState('');
  const [labSaving, setLabSaving] = useState(false);

  // Admin 5-Point Audit, Legal Attribution & Hot-Spot Drawer state
  const [auditLicense, setAuditLicense] = useState('original-svg');
  const [auditAttribution, setAuditAttribution] = useState('');
  const [auditCriteria, setAuditCriteria] = useState({
    relevance: true,
    significance: true,
    accuracy: true,
    specificity: true,
    examInclusion: true
  });
  const [auditStatus, setAuditStatus] = useState('verified');
  const [drawHotspotMode, setDrawHotspotMode] = useState(false);
  const [draftHotspot, setDraftHotspot] = useState(null);
  const [assignUnitIds, setAssignUnitIds] = useState([]);
  const [assignSets, setAssignSets] = useState(['A']);

  const [selectedUniId, setSelectedUniId] = useState(universities[0]?.id || 'galen');
  const [courses, setCourses] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState('');
  const [units, setUnits] = useState([]);
  const [statusMsg, setStatusMsg] = useState('');

  // New University Form
  const [uniForm, setUniForm] = useState({
    name: '',
    short_name: '',
    tracks: 'BSN, MSN/NP',
    primary_color: '#1E3A5F',
    secondary_color: '#2B5B84',
    accent_color: '#D4A373',
    surface_color: '#EEF4FA',
    exam_platform: ''
  });

  // New Course Form
  const [courseForm, setCourseForm] = useState({
    code: '',
    title: '',
    program_track: 'BSN',
    exam_format: 'Proctored Unit & Cumulative Sitting Exam'
  });

  // New Unit Form
  const [unitForm, setUnitForm] = useState({
    unit_number: 1,
    title: '',
    exam_type: 'Proctored Unit Exam',
    topic_domain: 'nursing-process',
    focus_tags: 'Priority ABCs, Hold Parameters',
    guide_price: 19.99,
    set_price: 14.99,
    bundle_price: 79.99
  });

  useEffect(() => {
    if (!selectedUniId && universities.length > 0) {
      setSelectedUniId(universities[0].id);
    }
  }, [universities]);

  const loadCourses = async (uid) => {
    if (!uid) return;
    const data = await api.getCourses(uid);
    setCourses(data);
    if (data.length > 0 && !data.some((c) => c.id === selectedCourseId)) {
      setSelectedCourseId(data[0].id);
    } else if (data.length === 0) {
      setSelectedCourseId('');
      setUnits([]);
    }
  };

  const loadUnits = async (cid) => {
    if (!cid) {
      setUnits([]);
      return;
    }
    const data = await api.getUnits(cid);
    setUnits(data);
    setUnitForm((prev) => ({ ...prev, unit_number: data.length + 1 }));
  };

  useEffect(() => {
    loadCourses(selectedUniId);
  }, [selectedUniId]);

  useEffect(() => {
    loadUnits(selectedCourseId);
  }, [selectedCourseId]);

  const loadClinicalLab = async () => {
    if (!isAdmin) return;
    try {
      const data = await api.getClinicalLabAssets();
      setLabData(data);
    } catch {
      // ignore if session expired
    }
  };

  useEffect(() => {
    if (isAdmin) {
      loadClinicalLab();
    } else {
      setLabData(null);
    }
  }, [isAdmin]);

  const combinedExhibits = [
    ...(labData?.manifest?.items || []).map((it) => ({
      ...it,
      type: 'local-image',
      imageUrl: it.url
    })),
    ...(labData?.svgCatalog || [])
  ];
  const selectedLabExhibit = combinedExhibits.find((x) => x.key === previewExhibitKey) || combinedExhibits[0] || null;

  useEffect(() => {
    if (!selectedLabExhibit) return;
    setAuditLicense(selectedLabExhibit.licenseType || 'original-svg');
    setAuditAttribution(selectedLabExhibit.sourceAttribution || selectedLabExhibit.attribution || '');
    setAuditCriteria(
      selectedLabExhibit.criteriaPassed || {
        relevance: true,
        significance: true,
        accuracy: true,
        specificity: true,
        examInclusion: true
      }
    );
    setAuditStatus(selectedLabExhibit.auditStatus || 'pending');
    setDraftHotspot(selectedLabExhibit.hotspot || null);
    setAssignUnitIds(selectedLabExhibit.assignedUnitIds || []);
    setAssignSets(selectedLabExhibit.assignedSets || ['A']);
  }, [previewExhibitKey, labData?.manifest?.syncedAt, labData?.summary?.verifiedCount, labData?.summary?.ccByFlaggedCount]);

  const handleSaveAudit = async (targetStatus = auditStatus) => {
    if (!selectedLabExhibit) return;
    setLabSaving(true);
    setLabFeedback('');
    try {
      const isOwned = String(auditLicense).toLowerCase().includes('proprietary') || auditLicense === 'original-svg';
      const updated = await api.saveClinicalLabAudit({
        exhibitKey: selectedLabExhibit.key,
        licenseType: auditLicense,
        sourceName: isOwned ? (selectedLabExhibit.sourceName || 'NursingExamGuides.com') : (selectedLabExhibit.sourceName || ''),
        sourceAttribution: auditAttribution || (auditLicense === 'Proprietary / Owned' ? '© NursingExamGuides.com' : ''),
        attribution: auditAttribution,
        criteriaPassed: auditCriteria,
        auditStatus: targetStatus,
        hotspot: draftHotspot
      });
      setLabData(updated);
      setLabFeedback(
        targetStatus === 'verified'
          ? `Verified & saved 5/5 Audit for "${selectedLabExhibit.title}".`
          : `Saved pending audit & legal settings for "${selectedLabExhibit.title}".`
      );
    } catch (err) {
      setLabFeedback(err.message || 'Audit save failed.');
    } finally {
      setLabSaving(false);
    }
  };

  const handleQuickAssignUnits = async () => {
    if (!selectedLabExhibit) return;
    setLabSaving(true);
    setLabFeedback('');
    try {
      const updated = await api.assignClinicalLabExhibit({
        exhibitKey: selectedLabExhibit.key,
        unitIds: assignUnitIds,
        setLetters: assignSets
      });
      setLabData(updated);
      setLabFeedback(
        `Quick-Assigned "${selectedLabExhibit.title}" to ${assignUnitIds.length} unit(s) across Sets ${assignSets.join(', ')}.`
      );
    } catch (err) {
      setLabFeedback(err.message || 'Quick-Assign blocked.');
    } finally {
      setLabSaving(false);
    }
  };

  const handleSyncLab = async () => {
    setLabSyncing(true);
    try {
      const data = await api.syncClinicalLabAssets();
      setLabData(data);
      setStatusMsg(`Synced clinical-lab/manifest.json (${data.manifest?.totalAssets || 0} local assets).`);
    } catch (err) {
      setStatusMsg(err.message || 'Use `npm run sync-lab` on CLI to refresh static manifest before deploying.');
    } finally {
      setLabSyncing(false);
    }
  };

  const handleAddUniversity = async (e) => {
    e.preventDefault();
    const created = await api.createUniversity({
      ...uniForm,
      tracks: uniForm.tracks.split(',').map((t) => t.trim()).filter(Boolean)
    });
    setStatusMsg(`Added University: ${created.name}`);
    setUniForm({ ...uniForm, name: '', short_name: '', exam_platform: '' });
    await onCurriculumChanged();
    setSelectedUniId(created.id);
  };

  const handleAddCourse = async (e) => {
    e.preventDefault();
    const created = await api.createCourse({ ...courseForm, university_id: selectedUniId });
    setStatusMsg(`Added Course: ${created.code} — ${created.title}`);
    setCourseForm({ ...courseForm, code: '', title: '' });
    await loadCourses(selectedUniId);
    setSelectedCourseId(created.id);
    await onCurriculumChanged();
  };

  const handleAddUnit = async (e) => {
    e.preventDefault();
    const created = await api.createUnit({ ...unitForm, course_id: selectedCourseId });
    setStatusMsg(`Added Unit: ${created.title}`);
    setUnitForm({ ...unitForm, title: '' });
    await loadUnits(selectedCourseId);
    await onCurriculumChanged();
  };

  const handleDeleteCourse = async (id) => {
    await api.deleteCourse(id);
    setStatusMsg('Course deleted.');
    await loadCourses(selectedUniId);
    await onCurriculumChanged();
  };

  const handleDeleteUnit = async (id) => {
    await api.deleteUnit(id);
    setStatusMsg('Course unit deleted.');
    await loadUnits(selectedCourseId);
    await onCurriculumChanged();
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthSubmitting(true);
    try {
      await onAdminLogin(passcode);
      setPasscode('');
    } catch (err) {
      setAuthError(err.message || 'Authentication failed');
    } finally {
      setAuthSubmitting(false);
    }
  };

  if (!isAdmin) {
    return (
      <div className="container page-section">
        <div className="selector-panel" style={{ maxWidth: 460, margin: '24px auto', padding: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, color: '#0B2545' }}>
            <Lock size={22} />
            <h2 style={{ margin: 0, fontSize: 20 }}>Admin Authentication</h2>
          </div>
          <p style={{ margin: '0 0 18px', fontSize: 13.5, color: '#64748b' }}>
            Sign in with your Administrator password (<code style={{ background: '#f1f5f9', padding: '1px 5px', borderRadius: 4 }}>ADMIN_PASSWORD</code>) to unlock Curriculum Management, the Clinical Image Lab, and Print/PDF Export tools.
          </p>
          <form onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label htmlFor="admin-passcode-input">Administrator Password</label>
              <input
                id="admin-passcode-input"
                type="password"
                className="input-field"
                required
                placeholder="Enter Admin password"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
              />
            </div>
            {authError && (
              <div style={{ color: '#b91c1c', fontSize: 13, fontWeight: 600, marginBottom: 12 }}>
                {authError}
              </div>
            )}
            <button className="btn-primary" style={{ width: '100%' }} disabled={authSubmitting}>
              {authSubmitting ? 'Verifying...' : 'Sign In as Admin'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="container page-section">
      <div className="replica-controls" style={{ background: '#ecfdf5', borderColor: '#10b981', marginBottom: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, color: '#065f46', fontWeight: 700, fontSize: 14 }}>
          <ShieldCheck size={18} />
          Authenticated as Admin &mdash; Curriculum, Clinical Image Lab &amp; PDF/Print Unlocked
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={adminView === 'curriculum' ? 'btn-primary' : 'btn-outline'}
            onClick={() => setAdminView('curriculum')}
          >
            <Building2 size={15} /> Curriculum Manager
          </button>
          <button
            type="button"
            className={adminView === 'lab' ? 'btn-primary' : 'btn-outline'}
            onClick={() => setAdminView('lab')}
          >
            <Image size={15} /> Clinical Image Lab ({labData?.summary?.totalExhibits || labData?.svgCatalog?.length || 30})
          </button>
          <button type="button" className="btn-primary" onClick={onOpenAdminExportStudio}>
            <Printer size={15} /> Print / Export Studio
          </button>
          <button type="button" className="btn-secondary" onClick={onAdminLogout}>
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </div>

      {adminView === 'lab' && (
        <div className="admin-lab-panel">
          <div className="section-heading">
            <div>
              <h2>Clinical Image Lab &amp; 5-Point Exam Criteria Audit</h2>
              <p>
                Admin-only workspace for auditing 5/5 Clinical Visual Criteria, verifying CC-BY attribution compliance, drawing Hot-Spot zones, and quick-assigning exhibits to units.
              </p>
            </div>
            <button type="button" className="btn-primary" onClick={handleSyncLab} disabled={labSyncing}>
              <RefreshCw size={15} className={labSyncing ? 'spin' : ''} /> {labSyncing ? 'Syncing...' : 'Sync Clinical Lab Manifest'}
            </button>
          </div>

          {/* 5-Point Coverage & Legal Audit Summary Bar */}
          <div className="admin-audit-summary-bar">
            <div className="audit-stat-pill">
              <span className="audit-stat-label">Total Lab Exhibits</span>
              <strong>
                {labData?.summary?.totalExhibits ?? combinedExhibits.length}
              </strong>
              <span className="audit-stat-sub">
                {labData?.summary?.localCount ?? 0} Local Images &bull; {labData?.summary?.svgCount ?? (labData?.svgCatalog?.length || 0)} Exact SVG
              </span>
            </div>

            <div className="audit-stat-pill is-verified">
              <span className="audit-stat-label">5/5 Criteria Audit</span>
              <strong>
                <CheckCircle2 size={16} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                {labData?.summary?.verifiedCount ?? 0} Verified
              </strong>
              <span className="audit-stat-sub">
                {labData?.summary?.pendingCount ?? 0} Pending Review
              </span>
            </div>

            <div className={`audit-stat-pill ${(labData?.summary?.ccByFlaggedCount || 0) > 0 ? 'is-flagged' : 'is-clean'}`}>
              <span className="audit-stat-label">Automatic Legal Attribution Check</span>
              <strong>
                {(labData?.summary?.ccByFlaggedCount || 0) > 0 ? (
                  <>
                    <AlertTriangle size={16} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                    {labData.summary.ccByFlaggedCount} CC-BY Flagged (Blocked)
                  </>
                ) : (
                  <>
                    <ShieldCheck size={16} style={{ verticalAlign: '-2px', marginRight: 4 }} />
                    0 Attribution Violations
                  </>
                )}
              </strong>
              <span className="audit-stat-sub">
                CC-BY items require attribution before unit assignment
              </span>
            </div>
          </div>

          {labFeedback && (
            <div
              className="save-tag"
              style={{ display: 'block', padding: '10px 14px', marginBottom: 16, fontSize: 13 }}
            >
              {labFeedback}
            </div>
          )}

          <div className="admin-lab-grid">
            <div className="selector-panel">
              <h3 style={{ margin: '0 0 10px', color: '#0b2545' }}>
                Exhibit Preview &amp; Interactive Hot-Spot Drawer ({combinedExhibits.length})
              </h3>
              <div className="form-group">
                <label htmlFor="admin-svg-select">Select Clinical Exhibit (Exact SVG or Local Lab Image)</label>
                <select
                  id="admin-svg-select"
                  className="input-field"
                  value={previewExhibitKey}
                  onChange={(e) => setPreviewExhibitKey(e.target.value)}
                >
                  {combinedExhibits.map((item) => (
                    <option key={item.key} value={item.key}>
                      [{item.sourceType === 'local-image' ? 'LOCAL' : item.type.toUpperCase()}] {item.title}
                      {item.legalFlagged ? ' ⚠ CC-BY MISSING ATTR' : item.auditStatus === 'verified' ? ' ✓ 5/5' : ' (Pending)'}
                    </option>
                  ))}
                </select>
              </div>

              <ClinicalExhibit
                exhibit={selectedLabExhibit}
                primaryColor="#0B2545"
                isAdmin={true}
                hotspotMode={drawHotspotMode}
                selectedPoint={draftHotspot}
                hotspotTarget={draftHotspot}
                showTargetZone={Boolean(draftHotspot)}
                onHotspotSelect={(pt) => {
                  setDraftHotspot({
                    xPct: pt.xPct,
                    yPct: pt.yPct,
                    rPct: draftHotspot?.rPct || 7.5,
                    label: draftHotspot?.label || `${selectedLabExhibit?.title || 'Target'} Landmark`
                  });
                }}
              />

              {/* Visual Hot-Spot Zone Controls */}
              <div className="admin-hotspot-bar">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className={drawHotspotMode ? 'btn-primary btn-xs' : 'btn-outline btn-xs'}
                    onClick={() => setDrawHotspotMode((d) => !d)}
                  >
                    <Crosshair size={13} /> {drawHotspotMode ? 'Drawing Mode ON (Click Exhibit Above)' : 'Draw / Set Hot-Spot Zone'}
                  </button>
                  {draftHotspot && (
                    <button
                      type="button"
                      className="btn-outline btn-xs"
                      onClick={() => setDraftHotspot(null)}
                    >
                      Clear Hot-Spot
                    </button>
                  )}
                </div>

                {draftHotspot && (
                  <div className="admin-hotspot-fields">
                    <div style={{ fontSize: 12, fontWeight: 700, color: '#0b2545' }}>
                      Zone Center: ({draftHotspot.xPct}%, {draftHotspot.yPct}%) &bull; Radius: {draftHotspot.rPct}%
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '130px 1fr', gap: 10, alignItems: 'center' }}>
                      <input
                        type="range"
                        min={4}
                        max={14}
                        step={0.5}
                        value={draftHotspot.rPct}
                        onChange={(e) => setDraftHotspot({ ...draftHotspot, rPct: Number(e.target.value) })}
                        aria-label="Hot-Spot Radius Percent"
                      />
                      <input
                        type="text"
                        className="input-field"
                        placeholder="Target landmark label..."
                        value={draftHotspot.label || ''}
                        onChange={(e) => setDraftHotspot({ ...draftHotspot, label: e.target.value })}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Selected Exhibit Curated Clinical Metadata */}
              {selectedLabExhibit && selectedLabExhibit.sourceType === 'local-image' && (
                <div style={{ marginTop: 10, padding: '10px 12px', background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: 8, fontSize: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                    <strong style={{ color: '#0b2545' }}>{selectedLabExhibit.subject || 'Clinical Exhibit'}</strong>
                    <span
                      style={{
                        padding: '2px 8px',
                        borderRadius: 999,
                        fontSize: 11,
                        fontWeight: 700,
                        background: selectedLabExhibit.auditStatus === 'verified' ? '#dcfce7' : '#fef3c7',
                        color: selectedLabExhibit.auditStatus === 'verified' ? '#166534' : '#92400e'
                      }}
                    >
                      {selectedLabExhibit.reviewLabel || (selectedLabExhibit.auditStatus === 'verified' ? 'Verified (5/5 Criteria)' : 'Pending 5/5 Admin Review')}
                    </span>
                  </div>
                  {selectedLabExhibit.clinicalFinding && (
                    <div style={{ color: '#334155', marginBottom: 3 }}>
                      <strong>Clinical Finding:</strong> {selectedLabExhibit.clinicalFinding}
                    </div>
                  )}
                  {selectedLabExhibit.rationaleVisualCue && (
                    <div style={{ color: '#334155', marginBottom: 3 }}>
                      <strong>Distractor Visual Cue:</strong>{' '}
                      <span dangerouslySetInnerHTML={{ __html: selectedLabExhibit.rationaleVisualCue }} />
                    </div>
                  )}
                  <div style={{ color: '#475569' }}>
                    <strong>Rights:</strong> {selectedLabExhibit.licenseType} &bull; {selectedLabExhibit.sourceName || 'NursingExamGuides.com'} ({selectedLabExhibit.sourceAttribution || selectedLabExhibit.attribution || '© NursingExamGuides.com'})
                  </div>
                </div>
              )}

              {/* 5-Point Audit & Legal Attribution Card */}
              <div className="admin-criteria-card">
                <h4 style={{ margin: '0 0 8px', color: '#0b2545' }}>5-Point Exam Setting Audit &amp; Legal Gate</h4>
                <div className="admin-criteria-checks">
                  {CRITERIA_LABELS.map(([cKey, cLabel]) => (
                    <label key={cKey} className="admin-check-row">
                      <input
                        type="checkbox"
                        checked={Boolean(auditCriteria[cKey])}
                        onChange={(e) => setAuditCriteria({ ...auditCriteria, [cKey]: e.target.checked })}
                      />
                      <span>{cLabel}</span>
                    </label>
                  ))}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: 10, marginTop: 10 }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label htmlFor="audit-license-select">License Type</label>
                    <select
                      id="audit-license-select"
                      className="input-field"
                      value={auditLicense}
                      onChange={(e) => {
                        const nextLic = e.target.value;
                        setAuditLicense(nextLic);
                        if (nextLic === 'Proprietary / Owned' && !auditAttribution.trim()) {
                          setAuditAttribution('© NursingExamGuides.com');
                        }
                      }}
                    >
                      <option value="Proprietary / Owned">Proprietary / Owned (NursingExamGuides.com)</option>
                      <option value="original-svg">Original Vector SVG (NursingExamGuides)</option>
                      <option value="public-domain">Public Domain (NIH / CDC / OpenStax)</option>
                      <option value="cc0">CC0 Waiver</option>
                      <option value="cc-by">CC-BY (Requires Attribution)</option>
                    </select>
                  </div>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label htmlFor="audit-attr-input">Source / Rights Attribution (Mandatory only for CC-BY)</label>
                    <input
                      id="audit-attr-input"
                      type="text"
                      className="input-field"
                      placeholder={auditLicense === 'cc-by' ? 'REQUIRED: Author, Source, License URL' : 'e.g., © NursingExamGuides.com'}
                      value={auditAttribution}
                      onChange={(e) => setAuditAttribution(e.target.value)}
                    />
                  </div>
                </div>

                {auditLicense === 'cc-by' && !auditAttribution.trim() && (
                  <div style={{ marginTop: 8, padding: '6px 10px', background: '#fef2f2', border: '1px solid #fca5a5', borderRadius: 6, color: '#991b1b', fontSize: 12, fontWeight: 700 }}>
                    Automatic Legal Check: CC-BY exhibits cannot be verified or assigned until attribution is entered.
                  </div>
                )}

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 12 }}>
                  <button
                    type="button"
                    className="btn-primary btn-xs"
                    disabled={labSaving}
                    onClick={() => handleSaveAudit('verified')}
                  >
                    <CheckCircle2 size={13} /> Save &amp; Mark Verified (5/5)
                  </button>
                  <button
                    type="button"
                    className="btn-outline btn-xs"
                    disabled={labSaving}
                    onClick={() => handleSaveAudit('pending')}
                  >
                    Save as Pending Review
                  </button>
                </div>
              </div>
            </div>

            {/* Right Column: Fast Quick-Assign to Units & Local Manifest Status */}
            <div style={{ display: 'grid', gap: 16 }}>
              <div className="selector-panel">
                <h3 style={{ margin: '0 0 8px', color: '#0b2545', display: 'flex', alignItems: 'center', gap: 7 }}>
                  <Link2 size={17} /> Quick-Assign to Units ({assignUnitIds.length} selected)
                </h3>
                <p style={{ margin: '0 0 10px', fontSize: 12.5, color: '#475569' }}>
                  Attach this 5/5-verified exhibit directly to multiple courses/units without re-uploading. Select a school &amp; course below:
                </p>

                <div style={{ display: 'grid', gap: 8, marginBottom: 10 }}>
                  <select className="input-field" value={selectedUniId} onChange={(e) => setSelectedUniId(e.target.value)} aria-label="Quick-Assign University">
                    {universities.map((u) => <option key={u.id} value={u.id}>{u.name}</option>)}
                  </select>
                  <select className="input-field" value={selectedCourseId} onChange={(e) => setSelectedCourseId(e.target.value)} aria-label="Quick-Assign Course">
                    {courses.map((c) => <option key={c.id} value={c.id}>[{c.program_track}] {c.code} — {c.title}</option>)}
                  </select>
                </div>

                <div style={{ maxHeight: 170, overflowY: 'auto', border: '1px solid #e2e8f0', borderRadius: 8, padding: 8, marginBottom: 10 }}>
                  {units.map((u) => (
                    <label key={u.id} className="admin-check-row" style={{ fontSize: 12 }}>
                      <input
                        type="checkbox"
                        checked={assignUnitIds.includes(u.id)}
                        onChange={(e) => {
                          setAssignUnitIds((prev) =>
                            e.target.checked ? [...prev, u.id] : prev.filter((id) => id !== u.id)
                          );
                        }}
                      />
                      <span>{u.title}</span>
                    </label>
                  ))}
                </div>

                <div style={{ marginBottom: 12 }}>
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: '#475569', marginBottom: 5 }}>Target Practice Sets:</div>
                  <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                    {['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((ltr) => {
                      const active = assignSets.includes(ltr);
                      return (
                        <button
                          key={ltr}
                          type="button"
                          className={`set-pill-btn ${active ? 'selected' : ''}`}
                          style={{ padding: '4px 9px', fontSize: 11.5 }}
                          onClick={() =>
                            setAssignSets((prev) =>
                              prev.includes(ltr) ? prev.filter((x) => x !== ltr) : [...prev, ltr]
                            )
                          }
                        >
                          Set {ltr}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  type="button"
                  className="btn-primary"
                  style={{ width: '100%' }}
                  disabled={labSaving}
                  onClick={handleQuickAssignUnits}
                >
                  Quick-Assign Verified Exhibit to {assignUnitIds.length} Unit(s)
                </button>
              </div>

              <div className="selector-panel">
                <h3 style={{ margin: '0 0 10px', color: '#0b2545' }}>
                  Local Clinical Lab Assets (manifest.json: {labData?.manifest?.totalAssets || 0})
                </h3>
                <div className="admin-lab-policy-box">
                  <strong>Mobile Speed &amp; Zoom Clarity Guidance:</strong>
                  <ul style={{ margin: '6px 0 0', paddingLeft: 18, fontSize: 12.5, color: '#334155' }}>
                    <li>Keep uploaded images inside <code>public/clinical-lab/</code> and run <code>npm run sync-lab</code> before deploy.</li>
                    <li>Use crisp <strong>SVG</strong> for grids/syringes or <strong>WebP (q=86–90, max width 1400px, &le;250 KB)</strong> so ECG boxes and syringe tick marks stay sharp at 200% zoom without slowing mobile page loads.</li>
                    <li>Cloudflare Worker Secret: set <strong><code>ADMIN_PASSWORD</code></strong> in Cloudflare Dashboard &rarr; <em>Settings &rarr; Variables and Secrets</em>.</li>
                  </ul>
                </div>

                {(labData?.manifest?.items || []).length === 0 ? (
                  <div style={{ marginTop: 12, padding: 12, background: '#f8fafc', border: '1px dashed #cbd5e1', borderRadius: 8, fontSize: 12.5, color: '#475569' }}>
                    No local raster images inside <code>public/clinical-lab/</code> yet. Drop <code>.webp</code>, <code>.png</code>, <code>.jpg</code>, or <code>.svg</code> files into <code>public/clinical-lab/</code> and run <code>npm run sync-lab</code>.
                  </div>
                ) : (
                  <div style={{ marginTop: 12, display: 'grid', gap: 8 }}>
                    {labData.manifest.items.map((asset) => (
                      <div
                        key={asset.id}
                        style={{
                          padding: 10,
                          border: previewExhibitKey === asset.key ? '2px solid #0B6BDB' : '1px solid #cbd5e1',
                          borderRadius: 8,
                          fontSize: 12,
                          cursor: 'pointer',
                          background: previewExhibitKey === asset.key ? '#eff6ff' : '#ffffff'
                        }}
                        onClick={() => setPreviewExhibitKey(asset.key)}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                          <span style={{ fontWeight: 700, color: '#0b2545' }}>{asset.title}</span>
                          <span
                            style={{
                              fontSize: 10.5,
                              fontWeight: 700,
                              padding: '1px 7px',
                              borderRadius: 999,
                              background: asset.auditStatus === 'verified' ? '#dcfce7' : '#fef3c7',
                              color: asset.auditStatus === 'verified' ? '#166534' : '#92400e'
                            }}
                          >
                            {asset.auditStatus === 'verified' ? '✓ 5/5 Verified' : 'Pending 5/5'}
                          </span>
                        </div>
                        <div style={{ color: '#475569', marginTop: 2 }}>
                          <code>{asset.file}</code> &bull; {asset.format} &bull; {asset.sizeKB} KB
                          {asset.dimensions ? ` • ${asset.dimensions.width}×${asset.dimensions.height}px` : ''} &bull;{' '}
                          <span style={{ color: asset.optimizeStatus === 'optimal' ? '#15803d' : '#b45309', fontWeight: 700 }}>
                            {asset.optimizeStatus}
                          </span>
                        </div>
                        <div style={{ color: '#64748b', marginTop: 2, fontSize: 11 }}>
                          {asset.licenseType} &bull; {asset.sourceAttribution || asset.attribution || '© NursingExamGuides.com'}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {adminView === 'curriculum' && (
        <>

      <div className="section-heading">
        <div>
          <h2>Admin Curriculum &amp; Replica Theme Manager</h2>
          <p>Pre-populated with all 12 U.S. Nursing Universities + National Exam Boards. Add schools, courses, or granular units anytime.</p>
        </div>
        {statusMsg && <span className="save-tag" style={{ padding: '6px 12px', fontSize: 12.5 }}>{statusMsg}</span>}
      </div>

      <div className="admin-grid">
        {/* Panel 1: Add University */}
        <form className="selector-panel" onSubmit={handleAddUniversity}>
          <h3 style={{ margin: '0 0 12px', color: '#0b2545', display: 'flex', alignItems: 'center', gap: 7 }}>
            <Building2 size={18} /> Add Nursing University / Exam Board
          </h3>
          <div className="form-group">
            <label>Institution Full Name</label>
            <input className="input-field" required placeholder="e.g., Walden University" value={uniForm.name} onChange={(e) => setUniForm({ ...uniForm, name: e.target.value })} />
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '0.92fr 1.08fr', gap: 10, alignItems: 'end' }}>
            <div className="form-group">
              <label>Short Code</label>
              <input className="input-field" required placeholder="e.g., Walden" value={uniForm.short_name} onChange={(e) => setUniForm({ ...uniForm, short_name: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Tracks</label>
              <input className="input-field" value={uniForm.tracks} onChange={(e) => setUniForm({ ...uniForm, tracks: e.target.value })} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8 }} className="form-group">
            <div><label>Primary</label><input type="color" value={uniForm.primary_color} onChange={(e) => setUniForm({ ...uniForm, primary_color: e.target.value })} /></div>
            <div><label>Secondary</label><input type="color" value={uniForm.secondary_color} onChange={(e) => setUniForm({ ...uniForm, secondary_color: e.target.value })} /></div>
            <div><label>Accent</label><input type="color" value={uniForm.accent_color} onChange={(e) => setUniForm({ ...uniForm, accent_color: e.target.value })} /></div>
            <div><label>Surface</label><input type="color" value={uniForm.surface_color} onChange={(e) => setUniForm({ ...uniForm, surface_color: e.target.value })} /></div>
          </div>
          <div className="form-group">
            <label>Proctored Exam Platform Title</label>
            <input className="input-field" placeholder="e.g., Walden BSN/NP Sitting Examination" value={uniForm.exam_platform} onChange={(e) => setUniForm({ ...uniForm, exam_platform: e.target.value })} />
          </div>
          <button className="btn-primary" style={{ width: '100%' }}>
            <PlusCircle size={15} /> Create University Template
          </button>
        </form>

        {/* Panel 2: Add Course to Selected University */}
        <form className="selector-panel" onSubmit={handleAddCourse}>
          <h3 style={{ margin: '0 0 12px', color: '#0b2545', display: 'flex', alignItems: 'center', gap: 7 }}>
            <BookMarked size={18} /> Add Course to Selected University
          </h3>
          <div className="form-group">
            <label>Target University</label>
            <select className="input-field" value={selectedUniId} onChange={(e) => setSelectedUniId(e.target.value)}>
              {universities.map((u) => (
                <option key={u.id} value={u.id}>{u.name} ({u.course_count} courses)</option>
              ))}
            </select>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div className="form-group">
              <label>Course Code</label>
              <input className="input-field" required placeholder="e.g., NUR 290" value={courseForm.code} onChange={(e) => setCourseForm({ ...courseForm, code: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Program Track</label>
              <select className="input-field" value={courseForm.program_track} onChange={(e) => setCourseForm({ ...courseForm, program_track: e.target.value })}>
                <option value="PN">PN</option>
                <option value="ADN">ADN</option>
                <option value="ASN">ASN</option>
                <option value="BSN">BSN</option>
                <option value="MSN/NP">MSN/NP</option>
                <option value="National">National</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label>Course Title</label>
            <input className="input-field" required placeholder="e.g., Advanced Pathophysiology" value={courseForm.title} onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })} />
          </div>
          <button className="btn-primary" style={{ width: '100%' }}>
            <PlusCircle size={15} /> Add Course
          </button>

          <div style={{ marginTop: 14, maxHeight: 180, overflowY: 'auto', borderTop: '1px solid #e2e8f0', paddingTop: 10 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: '#64748b', marginBottom: 6 }}>
              Existing Courses ({courses.length})
            </div>
            {courses.map((c) => (
              <div
                key={c.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '5px 8px',
                  borderRadius: 6,
                  background: selectedCourseId === c.id ? '#e6effa' : 'transparent',
                  fontSize: 12.5
                }}
              >
                <button
                  type="button"
                  style={{ border: 'none', background: 'none', textAlign: 'left', fontWeight: 600, padding: 0, flex: 1 }}
                  onClick={() => setSelectedCourseId(c.id)}
                >
                  [{c.program_track}] {c.code} — {c.title} ({c.unit_count}u)
                </button>
                <button type="button" style={{ border: 'none', background: 'none', color: '#b91c1c' }} onClick={() => handleDeleteCourse(c.id)}>
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        </form>

        {/* Panel 3: Add Granular Unit to Selected Course */}
        <form className="selector-panel" onSubmit={handleAddUnit}>
          <h3 style={{ margin: '0 0 12px', color: '#0b2545', display: 'flex', alignItems: 'center', gap: 7 }}>
            <Layers size={18} /> Add Unit / Exam Module
          </h3>
          <div className="form-group">
            <label>Target Course</label>
            <select className="input-field" value={selectedCourseId} onChange={(e) => setSelectedCourseId(e.target.value)}>
              {courses.map((c) => (
                <option key={c.id} value={c.id}>[{c.program_track}] {c.code} — {c.title}</option>
              ))}
            </select>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '90px 1fr', gap: 10 }}>
            <div className="form-group">
              <label>Unit #</label>
              <input type="number" className="input-field" min={1} max={20} value={unitForm.unit_number} onChange={(e) => setUnitForm({ ...unitForm, unit_number: e.target.value })} />
            </div>
            <div className="form-group">
              <label>Unit Title</label>
              <input className="input-field" required placeholder="e.g., Unit 9: Renal Crises" value={unitForm.title} onChange={(e) => setUnitForm({ ...unitForm, title: e.target.value })} />
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '0.92fr 1.08fr', gap: 10, alignItems: 'end' }}>
            <div className="form-group">
              <label>Topic Domain</label>
              <select className="input-field" value={unitForm.topic_domain} onChange={(e) => setUnitForm({ ...unitForm, topic_domain: e.target.value })}>
                {DOMAIN_OPTIONS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label>Exam Type</label>
              <input className="input-field" value={unitForm.exam_type} onChange={(e) => setUnitForm({ ...unitForm, exam_type: e.target.value })} />
            </div>
          </div>
          <div className="form-group">
            <label>Focus Tags (comma-separated)</label>
            <input className="input-field" value={unitForm.focus_tags} onChange={(e) => setUnitForm({ ...unitForm, focus_tags: e.target.value })} />
          </div>
          <button className="btn-primary" style={{ width: '100%' }} disabled={!selectedCourseId}>
            <PlusCircle size={15} /> Add Unit Module
          </button>

          <div style={{ marginTop: 14, maxHeight: 165, overflowY: 'auto', borderTop: '1px solid #e2e8f0', paddingTop: 10 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: '#64748b', marginBottom: 6 }}>
              Course Units ({units.length})
            </div>
            {units.map((u) => (
              <div
                key={u.id}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '4px 6px', fontSize: 12 }}
              >
                <span>{u.title} <em style={{ color: '#64748b' }}>({u.topic_domain})</em></span>
                <button type="button" style={{ border: 'none', background: 'none', color: '#b91c1c' }} onClick={() => handleDeleteUnit(u.id)}>
                  <Trash2 size={13} />
                </button>
              </div>
            ))}
          </div>
        </form>
      </div>
        </>
      )}
    </div>
  );
}
