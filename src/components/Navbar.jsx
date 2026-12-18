import React, { useState } from 'react';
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
  Library
} from 'lucide-react';

export default function Navbar({
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
  libraryCount,
  searchQuery,
  setSearchQuery,
  onSearchSubmit,
  onScrollToSection,
  universities = [],
  onQuickSelectUniversity
}) {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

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
    e.preventDefault();
    setMobileDrawerOpen(false);
    onSearchSubmit(searchQuery);
  };

  return (
    <header className="site-header-wrap no-print">
      {/* ==================== DESKTOP & TABLET 2-ROW STICKY NAVBAR (>= 768px) ==================== */}
      <div className="desktop-two-row-nav">
        {/* Row 1: Top Utility Bar (~60px) */}
        <div className="nav-row-1">
          <div className="container nav-row-1-inner">
            <button type="button" className="brand-logo" onClick={() => goTab('home')}>
              <img
                src="/favicon.png"
                alt="NursingExamGuides.com Eagle Logo"
                className="brand-eagle-img"
              />
              <span>
                <span className="brand-name">Nursing<span className="brand-exam-span">Exam</span>Guides.com</span>
                <span className="brand-tag">U.S. Proctored Sitting Exam Prep</span>
              </span>
            </button>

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

            <form className="nav-search-form" onSubmit={handleSearchForm}>
              <input
                type="search"
                className="nav-search-input"
                placeholder="Search university, course code, or unit..."
                aria-label="Search university, course code, or unit"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="nav-search-btn" aria-label="Submit search">
                <Search size={15} />
              </button>
            </form>
          </div>
        </div>

        {/* Row 2: Mint-Aqua (#DDF5F0) Primary Navigation Strip */}
        <div className="nav-row-2">
          <div className="container nav-row-2-inner">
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

          <button type="button" className="mobile-brand-btn" onClick={() => goTab('home')}>
            <img
              src="/favicon.png"
              alt="NursingExamGuides.com Eagle Logo"
              className="mobile-eagle-img"
            />
            <span className="mobile-brand-text">NursingExamGuides.com</span>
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
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontWeight: 800, color: '#090D16', fontSize: 15 }}>
                <img src="/favicon.png" alt="NursingExamGuides.com" style={{ height: 28, width: 'auto' }} />
                <span>Nursing<span className="brand-exam-span">Exam</span>Guides.com</span>
              </span>
              <button
                type="button"
                className="mobile-drawer-close"
                onClick={() => setMobileDrawerOpen(false)}
                aria-label="Close navigation drawer"
              >
                <X size={18} />
              </button>
            </div>

            <form className="nav-search-form" style={{ width: '100%', marginBottom: 14 }} onSubmit={handleSearchForm}>
              <input
                type="search"
                className="nav-search-input"
                placeholder="Search school or course..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button type="submit" className="nav-search-btn" aria-label="Search">
                <Search size={15} />
              </button>
            </form>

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
