import React, { useEffect, useState } from 'react';
import {
  GraduationCap,
  Check,
  Lock,
  Landmark,
  BookOpen,
  ClipboardCheck,
  Layers,
  PackageCheck,
  Eye,
  ShoppingCart,
  CheckCircle2
} from 'lucide-react';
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
  title = 'Find Your Sitting Exam'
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
    <div className="selector-panel selector-panel-3d">
      {/* 3D Curved Top Header Bar Matching Reference */}
      <div className="selector-header-3d">
        {/* Curved Metallic Navy, Gold & Ice-Blue 3D Hardware Header */}
        <svg
          className="selector-wave-svg"
          viewBox="0 0 1200 84"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="negChassisNavy" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#051b3f" />
              <stop offset="50%" stopColor="#0a3375" />
              <stop offset="100%" stopColor="#06204a" />
            </linearGradient>
            <linearGradient id="negTabNavy" x1="0" y1="0" x2="0.85" y2="1">
              <stop offset="0%" stopColor="#0b367a" />
              <stop offset="38%" stopColor="#0f4799" />
              <stop offset="78%" stopColor="#072759" />
              <stop offset="100%" stopColor="#051b3f" />
            </linearGradient>
            <linearGradient id="negGoldRibbon" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#d97706" />
              <stop offset="30%" stopColor="#facc15" />
              <stop offset="65%" stopColor="#fef08a" />
              <stop offset="88%" stopColor="#eab308" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <linearGradient id="negIceCrescent" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#cfe7ff" />
              <stop offset="45%" stopColor="#ffffff" />
              <stop offset="85%" stopColor="#bfdbfe" />
              <stop offset="100%" stopColor="#93c5fd" />
            </linearGradient>
            <linearGradient id="negTrayTopFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#eaf3ff" />
              <stop offset="100%" stopColor="#f7fbff" />
            </linearGradient>
          </defs>

          {/* 1. Outer Dark Navy Bezel Silhouette (with raised left tab + lowered right rim) */}
          <path
            d="M 0,84 L 0,24 Q 0,0 24,0 L 604,0 C 648,0 658,18 706,18 L 1176,18 Q 1200,18 1200,42 L 1200,84 Z"
            fill="url(#negChassisNavy)"
          />

          {/* 2. Frosted Ice-Blue Metallic Chrome Liner inside outer navy bezel */}
          <path
            d="M 4,84 L 4,66 L 560,66 C 632,66 664,40 780,32 C 920,23 1075,22 1176,22 Q 1196,22 1196,42 L 1196,84 Z"
            fill="url(#negIceCrescent)"
          />

          {/* 3. Seamless Inner White/Ice Tray Transition */}
          <path
            d="M 8,84 L 8,71 L 565,71 C 635,71 676,58 795,52 C 930,45 1080,33 1192,29 L 1192,84 Z"
            fill="url(#negTrayTopFill)"
          />

          {/* 4. Sweeping Metallic Gold S-Wave Ribbon */}
          <path
            d="M 555,66 C 625,66 662,48 775,44 C 915,39 1075,30 1185,22 L 1187,28 C 1075,38 920,48 782,53 C 668,57 628,71 555,71 Z"
            fill="url(#negGoldRibbon)"
          />

          {/* 5. Main Glossy Dark Navy Left Tab + Sweeping Upper Right Arch */}
          <path
            d="M 4,66 L 4,24 Q 4,4 24,4 L 602,4 C 644,4 654,22 704,22 L 1176,22 Q 1184,22 1188,24 C 1075,31 918,40 778,45 C 665,49 628,66 560,66 Z"
            fill="url(#negTabNavy)"
          />

          {/* 6. Crisp Top-Edge Specular Rim on Left Tab */}
          <path
            d="M 24,5 L 600,5 C 642,5 653,23 704,23 L 1170,23"
            fill="none"
            stroke="rgba(186, 230, 253, 0.55)"
            strokeWidth="1.4"
          />
        </svg>

        <div className="selector-tab-band">
          <div className="selector-cap-medallion" aria-hidden="true">
            <GraduationCap size={26} strokeWidth={2.1} />
          </div>
          <h2 className="selector-title-3d">{title}</h2>
        </div>
      </div>

      {/* Inner 3D Frosted Tray */}
      <div className="selector-inner-tray">
        <div className="selector-subbar">
          <div className="selector-instruction-line">
            <span className="selector-gold-pill" aria-hidden="true" />
            <p>Select your university, course code, and unit module below.</p>
          </div>
          {selectedUnitId && (
            <span className="step-badge step-badge-ready-3d">
              <CheckCircle2 size={13} />
              Product Shelf Unlocked
            </span>
          )}
        </div>

        {/* 3-Step Cascading 3D Cards */}
        <div className="dropdown-grid dropdown-grid-3d">
          {/* Card 1: University / Board */}
          <div className="dropdown-step step-card-3d active-step">
            <div className="step-card-head-3d">
              <div className="step-head-left">
                <span className="step-num-gold">1</span>
                <span className="step-head-title">STEP 1 - UNIVERSITY / BOARD</span>
              </div>
              <span className="step-pill-3d is-ready">
                <Check size={12} strokeWidth={3} /> READY
              </span>
            </div>

            <div className="step-card-body-3d">
              <div className="step-select-wrap-3d">
                <select
                  aria-label="Select Your University or Exam Board"
                  className="step-select step-select-3d"
                  value={selectedUniId}
                  onChange={(e) => {
                    setSelectedUniId(e.target.value);
                    setSelectedCourseId('');
                    setSelectedUnitId('');
                  }}
                >
                  <option value="">Select University or Board</option>
                  {universities.map((uni) => (
                    <option key={uni.id} value={uni.id}>
                      {uni.name} ({uni.tracks.join(' / ')})
                    </option>
                  ))}
                </select>
              </div>
              <div className="step-footer-3d">
                <Landmark size={20} strokeWidth={1.9} className="step-footer-icon" />
                <span className="step-footer-sep" aria-hidden="true" />
                <span>12 U.S. Nursing Universities &amp; ATI / HESI / NCLEX</span>
              </div>
            </div>
          </div>

          {/* Card 2: Program & Course */}
          <div className={`dropdown-step step-card-3d ${selectedUniId ? 'active-step' : 'locked-step'}`}>
            <div className="step-card-head-3d">
              <div className="step-head-left">
                <span className="step-num-gold">2</span>
                <span className="step-head-title">STEP 2 - PROGRAM &amp; COURSE</span>
              </div>
              <span className={`step-pill-3d ${selectedUniId ? 'is-ready' : 'is-locked'}`}>
                {selectedUniId ? <Check size={12} strokeWidth={3} /> : <Lock size={11} strokeWidth={2.4} />}
                {selectedUniId ? `${courses.length} READY` : 'LOCKED'}
              </span>
            </div>

            <div className="step-card-body-3d">
              <div className="step-select-wrap-3d">
                <select
                  aria-label="Select Program Track and Course Code"
                  className="step-select step-select-3d"
                  disabled={!selectedUniId || loadingCourses}
                  value={selectedCourseId}
                  onChange={(e) => {
                    setSelectedCourseId(e.target.value);
                    setSelectedUnitId('');
                  }}
                >
                  <option value="">
                    {!selectedUniId
                      ? 'Choose Step 1 first'
                      : loadingCourses
                        ? 'Loading courses...'
                        : 'Select Course & Track'}
                  </option>
                  {courses.map((course) => (
                    <option key={course.id} value={course.id}>
                      [{course.program_track}] {course.code} — {course.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="step-footer-3d">
                <BookOpen size={20} strokeWidth={1.9} className="step-footer-icon" />
                <span className="step-footer-sep" aria-hidden="true" />
                <span>PN, ADN/ASN, BSN &amp; MSN/NP sitting-exam courses</span>
              </div>
            </div>
          </div>

          {/* Card 3: Unit / Exam Module */}
          <div className={`dropdown-step step-card-3d ${selectedCourseId ? 'active-step' : 'locked-step'}`}>
            <div className="step-card-head-3d">
              <div className="step-head-left">
                <span className="step-num-gold">3</span>
                <span className="step-head-title">STEP 3 - UNIT / EXAM MODULE</span>
              </div>
              <span className={`step-pill-3d ${selectedCourseId ? 'is-ready' : 'is-locked'}`}>
                {selectedCourseId ? <Check size={12} strokeWidth={3} /> : <Lock size={11} strokeWidth={2.4} />}
                {selectedCourseId ? `${units.length} READY` : 'LOCKED'}
              </span>
            </div>

            <div className="step-card-body-3d">
              <div className="step-select-wrap-3d">
                <select
                  aria-label="Select Specific Course Unit or Exam Module"
                  className="step-select step-select-3d"
                  disabled={!selectedCourseId || loadingUnits}
                  value={selectedUnitId}
                  onChange={(e) => setSelectedUnitId(e.target.value)}
                >
                  <option value="">
                    {!selectedCourseId
                      ? 'Choose Step 2 first'
                      : loadingUnits
                        ? 'Loading exam modules...'
                        : 'Select Unit or Exam'}
                  </option>
                  {units.map((unit) => (
                    <option key={unit.id} value={unit.id}>
                      {unit.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="step-footer-3d">
                <ClipboardCheck size={20} strokeWidth={1.9} className="step-footer-icon" />
                <span className="step-footer-sep" aria-hidden="true" />
                <span>View units, midterms &amp; cumulative practice tests</span>
              </div>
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
                <span className="product-pill"><BookOpen size={12} /> 1. Master Study Guide</span>
                <h3 className="product-title">{shelf.products.studyGuide.title}</h3>
                <p className="product-desc">{shelf.products.studyGuide.subtitle}</p>
                <ul className="product-bullets">
                  <li>Pathophysiology &amp; bedside priority algorithms</li>
                  <li>Pharmacology hold limits &amp; reversal antidotes</li>
                  <li>Yellow-highlighted clinical cue callouts &amp; lab alerts</li>
                </ul>
              </div>
              <div>
                <div className="price-row">
                  <span className="price-main">${shelf.products.studyGuide.price.toFixed(2)}</span>
                  <span style={{ fontSize: 12, color: '#64748b' }}>Instant Online Access</span>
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
                <ul className="product-bullets">
                  <li><strong>Blended Unit Master Study Guide</strong> (Online Access)</li>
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
    </div>
  );
}
