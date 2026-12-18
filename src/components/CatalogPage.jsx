import React, { useState } from 'react';
import { ArrowRight, Search, ShieldCheck } from 'lucide-react';
import CascadingSelector from './CascadingSelector.jsx';

export default function CatalogPage({
  universities,
  selectedUniId,
  setSelectedUniId,
  selectedCourseId,
  setSelectedCourseId,
  selectedUnitId,
  setSelectedUnitId,
  onAddToCart,
  onLaunchReplica
}) {
  const [trackFilter, setTrackFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  const tracks = ['ALL', 'PN', 'ADN', 'ASN', 'BSN', 'MSN/NP', 'National'];

  const filteredUniversities = universities.filter((u) => {
    const matchesTrack =
      trackFilter === 'ALL' ||
      u.tracks.some((t) => t.toUpperCase().includes(trackFilter.toUpperCase()));
    const matchesSearch =
      !search.trim() ||
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.exam_platform.toLowerCase().includes(search.toLowerCase());
    return matchesTrack && matchesSearch;
  });

  return (
    <div className="container page-section">
      <div className="page-accent-banner">
        <div>
          <span className="page-accent-eyebrow">
            <ShieldCheck size={13} /> Complete U.S. Nursing Curriculum Directory
          </span>
          <h1>Nursing Exam Catalog &amp; 3-Step Selector</h1>
          <p>
            Browse all 12 U.S. nursing universities and national boards, filter by PN, ADN/ASN, BSN, or MSN/NP track, and unlock unit study guides &amp; Sets A–G.
          </p>
        </div>
      </div>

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
              placeholder="Search university..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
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

        <div className="uni-grid">
          {filteredUniversities.map((uni) => (
            <div key={uni.id} className="uni-card">
              <div
                className="uni-card-top"
                style={{
                  background: uni.primary_color,
                  borderBottom: `4px solid ${uni.accent_color}`
                }}
              >
                <div style={{ fontSize: 11, opacity: 0.85, textTransform: 'uppercase' }}>{uni.category}</div>
                <h3 style={{ margin: '3px 0 0', fontSize: 17 }}>{uni.name}</h3>
              </div>

              <div className="uni-card-body">
                <div>
                  <div style={{ fontWeight: 600, color: '#141B29', marginBottom: 10 }}>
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
