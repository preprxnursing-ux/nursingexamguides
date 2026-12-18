import React, { useState } from 'react';
import { ArrowRight, Search, BookOpen, Layers, X } from 'lucide-react';
import CascadingSelector from './CascadingSelector.jsx';
import SchoolCrest from './SchoolCrest.jsx';

export default function CatalogPage({
  universities,
  selectedUniId,
  setSelectedUniId,
  selectedCourseId,
  setSelectedCourseId,
  selectedUnitId,
  setSelectedUnitId,
  searchQuery = '',
  setSearchQuery,
  searchResults = null,
  onAddToCart,
  onLaunchReplica
}) {
  const [trackFilter, setTrackFilter] = useState('ALL');

  const tracks = ['ALL', 'PN', 'ADN', 'ASN', 'BSN', 'MSN/NP', 'National'];
  const q = searchQuery.trim().toLowerCase();
  const matchedUniIds = [
    ...(searchResults?.universities || []).map((u) => u.id),
    ...(searchResults?.courses || []).map((c) => c.university_id),
    ...(searchResults?.units || []).map((u) => u.university_id)
  ];

  const filteredUniversities = universities.filter((u) => {
    const matchesTrack =
      trackFilter === 'ALL' ||
      u.tracks.some((t) => t.toUpperCase().includes(trackFilter.toUpperCase()));
    const matchesSearch =
      !q ||
      u.name.toLowerCase().includes(q) ||
      u.short_name.toLowerCase().includes(q) ||
      u.exam_platform.toLowerCase().includes(q) ||
      matchedUniIds.includes(u.id);
    return matchesTrack && matchesSearch;
  });

  return (
    <div className="container page-section">
      <CascadingSelector
        universities={universities}
        selectedUniId={selectedUniId}
        setSelectedUniId={setSelectedUniId}
        selectedCourseId={selectedCourseId}
        setSelectedCourseId={setSelectedCourseId}
        selectedUnitId={selectedUnitId}
        setSelectedUnitId={setSelectedUnitId}
        onAddToCart={onAddToCart}
        onLaunchReplica={onLaunchReplica}
        title="Catalog Exam Selector: University → Course → Course Unit"
      />

      <div style={{ marginTop: 48 }}>
        <div className="section-heading">
          <div>
            <h2>All 12 U.S. Nursing Universities &amp; National Exam Boards</h2>
            <p>Select any institution below to populate Step 1 and browse all PN, ADN/ASN, BSN &amp; MSN/NP courses.</p>
          </div>
        </div>

        <div className="catalog-filters" style={{ marginBottom: 24 }}>
          <div className="search-wrap">
            <Search size={15} />
            <input
              className="input-field"
              placeholder="Search university, course code, or unit..."
              value={searchQuery}
              onChange={(e) => setSearchQuery?.(e.target.value)}
            />
            {q && (
              <button
                type="button"
                className="nav-search-clear"
                aria-label="Clear search"
                onClick={() => setSearchQuery?.('')}
              >
                <X size={14} />
              </button>
            )}
          </div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {tracks.map((tr) => (
              <button
                key={tr}
                className={`set-pill-btn ${trackFilter === tr ? 'selected' : ''}`}
                onClick={() => setTrackFilter(tr)}
              >
                {tr}
              </button>
            ))}
          </div>
        </div>

        {q && searchResults && (searchResults.courses?.length > 0 || searchResults.units?.length > 0) && (
          <div className="global-search-panel" style={{ marginBottom: 24 }}>
            <div className="global-search-head">
              <div>
                <strong>Matching Courses &amp; Unit Modules for &ldquo;{searchQuery}&rdquo;</strong>
                <span> ({searchResults.counts?.total || 0} matches)</span>
              </div>
              <button type="button" className="btn-outline btn-xs" onClick={() => setSearchQuery?.('')}>
                Clear Search
              </button>
            </div>
            {searchResults.units?.length > 0 && (
              <div className="global-search-grid">
                {searchResults.units.slice(0, 6).map((unit) => (
                  <div key={unit.id} className="global-search-unit-card">
                    <div className="global-search-unit-badge" style={{ color: unit.primary_color }}>
                      {unit.university_short_name} &bull; {unit.course_code}
                    </div>
                    <h4>{unit.title}</h4>
                    <div className="global-search-unit-actions">
                      <button
                        type="button"
                        className="btn-primary btn-xs"
                        onClick={() => {
                          setSelectedUniId(unit.university_id);
                          setSelectedCourseId(unit.course_id);
                          setSelectedUnitId(unit.id);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                      >
                        Unlock Shelf
                      </button>
                      <button
                        type="button"
                        className="btn-outline btn-xs"
                        onClick={() => onLaunchReplica({ unitId: unit.id, mode: 'guide', setLetter: 'A', purchased: false })}
                      >
                        <BookOpen size={12} /> Guide
                      </button>
                      <button
                        type="button"
                        className="btn-outline btn-xs"
                        onClick={() => onLaunchReplica({ unitId: unit.id, mode: 'set', setLetter: 'A', purchased: false })}
                      >
                        <Layers size={12} /> Sets A–G
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="uni-grid">
          {filteredUniversities.map((uni) => (
            <div
              key={uni.id}
              className="uni-card"
              style={{
                borderColor: uni.primary_color,
                background: `linear-gradient(180deg, #FFFFFF 45%, ${uni.surface_color} 100%)`
              }}
            >
              <div
                className="uni-card-top"
                style={{
                  background: `linear-gradient(135deg, ${uni.primary_color}, ${uni.secondary_color})`,
                  borderBottom: `4px solid ${uni.accent_color}`
                }}
              >
                <div style={{ fontSize: 11, opacity: 0.92, textTransform: 'uppercase', fontWeight: 700 }}>{uni.category}</div>
                <h3 style={{ margin: '3px 0 0', fontSize: 17 }}>{uni.name}</h3>
              </div>

              <div className="uni-card-body">
                <div>
                  <div style={{ marginBottom: 12 }}>
                    <SchoolCrest university={uni} variant="plate" />
                  </div>
                  <div style={{ fontWeight: 600, color: '#334155', marginBottom: 10 }}>
                    {uni.exam_platform}
                  </div>
                  <div className="track-chips">
                    {uni.tracks.map((t) => (
                      <span key={t} className="track-chip">{t}</span>
                    ))}
                    <span className="track-chip" style={{ background: uni.surface_color, color: uni.primary_color }}>
                      {uni.course_count} Courses &bull; {uni.unit_count} Units
                    </span>
                  </div>
                </div>
                <button
                  className="btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => {
                    setSelectedUniId(uni.id);
                    setSelectedCourseId('');
                    setSelectedUnitId('');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  Select {uni.short_name} Courses <ArrowRight size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
