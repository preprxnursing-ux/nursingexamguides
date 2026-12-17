import React, { useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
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

      <div style={{ marginTop: 36 }}>
        <div className="section-heading">
          <div>
            <h2>All 12 U.S. Nursing Universities &amp; National Exam Boards</h2>
            <p>Click any institution below to lock it into Step 1 and explore all PN, ADN/ASN, BSN &amp; MSN/NP courses.</p>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ position: 'relative' }}>
              <Search size={14} style={{ position: 'absolute', left: 10, top: 11, color: '#64748b' }} />
              <input
                className="input-field"
                style={{ paddingLeft: 30, width: 220 }}
                placeholder="Search university..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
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
                <h3 style={{ margin: '2px 0 0', fontSize: 17 }}>{uni.name}</h3>
              </div>

              <div className="uni-card-body">
                <div style={{ fontWeight: 600, color: '#334155', marginBottom: 6 }}>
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
                <button
                  className="btn-primary"
                  style={{ width: '100%', marginTop: 10 }}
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
