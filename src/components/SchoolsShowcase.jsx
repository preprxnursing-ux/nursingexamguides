import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronRight, X, BookOpen, Layers, PackageCheck, Eye, ShoppingCart } from 'lucide-react';
import { api } from '../api.js';
import SchoolCrest from './SchoolCrest.jsx';

const TRACK_FILTERS = ['ALL', 'PN', 'ADN', 'ASN', 'BSN', 'MSN/NP', 'National'];

function useGridColumns() {
  const getCols = () => {
    if (typeof window === 'undefined') return 2;
    if (window.innerWidth >= 640) return 2;
    return 1;
  };
  const [cols, setCols] = useState(getCols);
  useEffect(() => {
    const onResize = () => setCols(getCols());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return cols;
}

export default function SchoolsShowcase({
  universities,
  activeTrack,
  onSelectTrack,
  searchQuery,
  matchedUniversityIds = [],
  requestedCourseId = '',
  requestedUnitId = '',
  activeUniId,
  onSelectUniversity,
  onAddToCart,
  onLaunchReplica
}) {
  const cols = useGridColumns();
  const [courses, setCourses] = useState([]);
  const [loadingCourses, setLoadingCourses] = useState(false);
  const [activeCourseId, setActiveCourseId] = useState('');
  const [units, setUnits] = useState([]);
  const [loadingUnits, setLoadingUnits] = useState(false);
  const [activeUnitId, setActiveUnitId] = useState('');
  const [shelf, setShelf] = useState(null);
  const [loadingShelf, setLoadingShelf] = useState(false);
  const [selectedSetLetter, setSelectedSetLetter] = useState('A');

  const filteredUniversities = universities.filter((u) => {
    const matchesTrack =
      activeTrack === 'ALL' ||
      u.tracks.some((t) => t.toUpperCase().includes(activeTrack.toUpperCase()));
    const q = (searchQuery || '').trim().toLowerCase();
    const matchesSearch =
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.short_name.toLowerCase().includes(q) ||
      u.exam_platform.toLowerCase().includes(q) ||
      u.tracks.some((t) => t.toLowerCase().includes(q)) ||
      matchedUniversityIds.includes(u.id);
    return matchesTrack && matchesSearch;
  });

  // Load courses when an institutional card is opened
  useEffect(() => {
    if (!activeUniId) {
      setCourses([]);
      setActiveCourseId('');
      setUnits([]);
      setActiveUnitId('');
      setShelf(null);
      return;
    }
    let cancelled = false;
    setLoadingCourses(true);
    setActiveCourseId('');
    setUnits([]);
    setActiveUnitId('');
    setShelf(null);
    api
      .getCourses(activeUniId)
      .then((data) => {
        if (!cancelled) {
          setCourses(data);
          if (data.length > 0) {
            const preferred = requestedCourseId && data.some((c) => c.id === requestedCourseId)
              ? requestedCourseId
              : data[0].id;
            setActiveCourseId(preferred);
          }
        }
      })
      .catch(console.error)
      .finally(() => !cancelled && setLoadingCourses(false));
    return () => {
      cancelled = true;
    };
  }, [activeUniId]);

  useEffect(() => {
    if (requestedCourseId && courses.some((c) => c.id === requestedCourseId)) {
      setActiveCourseId(requestedCourseId);
    }
  }, [requestedCourseId, courses]);

  // Load units when a course is selected inside the drawer
  useEffect(() => {
    if (!activeCourseId) {
      setUnits([]);
      setActiveUnitId('');
      setShelf(null);
      return;
    }
    let cancelled = false;
    setLoadingUnits(true);
    setActiveUnitId('');
    setShelf(null);
    api
      .getUnits(activeCourseId)
      .then((data) => {
        if (!cancelled) {
          setUnits(data);
          if (data.length > 0) {
            const preferred = requestedUnitId && data.some((u) => u.id === requestedUnitId)
              ? requestedUnitId
              : data[0].id;
            setActiveUnitId(preferred);
          }
        }
      })
      .catch(console.error)
      .finally(() => !cancelled && setLoadingUnits(false));
    return () => {
      cancelled = true;
    };
  }, [activeCourseId]);

  useEffect(() => {
    if (requestedUnitId && units.some((u) => u.id === requestedUnitId)) {
      setActiveUnitId(requestedUnitId);
    }
  }, [requestedUnitId, units]);

  // Load product shelf when a unit is selected
  useEffect(() => {
    if (!activeUnitId) {
      setShelf(null);
      return;
    }
    let cancelled = false;
    setLoadingShelf(true);
    api
      .getUnitProducts(activeUnitId)
      .then((data) => {
        if (!cancelled) setShelf(data);
      })
      .catch(console.error)
      .finally(() => !cancelled && setLoadingShelf(false));
    return () => {
      cancelled = true;
    };
  }, [activeUnitId]);

  // Chunk universities into rows matching the responsive grid column count so the Course Dropdown renders directly below the clicked card's row
  const rows = [];
  for (let i = 0; i < filteredUniversities.length; i += cols) {
    rows.push(filteredUniversities.slice(i, i + cols));
  }

  // Group courses by program_track for clean display inside the Course Dropdown panel
  const coursesByTrack = courses.reduce((acc, course) => {
    const key = course.program_track || 'Core';
    if (!acc[key]) acc[key] = [];
    acc[key].push(course);
    return acc;
  }, {});

  const activeSetObj =
    shelf?.products?.reviewSets?.find((s) => s.setLetter === selectedSetLetter) ||
    shelf?.products?.reviewSets?.[0];

  return (
    <section id="all-schools-section" className="schools-section">
      <div className="schools-showcase-frame-3d">
        <div className="schools-showcase-bevel-3d">
          <div className="schools-showcase-tray-3d">
            <h2 className="schools-showcase-title-3d">All Nursing Schools &amp; Exam Boards Together</h2>
            <p className="schools-showcase-sub-3d">
              Select your institution below to open its official course catalog, unit blueprints, Blended Study Guides, and Post-Exam Sets A–G.
            </p>

            {/* Recessed Tactile 3D Keycap Track Filter Bar */}
            <div className="track-filter-tray-3d" role="group" aria-label="Filter schools by program track">
              {TRACK_FILTERS.map((track) => (
                <button
                  key={track}
                  type="button"
                  className={`track-keycap-3d ${activeTrack === track ? 'active' : ''}`}
                  onClick={() => onSelectTrack(track)}
                >
                  {track === 'ALL' ? `All Institutions (${universities.length})` : track}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {filteredUniversities.length === 0 ? (
        <div className="empty-filter-box">
          No nursing schools matched your current filter or search.{' '}
          <button type="button" className="btn-secondary" style={{ marginLeft: 10 }} onClick={() => onSelectTrack('ALL')}>
            Show All Institutions
          </button>
        </div>
      ) : (
        <div className="schools-rows-stack">
          {rows.map((rowItems, rowIndex) => {
            const activeInRow = rowItems.find((u) => u.id === activeUniId);

            return (
              <div key={`row-${rowIndex}`} className="schools-row-block">
                <div className="schools-row-grid" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
                  {rowItems.map((uni) => {
                    const isOpen = uni.id === activeUniId;
                    return (
                      <button
                        type="button"
                        key={uni.id}
                        className={`school-hero-card ${isOpen ? 'is-open' : ''}`}
                        style={{
                          '--school-primary': uni.primary_color,
                          '--school-secondary': uni.secondary_color,
                          '--school-accent': uni.accent_color,
                          '--school-surface': uni.surface_color
                        }}
                        onClick={() => onSelectUniversity(isOpen ? '' : uni.id)}
                        aria-expanded={isOpen}
                      >
                        <div className="school-card-top-banner">
                          <SchoolCrest university={uni} variant="plate" />
                          <div className="school-card-title-wrap">
                            <span className="school-card-meta">
                              {uni.course_count} Courses &bull; {uni.unit_count} Unit Modules
                            </span>
                            <h3 className="school-card-title">{uni.name}</h3>
                          </div>
                        </div>

                        <div className="school-card-lower">
                          <p className="school-card-platform">{uni.exam_platform}</p>

                          <div className="school-card-tracks">
                            {uni.tracks.map((tr) => (
                              <span key={tr} className="school-track-chip">
                                {tr}
                              </span>
                            ))}
                          </div>

                          <div className="school-hover-prompt">
                            <span>{isOpen ? 'Hide course catalog' : 'Click to browse courses & units'}</span>
                            <ChevronDown size={15} className={`prompt-chevron ${isOpen ? 'rotated' : ''}`} />
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Inline Full-Width Course Dropdown Panel directly under the active row */}
                {activeInRow && (
                  <div
                    id={`school-drawer-${activeInRow.id}`}
                    className="school-course-drawer"
                    style={{
                      borderTop: `4px solid ${activeInRow.accent_color}`,
                      borderColor: activeInRow.primary_color
                    }}
                  >
                    <div
                      className="drawer-school-banner"
                      style={{
                        background: `linear-gradient(120deg, ${activeInRow.primary_color}, ${activeInRow.secondary_color})`
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
                        <SchoolCrest university={activeInRow} variant="compact-plate" />
                        <div>
                          <div style={{ fontSize: 11.5, opacity: 0.9, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                            {activeInRow.category} Course &amp; Unit Explorer
                          </div>
                          <h3 style={{ margin: 0, fontSize: 19, color: '#fff' }}>{activeInRow.name}</h3>
                        </div>
                      </div>
                      <button
                        type="button"
                        className="drawer-close-btn"
                        onClick={() => onSelectUniversity('')}
                      >
                        Close <X size={15} />
                      </button>
                    </div>

                    <div className="drawer-explorer-body">
                      {loadingCourses ? (
                        <div style={{ padding: 24, textAlign: 'center', color: '#64748b', fontWeight: 600 }}>
                          Loading {activeInRow.short_name} courses...
                        </div>
                      ) : (
                        <div className="drawer-columns">
                          {/* Column 1: Courses grouped by Program Track */}
                          <div className="drawer-col">
                            <div className="drawer-col-label">1. Select Course by Program Track</div>
                            <div className="drawer-course-groups">
                              {Object.entries(coursesByTrack).map(([trackName, trackCourses]) => (
                                <div key={trackName} className="track-group-block">
                                  <div className="track-group-badge" style={{ background: activeInRow.surface_color, color: activeInRow.primary_color }}>
                                    {trackName} Track ({trackCourses.length})
                                  </div>
                                  <div className="drawer-list">
                                    {trackCourses.map((course) => (
                                      <button
                                        type="button"
                                        key={course.id}
                                        className={`drawer-list-item ${activeCourseId === course.id ? 'selected' : ''}`}
                                        style={activeCourseId === course.id ? { borderColor: activeInRow.primary_color, background: activeInRow.surface_color } : undefined}
                                        onClick={() => setActiveCourseId(course.id)}
                                      >
                                        <div>
                                          <strong style={{ color: activeInRow.primary_color }}>{course.code}</strong>
                                          <div style={{ fontSize: 12.5, color: '#334155' }}>{course.title}</div>
                                        </div>
                                        <span className="unit-count-pill">{course.unit_count}u</span>
                                      </button>
                                    ))}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Column 2: Unit Modules */}
                          <div className="drawer-col">
                            <div className="drawer-col-label">2. Select Unit / Exam Module</div>
                            {loadingUnits ? (
                              <div style={{ padding: 16, color: '#64748b' }}>Loading units...</div>
                            ) : (
                              <div className="drawer-list">
                                {units.map((unit) => (
                                  <button
                                    type="button"
                                    key={unit.id}
                                    className={`drawer-list-item ${activeUnitId === unit.id ? 'selected' : ''}`}
                                    style={activeUnitId === unit.id ? { borderColor: activeInRow.primary_color, background: activeInRow.surface_color } : undefined}
                                    onClick={() => setActiveUnitId(unit.id)}
                                  >
                                    <span style={{ fontSize: 13, fontWeight: 600, color: '#0f172a' }}>{unit.title}</span>
                                    <ChevronRight size={14} color="#64748b" />
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>

                          {/* Column 3: Unlocked Study Guide, Sets A–G & Mastery Bundle */}
                          <div className="drawer-col">
                            <div className="drawer-col-label">3. Launch or Add Unit Materials</div>
                            {loadingShelf && (
                              <div style={{ padding: 16, color: '#64748b' }}>Loading unit pack...</div>
                            )}
                            {shelf && !loadingShelf && (
                              <div className="drawer-shelf-stack">
                                {/* Study Guide */}
                                <div className="mini-pack-card">
                                  <div className="mini-pack-head">
                                    <span className="product-pill"><BookOpen size={11} /> Blended Study Guide</span>
                                    <strong>${shelf.products.studyGuide.price.toFixed(2)}</strong>
                                  </div>
                                  <p className="mini-pack-sub">{shelf.unit.title} — Pathophysiology, Hold Limits &amp; Priority Algorithms</p>
                                  <div className="btn-row">
                                    <button
                                      type="button"
                                      className="btn-secondary"
                                      onClick={() => onLaunchReplica({ unitId: shelf.unit.id, mode: 'guide' })}
                                    >
                                      <Eye size={13} /> Preview
                                    </button>
                                    <button
                                      type="button"
                                      className="btn-primary"
                                      onClick={() =>
                                        onAddToCart({
                                          unitId: shelf.unit.id,
                                          universityName: shelf.university.name,
                                          courseCode: shelf.course.code,
                                          unitTitle: shelf.unit.title,
                                          ...shelf.products.studyGuide
                                        })
                                      }
                                    >
                                      <ShoppingCart size={13} /> Add Guide
                                    </button>
                                  </div>
                                </div>

                                {/* Sets A–G */}
                                <div className="mini-pack-card">
                                  <div className="mini-pack-head">
                                    <span className="product-pill"><Layers size={11} /> Practice Sets A–G</span>
                                    <strong>${activeSetObj.price.toFixed(2)}</strong>
                                  </div>
                                  <div className="set-pills" style={{ marginTop: 8, marginBottom: 8 }}>
                                    {shelf.products.reviewSets.map((setItem) => (
                                      <button
                                        type="button"
                                        key={setItem.setLetter}
                                        className={`set-pill-btn ${selectedSetLetter === setItem.setLetter ? 'selected' : ''}`}
                                        onClick={() => setSelectedSetLetter(setItem.setLetter)}
                                      >
                                        {setItem.setLetter}
                                      </button>
                                    ))}
                                  </div>
                                  <p className="mini-pack-sub">{activeSetObj.subtitle}</p>
                                  <div className="btn-row">
                                    <button
                                      type="button"
                                      className="btn-secondary"
                                      onClick={() =>
                                        onLaunchReplica({ unitId: shelf.unit.id, mode: 'set', setLetter: activeSetObj.setLetter })
                                      }
                                    >
                                      <Eye size={13} /> Preview Set {activeSetObj.setLetter}
                                    </button>
                                    <button
                                      type="button"
                                      className="btn-primary"
                                      onClick={() =>
                                        onAddToCart({
                                          unitId: shelf.unit.id,
                                          universityName: shelf.university.name,
                                          courseCode: shelf.course.code,
                                          unitTitle: shelf.unit.title,
                                          ...activeSetObj
                                        })
                                      }
                                    >
                                      <ShoppingCart size={13} /> Add Set {activeSetObj.setLetter}
                                    </button>
                                  </div>
                                </div>

                                {/* Complete Bundle */}
                                <div className="mini-pack-card mini-pack-bundle">
                                  <div className="mini-pack-head">
                                    <span className="product-pill bundle"><PackageCheck size={11} /> Complete Mastery Bundle</span>
                                    <span>
                                      <strong>${shelf.products.masteryBundle.price.toFixed(2)}</strong>{' '}
                                      <span className="save-tag">Save ${shelf.products.masteryBundle.savings.toFixed(2)}</span>
                                    </span>
                                  </div>
                                  <p className="mini-pack-sub">Study Guide + All 7 Post-Exam Sets (Sets A–G | 175 Questions)</p>
                                  <button
                                    type="button"
                                    className="btn-gold"
                                    style={{ width: '100%' }}
                                    onClick={() =>
                                      onAddToCart({
                                        unitId: shelf.unit.id,
                                        universityName: shelf.university.name,
                                        courseCode: shelf.course.code,
                                        unitTitle: shelf.unit.title,
                                        ...shelf.products.masteryBundle
                                      })
                                    }
                                  >
                                    <ShoppingCart size={14} /> Add Complete Unit Bundle
                                  </button>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
