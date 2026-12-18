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
  RefreshCw
} from 'lucide-react';
import { api } from '../api.js';
import ClinicalExhibit from './ClinicalExhibit.jsx';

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
            <Image size={15} /> Clinical Image Lab ({labData?.svgCatalog?.length || 27})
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
              <h2>Clinical Image Lab &amp; Exact SVG Exhibit Registry</h2>
              <p>
                Admin-only manager for calibrated SVG clinical exhibits and <code style={{ background: '#e2e8f0', padding: '1px 6px', borderRadius: 4 }}>public/clinical-lab/manifest.json</code> local image assets.
              </p>
            </div>
            <button type="button" className="btn-primary" onClick={handleSyncLab} disabled={labSyncing}>
              <RefreshCw size={15} className={labSyncing ? 'spin' : ''} /> {labSyncing ? 'Syncing...' : 'Sync Clinical Lab Manifest'}
            </button>
          </div>

          <div className="admin-lab-grid">
            <div className="selector-panel">
              <h3 style={{ margin: '0 0 10px', color: '#0b2545' }}>
                Exact SVG Clinical Exhibits ({labData?.svgCatalog?.length || 0})
              </h3>
              <div className="form-group">
                <label htmlFor="admin-svg-select">Select Calibrated Exhibit to Audit &amp; Preview</label>
                <select
                  id="admin-svg-select"
                  className="input-field"
                  value={previewExhibitKey}
                  onChange={(e) => setPreviewExhibitKey(e.target.value)}
                >
                  {(labData?.svgCatalog || []).map((item) => (
                    <option key={item.key} value={item.key}>
                      [{item.type.toUpperCase()}] {item.title}
                    </option>
                  ))}
                </select>
              </div>
              <ClinicalExhibit
                exhibit={(labData?.svgCatalog || []).find((x) => x.key === previewExhibitKey) || labData?.svgCatalog?.[0]}
                primaryColor="#0B2545"
              />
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
                  <li>Production Cloudflare Secret required: <strong><code>ADMIN_PASSWORD</code></strong> (set in Cloudflare Dashboard &rarr; <em>Settings &rarr; Variables and Secrets</em>).</li>
                </ul>
              </div>

              {(labData?.manifest?.items || []).length === 0 ? (
                <div style={{ marginTop: 14, padding: 14, background: '#f8fafc', border: '1px dashed #cbd5e1', borderRadius: 8, fontSize: 13, color: '#475569' }}>
                  No local raster images inside <code>public/clinical-lab/</code> yet. Drop <code>.webp</code>, <code>.png</code>, <code>.jpg</code>, or <code>.svg</code> files into <code>public/clinical-lab/</code> and run <code>npm run sync-lab</code>.
                </div>
              ) : (
                <div style={{ marginTop: 14, display: 'grid', gap: 8 }}>
                  {labData.manifest.items.map((asset) => (
                    <div key={asset.id} style={{ padding: 10, border: '1px solid #cbd5e1', borderRadius: 8, fontSize: 12.5 }}>
                      <div style={{ fontWeight: 700, color: '#0b2545' }}>{asset.file}</div>
                      <div style={{ color: '#475569', marginTop: 2 }}>
                        {asset.format} &bull; {asset.sizeKB} KB
                        {asset.dimensions ? ` • ${asset.dimensions.width}×${asset.dimensions.height}px` : ''} &bull;{' '}
                        <span style={{ color: asset.optimizeStatus === 'optimal' ? '#15803d' : '#b45309', fontWeight: 700 }}>
                          {asset.optimizeStatus}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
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
