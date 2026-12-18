import React, { useEffect, useState } from 'react';
import { PlusCircle, Trash2, Building2, BookMarked, Layers, Lock, LogOut, Printer, ShieldCheck } from 'lucide-react';
import { api } from '../api.js';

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
        <div className="page-accent-banner" style={{ maxWidth: 480, margin: '0 auto 20px' }}>
          <div>
            <span className="page-accent-eyebrow">
              <Lock size={13} /> Restricted Studio Access
            </span>
            <h2>Administrator Portal</h2>
            <p>Authenticate to manage school templates and export print-ready PDFs.</p>
          </div>
        </div>
        <div className="selector-panel" style={{ maxWidth: 480, margin: '0 auto', padding: 32 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10, color: '#090D16' }}>
            <Lock size={22} color="#1D63ED" />
            <h2 style={{ margin: 0, fontSize: 20 }}>Admin Authentication</h2>
          </div>
          <p style={{ margin: '0 0 18px', fontSize: 13.5, color: '#64748b' }}>
            Sign in with your Administrator passcode to manage nursing schools, courses, units, and PDF/Print export tools.
          </p>
          <form onSubmit={handleLoginSubmit}>
            <div className="form-group">
              <label htmlFor="admin-passcode-input">Administrator Passcode</label>
              <input
                id="admin-passcode-input"
                type="password"
                className="input-field"
                required
                placeholder="Enter Admin passcode"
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
      <div className="page-accent-banner">
        <div>
          <span className="page-accent-eyebrow">
            <ShieldCheck size={13} /> Authenticated as Admin &mdash; Curriculum Manager &amp; PDF/Print Export Unlocked
          </span>
          <h1>Admin Curriculum &amp; Replica Theme Manager</h1>
          <p>Pre-populated with all 12 U.S. Nursing Universities + National Exam Boards. Add schools, courses, or granular units anytime.</p>
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="btn-gold" onClick={onOpenAdminExportStudio}>
            <Printer size={15} /> Open Admin Export / Print Studio
          </button>
          <button type="button" className="btn-secondary" onClick={onAdminLogout}>
            <LogOut size={15} /> Sign Out
          </button>
        </div>
      </div>

      {statusMsg && (
        <div style={{ marginBottom: 16 }}>
          <span className="save-tag" style={{ padding: '6px 12px', fontSize: 12.5 }}>{statusMsg}</span>
        </div>
      )}

      <div className="admin-grid">
        {/* Panel 1: Add University */}
        <form className="selector-panel" onSubmit={handleAddUniversity}>
          <h3 style={{ margin: '0 0 12px', color: '#090D16', display: 'flex', alignItems: 'center', gap: 7 }}>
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
          <h3 style={{ margin: '0 0 12px', color: '#090D16', display: 'flex', alignItems: 'center', gap: 7 }}>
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
                  background: selectedCourseId === c.id ? '#E2EEFF' : 'transparent',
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
          <h3 style={{ margin: '0 0 12px', color: '#090D16', display: 'flex', alignItems: 'center', gap: 7 }}>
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
    </div>
  );
}
