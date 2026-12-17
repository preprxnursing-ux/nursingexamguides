import React, { useEffect, useState } from 'react';
import { Lock, Unlock, BookOpen, Layers, PackageCheck, Eye, ShoppingCart, CheckCircle2 } from 'lucide-react';
import { api } from '../api.js';

export default function CascadingSelector({
  universities,
  selectedUniId,
  setSelectedUniId,
  selectedCourseId,
  setSelectedCourseId,
  selectedUnitId,
  setSelectedUnitId,
  onAddToCart,
  onLaunchReplica,
  title = '3-Step Sitting Exam Finder: University → Course → Course Unit'
}) {
  const [courses, setCourses] = useState([]);
  const [units, setUnits] = useState([]);
  const [shelf, setShelf] = useState(null);
  const [selectedSetLetter, setSelectedSetLetter] = useState('A');
  const [loadingCourses, setLoadingCourses] = useState(false);
  const [loadingUnits, setLoadingUnits] = useState(false);
  const [loadingShelf, setLoadingShelf] = useState(false);

  // Load courses whenever University (Dropdown 1) changes
  useEffect(() => {
    if (!selectedUniId) {
      setCourses([]);
      setUnits([]);
      setShelf(null);
      return;
    }
    let cancelled = false;
    setLoadingCourses(true);
    api.getCourses(selectedUniId)
      .then((data) => {
        if (cancelled) return;
        setCourses(data);
        if (!data.some((c) => c.id === selectedCourseId)) {
          setSelectedCourseId('');
          setSelectedUnitId('');
          setUnits([]);
          setShelf(null);
        }
      })
      .catch(console.error)
      .finally(() => !cancelled && setLoadingCourses(false));
    return () => { cancelled = true; };
  }, [selectedUniId]);

  // Load units whenever Course (Dropdown 2) changes
  useEffect(() => {
    if (!selectedCourseId) {
      setUnits([]);
      setShelf(null);
      return;
    }
    let cancelled = false;
    setLoadingUnits(true);
    api.getUnits(selectedCourseId)
      .then((data) => {
        if (cancelled) return;
        setUnits(data);
        if (!data.some((u) => u.id === selectedUnitId)) {
          setSelectedUnitId('');
          setShelf(null);
        }
      })
      .catch(console.error)
      .finally(() => !cancelled && setLoadingUnits(false));
    return () => { cancelled = true; };
  }, [selectedCourseId]);

  // Unlock Product Shelf immediately when Unit (Dropdown 3) is selected
  useEffect(() => {
    if (!selectedUnitId) {
      setShelf(null);
      return;
    }
    let cancelled = false;
    setLoadingShelf(true);
    api.getUnitProducts(selectedUnitId)
      .then((data) => {
        if (!cancelled) setShelf(data);
      })
      .catch(console.error)
      .finally(() => !cancelled && setLoadingShelf(false));
    return () => { cancelled = true; };
  }, [selectedUnitId]);

  const activeSetObj = shelf?.products?.reviewSets?.find((s) => s.setLetter === selectedSetLetter) || shelf?.products?.reviewSets?.[0];

  return (
    <div className="selector-panel">
      <div className="selector-header">
        <div>
          <h2>{title}</h2>
          <p>Select your nursing school, course code, and exact unit/exam module to unlock study guides and Sets A–G.</p>
        </div>
        {selectedUnitId && (
          <span className="step-badge" style={{ background: '#dcfce7', color: '#166534', fontWeight: 700, padding: '5px 10px' }}>
            <CheckCircle2 size={13} style={{ verticalAlign: '-2px', marginRight: 4 }} />
            Product Shelf Unlocked
          </span>
        )}
      </div>

      {/* 3-Step Cascading Dropdowns */}
      <div className="dropdown-grid">
        {/* Dropdown 1 */}
        <div className="dropdown-step active-step">
          <div className="step-label">
            <span>Step 1 &bull; University / Exam Board</span>
            <span className="step-badge"><Unlock size={10} /> Active</span>
          </div>
          <select
            aria-label="Select Your University or Exam Board"
            className="step-select"
            value={selectedUniId}
            onChange={(e) => {
              setSelectedUniId(e.target.value);
              setSelectedCourseId('');
              setSelectedUnitId('');
            }}
          >
            <option value="">— Select University / Exam Board —</option>
            {universities.map((uni) => (
              <option key={uni.id} value={uni.id}>
                {uni.name} ({uni.tracks.join(' / ')})
              </option>
            ))}
          </select>
          <div className="step-hint">
            12 U.S. Nursing Universities + ATI / HESI / NCLEX Boards
          </div>
        </div>

        {/* Dropdown 2 */}
        <div className={`dropdown-step ${selectedUniId ? 'active-step' : 'locked-step'}`}>
          <div className="step-label">
            <span>Step 2 &bull; Program Track &amp; Course</span>
            <span className={`step-badge ${selectedUniId ? '' : 'locked'}`}>
              {selectedUniId ? <Unlock size={10} /> : <Lock size={10} />} {selectedUniId ? `${courses.length} Courses` : 'Locked'}
            </span>
          </div>
          <select
            aria-label="Select Program Track and Course Code"
            className="step-select"
            disabled={!selectedUniId || loadingCourses}
            value={selectedCourseId}
            onChange={(e) => {
              setSelectedCourseId(e.target.value);
              setSelectedUnitId('');
            }}
          >
            <option value="">
              {!selectedUniId
                ? 'Select Step 1 University first...'
                : loadingCourses
                  ? 'Loading courses...'
                  : '— Select Course Code & Track —'}
            </option>
            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                [{course.program_track}] {course.code} — {course.title}
              </option>
            ))}
          </select>
          <div className="step-hint">
            Displays all PN, ADN/ASN, BSN &amp; MSN/NP sitting-exam courses
          </div>
        </div>

        {/* Dropdown 3 */}
        <div className={`dropdown-step ${selectedCourseId ? 'active-step' : 'locked-step'}`}>
          <div className="step-label">
            <span>Step 3 &bull; Course Unit / Exam Module</span>
            <span className={`step-badge ${selectedCourseId ? '' : 'locked'}`}>
              {selectedCourseId ? <Unlock size={10} /> : <Lock size={10} />} {selectedCourseId ? `${units.length} Units` : 'Locked'}
            </span>
          </div>
          <select
            aria-label="Select Specific Course Unit or Exam Module"
            className="step-select"
            disabled={!selectedCourseId || loadingUnits}
            value={selectedUnitId}
            onChange={(e) => setSelectedUnitId(e.target.value)}
          >
            <option value="">
              {!selectedCourseId
                ? 'Select Step 2 Course first...'
                : loadingUnits
                  ? 'Loading exam modules...'
                  : '— Select Unit / Exam Module —'}
            </option>
            {units.map((unit) => (
              <option key={unit.id} value={unit.id}>
                {unit.title}
              </option>
            ))}
          </select>
          <div className="step-hint">
            Units 1–10, Exam Blueprints &amp; Cumulative Predictor Finals
          </div>
        </div>
      </div>

      {/* Unlocked Product Shelf */}
      {loadingShelf && (
        <div style={{ padding: '22px 0', textAlign: 'center', color: '#475569', fontWeight: 600 }}>
          Generating institutional replica shelf &amp; exam blueprints...
        </div>
      )}

      {shelf && !loadingShelf && (
        <div className="shelf-wrapper">
          <div
            className="shelf-banner"
            style={{
              background: `linear-gradient(90deg, ${shelf.university.primary_color}, ${shelf.university.secondary_color})`,
              borderBottom: `4px solid ${shelf.university.accent_color}`
            }}
          >
            <div>
              <div style={{ fontSize: 11, textTransform: 'uppercase', letterSpacing: '0.05em', opacity: 0.9 }}>
                {shelf.university.name} &bull; {shelf.course.program_track} Sitting Exam Blueprint
              </div>
              <div style={{ fontSize: 17, fontWeight: 800 }}>
                {shelf.course.code}: {shelf.unit.title}
              </div>
            </div>
            <div style={{ fontSize: 12, textAlign: 'right' }}>
              <div style={{ fontWeight: 700 }}>{shelf.university.exam_platform}</div>
              <div style={{ opacity: 0.9 }}>Focus: {shelf.unit.focus_tags.join(' • ')}</div>
            </div>
          </div>

          <div className="shelf-grid">
            {/* 1. Blended Unit Master Study Guide */}
            <div className="product-card">
              <div>
                <span className="product-pill"><BookOpen size={12} /> 1. Master Study Guide (PDF)</span>
                <h3 className="product-title">{shelf.products.studyGuide.title}</h3>
                <p className="product-desc">{shelf.products.studyGuide.subtitle}</p>
                <ul style={{ margin: '10px 0 0', paddingLeft: 18, fontSize: 12.5, color: '#334155' }}>
                  <li>Pathophysiology &amp; bedside priority algorithms</li>
                  <li>Pharmacology hold limits &amp; reversal antidotes</li>
                  <li>Yellow-highlighted clinical cue callouts &amp; lab alerts</li>
                </ul>
              </div>
              <div>
                <div className="price-row">
                  <span className="price-main">${shelf.products.studyGuide.price.toFixed(2)}</span>
                  <span style={{ fontSize: 12, color: '#64748b' }}>Instant PDF + Replica View</span>
                </div>
                <div className="btn-row">
                  <button
                    className="btn-secondary"
                    onClick={() => onLaunchReplica({ unitId: shelf.unit.id, mode: 'guide' })}
                  >
                    <Eye size={14} /> Preview Replica
                  </button>
                  <button
                    className="btn-primary"
                    onClick={() => onAddToCart({
                      unitId: shelf.unit.id,
                      universityName: shelf.university.name,
                      courseCode: shelf.course.code,
                      unitTitle: shelf.unit.title,
                      ...shelf.products.studyGuide
                    })}
                  >
                    <ShoppingCart size={14} /> Add Guide
                  </button>
                </div>
              </div>
            </div>

            {/* 2. Post-Examination Analysis Review Sets (Sets A–G) */}
            <div className="product-card">
              <div>
                <span className="product-pill"><Layers size={12} /> 2. Post-Exam Sets A–G (25 Qs / Set)</span>
                <h3 className="product-title">{activeSetObj.title}</h3>
                <p className="product-desc">
                  <strong>{activeSetObj.subtitle}</strong> — Complete 4-part Distractor Audit Boxes beneath every item explaining why every wrong choice is unsafe or premature.
                </p>

                <div className="set-pills" role="group" aria-label="Choose Review Set A through G">
                  {shelf.products.reviewSets.map((setItem) => (
                    <button
                      key={setItem.setLetter}
                      className={`set-pill-btn ${selectedSetLetter === setItem.setLetter ? 'selected' : ''}`}
                      onClick={() => setSelectedSetLetter(setItem.setLetter)}
                    >
                      Set {setItem.setLetter}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="price-row">
                  <span className="price-main">${activeSetObj.price.toFixed(2)}</span>
                  <span style={{ fontSize: 12, color: '#64748b' }}>25 Qs ({activeSetObj.sataCount} SATA)</span>
                </div>
                <div className="btn-row">
                  <button
                    className="btn-secondary"
                    onClick={() => onLaunchReplica({ unitId: shelf.unit.id, mode: 'set', setLetter: activeSetObj.setLetter })}
                  >
                    <Eye size={14} /> Preview Set {activeSetObj.setLetter}
                  </button>
                  <button
                    className="btn-primary"
                    onClick={() => onAddToCart({
                      unitId: shelf.unit.id,
                      universityName: shelf.university.name,
                      courseCode: shelf.course.code,
                      unitTitle: shelf.unit.title,
                      ...activeSetObj
                    })}
                  >
                    <ShoppingCart size={14} /> Add Set {activeSetObj.setLetter}
                  </button>
                </div>
              </div>
            </div>

            {/* 3. Complete Unit Mastery Bundle */}
            <div className="product-card bundle-featured">
              <div>
                <span className="product-pill bundle"><PackageCheck size={12} /> 3. Complete Unit Mastery Bundle</span>
                <h3 className="product-title">{shelf.products.masteryBundle.title}</h3>
                <p className="product-desc">{shelf.products.masteryBundle.subtitle}</p>
                <ul style={{ margin: '10px 0 0', paddingLeft: 18, fontSize: 12.5, color: '#334155' }}>
                  <li><strong>Blended Unit Master Study Guide</strong> (Replica PDF)</li>
                  <li><strong>All 7 Post-Exam Sets (Sets A–G)</strong> — 175 clinical items</li>
                  <li><strong>39 SATA NGN Items</strong> + Proctored Sitting Simulator</li>
                </ul>
              </div>
              <div>
                <div className="price-row">
                  <span className="price-main">${shelf.products.masteryBundle.price.toFixed(2)}</span>
                  <span className="price-strike">${shelf.products.masteryBundle.compareAtPrice.toFixed(2)}</span>
                  <span className="save-tag">Save ${shelf.products.masteryBundle.savings.toFixed(2)}</span>
                </div>
                <div className="btn-row">
                  <button
                    className="btn-secondary"
                    onClick={() => onLaunchReplica({ unitId: shelf.unit.id, mode: 'guide' })}
                  >
                    <Eye size={14} /> Inspect Bundle
                  </button>
                  <button
                    className="btn-gold"
                    onClick={() => onAddToCart({
                      unitId: shelf.unit.id,
                      universityName: shelf.university.name,
                      courseCode: shelf.course.code,
                      unitTitle: shelf.unit.title,
                      ...shelf.products.masteryBundle
                    })}
                  >
                    <ShoppingCart size={14} /> Add Bundle
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
