import React, { useEffect, useRef, useState } from 'react';
import {
  FileText,
  BookOpen,
  CheckSquare,
  FileDown,
  Search,
  ShoppingCart,
  Menu,
  X,
  ArrowRight,
  Compass,
  Library,
  GraduationCap,
  Layers,
  Eye,
  Loader2
} from 'lucide-react';
import StackedEagleLogo from './StackedEagleLogo.jsx';

const POPULAR_SEARCHES = [
  'Galen',
  'Chamberlain',
  'NUR 155',
  'NR 324',
  'Pharmacology',
  'Preeclampsia',
  'DKA',
  'NCLEX'
];

export default function Navbar({
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
  libraryCount,
  searchQuery,
  setSearchQuery,
  searchResults,
  searchLoading = false,
  onSearchSubmit,
  onClearSearch,
  onSelectSearchUniversity,
  onSelectSearchCourse,
  onSelectSearchUnit,
  onLaunchReplica,
  onScrollToSection,
  universities = [],
  onQuickSelectUniversity
}) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const desktopSearchRef = useRef(null);
  const desktopInputRef = useRef(null);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (desktopSearchRef.current && !desktopSearchRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const goHomeSection = (sectionId) => {
    setActiveTab('home');
    setMobileDrawerOpen(false);
    setTimeout(() => onScrollToSection(sectionId), 60);
  };

  const goTab = (tabId) => {
    setActiveTab(tabId);
    setMobileDrawerOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchForm = (e) => {
    e?.preventDefault?.();
    setDropdownOpen(false);
    setMobileDrawerOpen(false);
    desktopInputRef.current?.blur();
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    onSearchSubmit(searchQuery);
  };

  const hasQuery = searchQuery.trim().length > 0;
  const uniHits = searchResults?.universities || [];
  const courseHits = searchResults?.courses || [];
  const unitHits = searchResults?.units || [];
  const totalHits = searchResults?.counts?.total || 0;

  const pickUniversity = (uniId) => {
    setDropdownOpen(false);
    setMobileDrawerOpen(false);
    onSelectSearchUniversity?.(uniId);
  };

  const pickCourse = (course) => {
    setDropdownOpen(false);
    setMobileDrawerOpen(false);
    onSelectSearchCourse?.(course);
  };

  const pickUnit = (unit) => {
    setDropdownOpen(false);
    setMobileDrawerOpen(false);
    onSelectSearchUnit?.(unit);
  };

  const launchUnitDoc = (e, unitId, mode) => {
    e.stopPropagation();
    setDropdownOpen(false);
    setMobileDrawerOpen(false);
    onLaunchReplica?.({ unitId, mode, setLetter: 'A', purchased: false });
  };

  const renderSearchPopoverBody = (compact = false) => {
    if (!hasQuery) {
      return (
        <div className="search-popover-empty">
          <div className="search-popover-group-label">Popular Exam &amp; Course Searches</div>
          <div className="search-suggestion-chips">
            {POPULAR_SEARCHES.map((term) => (
              <button
                key={term}
                type="button"
                className="search-chip-btn"
                onClick={() => setSearchQuery(term)}
              >
                {term}
              </button>
            ))}
          </div>
          {!compact && (
            <div className="search-popover-shortcuts">
              <button type="button" className="search-shortcut-pill" onClick={() => { setDropdownOpen(false); goHomeSection('exam-finder-section'); }}>
                <Compass size={13} /> 3-Step Exam Finder
              </button>
              <button type="button" className="search-shortcut-pill" onClick={() => { setDropdownOpen(false); goTab('catalog'); }}>
                <BookOpen size={13} /> Full Course Catalog
              </button>
              <button type="button" className="search-shortcut-pill" onClick={() => { setDropdownOpen(false); goTab('replica'); }}>
                <CheckSquare size={13} /> Exam Engine
              </button>
            </div>
          )}
        </div>
      );
    }

    if (searchLoading && totalHits === 0) {
      return (
        <div className="search-popover-status">
          <Loader2 size={16} className="spin" />
          <span>Searching universities, courses, study guides &amp; exam units...</span>
        </div>
      );
    }

    if (!searchLoading && totalHits === 0) {
      return (
        <div className="search-popover-status">
          <span>No matching universities, courses, or exam units for &ldquo;{searchQuery}&rdquo;. Try a course code like <strong>NUR 155</strong>, <strong>NR 324</strong>, or topic like <strong>Preeclampsia</strong>.</span>
        </div>
      );
    }

    return (
      <>
        {uniHits.length > 0 && (
          <div className="search-popover-section">
            <div className="search-popover-group-label">
              Universities &amp; Boards ({searchResults?.counts?.universities || uniHits.length})
            </div>
            {uniHits.slice(0, compact ? 3 : 4).map((u) => (
              <button
                key={u.id}
                type="button"
                className="search-hit-row"
                onClick={() => pickUniversity(u.id)}
              >
                <span className="search-hit-dot" style={{ background: u.primary_color }} />
                <div className="search-hit-main">
                  <div className="search-hit-title">{u.name}</div>
                  <div className="search-hit-meta">
                    {(u.tracks || []).join(' / ')} &bull; {u.course_count} Courses &bull; {u.unit_count} Units
                  </div>
                </div>
                <span className="search-hit-action">Open <ArrowRight size={12} /></span>
              </button>
            ))}
          </div>
        )}

        {courseHits.length > 0 && (
          <div className="search-popover-section">
            <div className="search-popover-group-label">
              Courses &amp; Program Tracks ({searchResults?.counts?.courses || courseHits.length})
            </div>
            {courseHits.slice(0, compact ? 4 : 5).map((c) => (
              <button
                key={c.id}
                type="button"
                className="search-hit-row"
                onClick={() => pickCourse(c)}
              >
                <span
                  className="search-hit-code-badge"
                  style={{ background: c.primary_color }}
                >
                  {c.code}
                </span>
                <div className="search-hit-main">
                  <div className="search-hit-title">{c.title}</div>
                  <div className="search-hit-meta">
                    {c.university_short_name} &bull; {c.program_track} &bull; {c.unit_count} Exam Modules
                  </div>
                </div>
                <span className="search-hit-action">Select Course <ArrowRight size={12} /></span>
              </button>
            ))}
          </div>
        )}

        {unitHits.length > 0 && (
          <div className="search-popover-section">
            <div className="search-popover-group-label">
              Unit Modules, Study Guides &amp; Sets A–G ({searchResults?.counts?.units || unitHits.length})
            </div>
            {unitHits.slice(0, compact ? 4 : 6).map((unit) => (
              <div
                key={unit.id}
                role="button"
                tabIndex={0}
                className="search-hit-row search-hit-unit-row"
                onClick={() => pickUnit(unit)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    pickUnit(unit);
                  }
                }}
              >
                <div className="search-hit-main">
                  <div className="search-hit-title">{unit.course_code}: {unit.title}</div>
                  <div className="search-hit-meta">
                    {unit.university_short_name} &bull; {unit.program_track} &bull; {(unit.focus_tags || []).slice(0, 3).join(' • ') || unit.exam_type}
                  </div>
                  {!compact && (
                    <div className="search-hit-quick-btns">
                      <button
                        type="button"
                        className="search-mini-btn is-guide"
                        onClick={(e) => launchUnitDoc(e, unit.id, 'guide')}
                      >
                        <BookOpen size={11} /> Study Guide
                      </button>
                      <button
                        type="button"
                        className="search-mini-btn is-sets"
                        onClick={(e) => launchUnitDoc(e, unit.id, 'set')}
                      >
                        <Layers size={11} /> Sets A–G
                      </button>
                      <span className="search-mini-btn is-unlock">
                        <Eye size={11} /> Unlock Shelf
                      </span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="search-popover-footer">
          <button
            type="button"
            className="search-footer-submit"
            onClick={handleSearchForm}
          >
            <GraduationCap size={14} />
            <span>Show all {totalHits} matches on page</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </>
    );
  };

  return (
    <header className="site-header-wrap no-print">
      {/* ==================== DESKTOP & TABLET 2-ROW STICKY NAVBAR (>= 768px) ==================== */}
      <div className="desktop-two-row-nav">
        <div className="container desktop-nav-shell">
          {/* Broken Top-Left Logo Bay spanning both navbar rows cleanly */}
          <div className="nav-brand-bay">
            <button type="button" className="brand-logo" onClick={() => goTab('home')} aria-label="NursingExamGuides.com Home">
              <StackedEagleLogo surface="light" size="nav" />
            </button>
          </div>

          {/* Right Stack: Row 1 Utility Icons + Search above Row 2 Primary Navigation Strip */}
          <div className="nav-rows-stack">
            <div className="nav-row-1-strip">
              <div className="utility-icon-links" aria-label="Featured tools">
                <button type="button" className="utility-icon-btn" onClick={() => goHomeSection('all-schools-section')}>
                  <FileText size={17} className="utility-blue-icon" />
                  <span>Exam Blueprints</span>
                </button>

                <button type="button" className="utility-icon-btn" onClick={() => goHomeSection('exam-finder-section')}>
                  <span className="new-pill">NEW</span>
                  <BookOpen size={17} className="utility-blue-icon" />
                  <span>Study Guides</span>
                </button>

                <button type="button" className="utility-icon-btn" onClick={() => goTab('replica')}>
                  <span className="new-pill">NEW</span>
                  <CheckSquare size={17} className="utility-blue-icon" />
                  <span>SATA Drills</span>
                </button>

                <button type="button" className="utility-icon-btn" onClick={() => goTab('library')}>
                  <FileDown size={17} className="utility-blue-icon" />
                  <span>Online Library</span>
                </button>
              </div>

              <div className="nav-search-box" ref={desktopSearchRef}>
                <form className="nav-search-form" onSubmit={handleSearchForm}>
                  <input
                    ref={desktopInputRef}
                    type="text"
                    className="nav-search-input"
                    placeholder="Search university, course code, or unit..."
                    aria-label="Search university, course code, or unit"
                    value={searchQuery}
                    onFocus={() => setDropdownOpen(true)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        handleSearchForm(e);
                      }
                    }}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setDropdownOpen(true);
                    }}
                  />
                  {hasQuery && (
                    <button
                      type="button"
                      className="nav-search-clear"
                      aria-label="Clear search"
                      onClick={() => {
                        onClearSearch?.();
                        setDropdownOpen(true);
                      }}
                    >
                      <X size={13} />
                    </button>
                  )}
                  <button type="submit" className="nav-search-btn" aria-label="Submit search">
                    <Search size={15} />
                  </button>
                </form>

                {dropdownOpen && (
                  <div className="nav-search-dropdown" role="region" aria-label="Search suggestions and results">
                    {renderSearchPopoverBody(false)}
                  </div>
                )}
              </div>
            </div>

            <div className="nav-row-2-strip">
              <nav className="mint-nav-links" aria-label="Primary navigation">
                <button
                  type="button"
                  className={`mint-nav-link ${activeTab === 'home' ? 'active' : ''}`}
                  onClick={() => goHomeSection('all-schools-section')}
                >
                  Universities
                </button>
                <button
                  type="button"
                  className="mint-nav-link"
                  onClick={() => goHomeSection('exam-finder-section')}
                >
                  Study Guides
                </button>
                <button
                  type="button"
                  className="mint-nav-link"
                  onClick={() => goHomeSection('included-section')}
                >
                  Practice Sets A–G
                </button>
                <button
                  type="button"
                  className={`mint-nav-link ${activeTab === 'library' ? 'active' : ''}`}
                  onClick={() => goTab('library')}
                >
                  My Exam Library{libraryCount > 0 ? ` (${libraryCount})` : ''}
                </button>
                <button
                  type="button"
                  className="mint-nav-link"
                  onClick={() => goHomeSection('how-it-works-section')}
                >
                  How It Works
                </button>
              </nav>

              <div className="mint-nav-actions">
                <button
                  type="button"
                  className={`exam-engine-pill ${activeTab === 'replica' ? 'active' : ''}`}
                  onClick={() => goTab('replica')}
                >
                  EXAM ENGINE
                </button>
                <button type="button" className="mint-cart-btn" onClick={onOpenCart} aria-label="Open study cart">
                  <ShoppingCart size={16} />
                  <span>Cart</span>
                  <span className="mint-cart-badge">{cartCount}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ==================== MOBILE (< 768px) COMPACT APP-SHELL HEADER ==================== */}
      <div className="mobile-app-header">
        <div className="container mobile-app-header-inner">
          <button
            type="button"
            className="mobile-hamburger-btn"
            onClick={() => setMobileDrawerOpen(true)}
            aria-label="Open navigation drawer"
          >
            <Menu size={20} />
          </button>

          <button type="button" className="mobile-brand-btn" onClick={() => goTab('home')} aria-label="NursingExamGuides.com Home">
            <StackedEagleLogo surface="dark" size="mobile" />
          </button>

          <button
            type="button"
            className="mobile-cart-cta"
            onClick={onOpenCart}
            aria-label="Open study cart"
          >
            <ShoppingCart size={15} />
            <span>{cartCount}</span>
          </button>
        </div>
      </div>

      {/* ==================== MOBILE SLIDE-OVER NAVIGATION DRAWER ==================== */}
      {mobileDrawerOpen && (
        <div className="mobile-drawer-backdrop" onClick={() => setMobileDrawerOpen(false)}>
          <div className="mobile-slide-drawer" onClick={(e) => e.stopPropagation()}>
            <div className="mobile-drawer-head">
              <StackedEagleLogo surface="light" size="drawer" />
              <button
                type="button"
                className="mobile-drawer-close"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close navigation drawer"
              >
                <X size={18} />
              </button>
            </div>

            <form className="nav-search-form" style={{ width: '100%', marginBottom: hasQuery ? 8 : 14 }} onSubmit={handleSearchForm}>
              <input
                type="text"
                className="nav-search-input"
                placeholder="Search school, course code, or unit..."
                aria-label="Search school, course code, or unit"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {hasQuery && (
                <button
                  type="button"
                  className="nav-search-clear"
                  aria-label="Clear search"
                  onClick={() => onClearSearch?.()}
                >
                  <X size={13} />
                </button>
              )}
              <button type="submit" className="nav-search-btn" aria-label="Search">
                <Search size={15} />
              </button>
            </form>

            {hasQuery && (
              <div className="mobile-search-results-box">
                {renderSearchPopoverBody(true)}
              </div>
            )}

            <div className="mobile-drawer-ctas">
              <button type="button" className="rail-btn-emerald" onClick={() => goHomeSection('exam-finder-section')}>
                <Compass size={15} /> Find My Exam
              </button>
              <button type="button" className="rail-btn-outline" onClick={() => goTab('library')}>
                <Library size={15} /> My Exam Library ({libraryCount})
              </button>
            </div>

            <nav className="mobile-drawer-links" aria-label="Mobile navigation">
              <button type="button" className="mobile-drawer-link" onClick={() => goHomeSection('all-schools-section')}>
                <span>All Universities &amp; Boards</span> <ArrowRight size={14} />
              </button>
              <button type="button" className="mobile-drawer-link" onClick={() => goTab('catalog')}>
                <span>Full Course Catalog</span> <ArrowRight size={14} />
              </button>
              <button type="button" className="mobile-drawer-link" onClick={() => goTab('replica')}>
                <span>Exam Engine &amp; SATA Drills</span> <ArrowRight size={14} />
              </button>
              <button type="button" className="mobile-drawer-link" onClick={() => goHomeSection('included-section')}>
                <span>Study Guides &amp; Sets A–G</span> <ArrowRight size={14} />
              </button>
              <button type="button" className="mobile-drawer-link" onClick={() => goHomeSection('how-it-works-section')}>
                <span>How It Works</span> <ArrowRight size={14} />
              </button>
            </nav>

            <div style={{ marginTop: 16, borderTop: '1px solid #e2e8f0', paddingTop: 12 }}>
              <div style={{ fontSize: 11.5, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: 8 }}>
                Quick Jump: Nursing Schools
              </div>
              <div className="rail-uni-list" style={{ maxHeight: 210 }}>
                {universities.map((uni) => (
                  <button
                    type="button"
                    key={uni.id}
                    className="rail-uni-item"
                    onClick={() => {
                      setMobileDrawerOpen(false);
                      onQuickSelectUniversity(uni.id);
                    }}
                  >
                    <span className="rail-color-dot" style={{ background: uni.primary_color }} />
                    <span className="rail-uni-label">{uni.short_name}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
