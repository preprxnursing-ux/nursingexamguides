import React, { useState } from 'react';
import {
  ChevronsLeft,
  ChevronsRight,
  ChevronDown,
  ChevronRight,
  Compass,
  Library,
  Building2,
  Filter
} from 'lucide-react';

const TRACK_OPTIONS = ['ALL', 'PN', 'ADN', 'ASN', 'BSN', 'MSN/NP', 'National'];

export default function LeftSidebarRail({
  universities,
  activeTrack,
  onSelectTrack,
  activeUniId,
  onQuickSelectUniversity,
  onNavigateTab,
  onScrollToSection
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [unisOpen, setUnisOpen] = useState(true);
  const [tracksOpen, setTracksOpen] = useState(true);

  if (collapsed) {
    return (
      <aside className="left-rail left-rail-collapsed no-print" aria-label="Quick navigation rail">
        <button
          type="button"
          className="rail-collapse-btn"
          onClick={() => setCollapsed(false)}
          title="Expand quick navigation sidebar"
          aria-label="Expand quick navigation sidebar"
        >
          <ChevronsRight size={18} />
        </button>
      </aside>
    );
  }

  return (
    <aside className="left-rail no-print" aria-label="Quick navigation sidebar">
      <div className="rail-top-row">
        <span className="rail-heading">Quick Navigator</span>
        <button
          type="button"
          className="rail-collapse-btn"
          onClick={() => setCollapsed(true)}
          title="Collapse sidebar"
          aria-label="Collapse sidebar"
        >
          <ChevronsLeft size={16} />
        </button>
      </div>

      {/* Top CTAs */}
      <div className="rail-ctas">
        <button
          type="button"
          className="rail-btn-emerald"
          onClick={() => {
            onNavigateTab('home');
            setTimeout(() => onScrollToSection('exam-finder-section'), 60);
          }}
        >
          <Compass size={15} /> Find My Exam
        </button>
        <button
          type="button"
          className="rail-btn-outline"
          onClick={() => onNavigateTab('library')}
        >
          <Library size={15} /> My Exam Library
        </button>
      </div>

      {/* Dropdown 1: Universities & Boards (13) */}
      <div className="rail-accordion">
        <button
          type="button"
          className="rail-accordion-trigger"
          onClick={() => setUnisOpen((prev) => !prev)}
          aria-expanded={unisOpen}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Building2 size={14} color="#1D63ED" /> Universities &amp; Boards ({universities.length})
          </span>
          {unisOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </button>

        {unisOpen && (
          <div className="rail-uni-list">
            {universities.map((uni) => (
              <button
                type="button"
                key={uni.id}
                className={`rail-uni-item ${activeUniId === uni.id ? 'active' : ''}`}
                onClick={() => onQuickSelectUniversity(uni.id)}
              >
                <span className="rail-color-dot" style={{ background: uni.primary_color }} />
                <span className="rail-uni-label">{uni.short_name}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Dropdown 2: Filter by Track */}
      <div className="rail-accordion">
        <button
          type="button"
          className="rail-accordion-trigger"
          onClick={() => setTracksOpen((prev) => !prev)}
          aria-expanded={tracksOpen}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Filter size={14} color="#1D63ED" /> Filter by Track
          </span>
          {tracksOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
        </button>

        {tracksOpen && (
          <div className="rail-track-grid">
            {TRACK_OPTIONS.map((track) => (
              <button
                type="button"
                key={track}
                className={`rail-track-btn ${activeTrack === track ? 'selected' : ''}`}
                onClick={() => {
                  onSelectTrack(track);
                  onNavigateTab('home');
                  setTimeout(() => onScrollToSection('all-schools-section'), 60);
                }}
              >
                {track === 'ALL' ? 'All Tracks' : track}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Color-Coded Explore Pills */}
      <div className="rail-explore">
        <div className="rail-explore-title">Explore</div>
        <button
          type="button"
          className="explore-pill pill-green"
          onClick={() => {
            onNavigateTab('home');
            setTimeout(() => onScrollToSection('exam-finder-section'), 60);
          }}
        >
          3-Step Exam Finder
        </button>
        <button
          type="button"
          className="explore-pill pill-gold"
          onClick={() => {
            onNavigateTab('home');
            setTimeout(() => onScrollToSection('included-section'), 60);
          }}
        >
          Promo: NCLEX15 &bull; BUNDLE20
        </button>
        <button
          type="button"
          className="explore-pill pill-purple"
          onClick={() => onNavigateTab('replica')}
        >
          Distractor Audits
        </button>
        <button
          type="button"
          className="explore-pill pill-lavender"
          onClick={() => {
            onNavigateTab('home');
            setTimeout(() => onScrollToSection('site-footer'), 60);
          }}
        >
          Support
        </button>
      </div>
    </aside>
  );
}
