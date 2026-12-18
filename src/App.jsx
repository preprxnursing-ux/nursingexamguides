import React, { useEffect, useState } from 'react';
import { FileText, Layers, Award, BookOpen, ShoppingCart, ArrowRight, X, Search } from 'lucide-react';
import { api } from './api.js';
import Navbar from './components/Navbar.jsx';
import LeftSidebarRail from './components/LeftSidebarRail.jsx';
import CascadingSelector from './components/CascadingSelector.jsx';
import SchoolsShowcase from './components/SchoolsShowcase.jsx';
import ReplicaExamViewer from './components/ReplicaExamViewer.jsx';
import CatalogPage from './components/CatalogPage.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import CheckoutModal from './components/CheckoutModal.jsx';
import MyLibraryPage from './components/MyLibraryPage.jsx';
import AdminCurriculumPage from './components/AdminCurriculumPage.jsx';
import StackedEagleLogo from './components/StackedEagleLogo.jsx';

export default function App() {
  const initialParams = new URLSearchParams(window.location.search);
  const initialTab = initialParams.get('tab') || (initialParams.get('checkout') === 'success' ? 'library' : 'home');

  const [activeTab, setActiveTab] = useState(initialTab); // 'home' | 'catalog' | 'replica' | 'library' | 'admin'
  const [universities, setUniversities] = useState([]);
  const [healthStats, setHealthStats] = useState(null);

  // Shared 3-Step Cascading Selector state
  const [selectedUniId, setSelectedUniId] = useState(initialParams.get('uni') || '');
  const [selectedCourseId, setSelectedCourseId] = useState(initialParams.get('course') || '');
  const [selectedUnitId, setSelectedUnitId] = useState(initialParams.get('unit') || '');

  // Unified Schools Showcase + Left Sidebar + Global Search state
  const [activeTrack, setActiveTrack] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [showcaseUniId, setShowcaseUniId] = useState(initialParams.get('uni') || '');
  const [showcaseCourseId, setShowcaseCourseId] = useState(initialParams.get('course') || '');
  const [showcaseUnitId, setShowcaseUnitId] = useState(initialParams.get('unit') || '');

  // Replica Engine active target
  const [replicaTarget, setReplicaTarget] = useState({
    unitId: 'galen-nur-170-u3',
    mode: 'set',
    setLetter: 'A',
    purchased: false
  });

  // Admin session state (gates Print / PDF / HTML Export + Admin Curriculum)
  const [adminToken, setAdminToken] = useState(() => {
    try {
      return sessionStorage.getItem('neg_admin_token') || '';
    } catch {
      return '';
    }
  });
  const [isAdmin, setIsAdmin] = useState(false);

  // Cart & Orders (persisted locally + synced with backend API)
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orders, setOrders] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('neg_orders_v1') || '[]');
    } catch {
      return [];
    }
  });
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    api.checkAdminSession(adminToken)
      .then((res) => {
        if (res.authenticated) {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
          if (adminToken) {
            setAdminToken('');
            try { sessionStorage.removeItem('neg_admin_token'); } catch { /* ignore */ }
          }
        }
      })
      .catch(() => setIsAdmin(false));
  }, [adminToken]);

  // Enforce non-admin print block body class and Ctrl+P / Cmd+P interception
  useEffect(() => {
    document.body.classList.toggle('no-student-print', !isAdmin);
    if (isAdmin) return undefined;

    const blockPrintShortcut = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'p') {
        e.preventDefault();
        e.stopPropagation();
        setToastMsg('Printing and downloading are disabled for NursingExamGuides.com study materials.');
        setTimeout(() => setToastMsg(''), 3500);
      }
    };
    window.addEventListener('keydown', blockPrintShortcut, true);
    return () => window.removeEventListener('keydown', blockPrintShortcut, true);
  }, [isAdmin]);

  const handleAdminLogin = async (passcode) => {
    const res = await api.adminLogin(passcode);
    try {
      sessionStorage.setItem('neg_admin_token', res.token);
    } catch {
      // ignore
    }
    setAdminToken(res.token);
    setIsAdmin(true);
    showToast('Admin session active.');
  };

  const handleAdminLogout = async () => {
    try {
      await api.adminLogout();
    } catch {
      // ignore network error on logout
    }
    try {
      sessionStorage.removeItem('neg_admin_token');
    } catch {
      // ignore
    }
    setAdminToken('');
    setIsAdmin(false);
    showToast('Signed out of Admin session.');
  };

  const loadCurriculum = async () => {
    const [unis, health] = await Promise.all([api.getUniversities(), api.getHealth()]);
    setUniversities(unis);
    setHealthStats(health.stats);
  };

  const refreshOrders = async () => {
    try {
      const serverOrders = await api.getOrders();
      setOrders((prevLocal) => {
        const mergedMap = new Map();
        for (const o of [...serverOrders, ...prevLocal]) {
          const key = o.order_number || o.id;
          if (!mergedMap.has(key)) mergedMap.set(key, o);
        }
        const merged = Array.from(mergedMap.values());
        try {
          localStorage.setItem('neg_orders_v1', JSON.stringify(merged));
        } catch {
          // ignore storage quota errors
        }
        return merged;
      });
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadCurriculum().catch(console.error);
    refreshOrders();
  }, []);

  // Debounced live catalog search across Universities, Courses, and Unit Exam Modules
  useEffect(() => {
    const q = searchQuery.trim();
    if (!q) {
      setSearchResults(null);
      setSearchLoading(false);
      return;
    }
    let cancelled = false;
    setSearchLoading(true);
    const timer = setTimeout(() => {
      api.searchCatalog(q, 18)
        .then((data) => {
          if (!cancelled) setSearchResults(data);
        })
        .catch(console.error)
        .finally(() => !cancelled && setSearchLoading(false));
    }, 140);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [searchQuery]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const scrollToSection = (sectionId) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAddToCart = (item) => {
    setCart((prev) => {
      if (prev.some((p) => p.sku === item.sku)) {
        return prev;
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setCartOpen(true);
    showToast(`Added ${item.title} to cart.`);
  };

  const handleAddBundleByUnitId = async (unitId) => {
    const data = await api.getUnitProducts(unitId);
    handleAddToCart({
      unitId: data.unit.id,
      universityName: data.university.name,
      courseCode: data.course.code,
      unitTitle: data.unit.title,
      ...data.products.masteryBundle
    });
  };

  const handleLaunchReplica = ({ unitId, mode = 'set', setLetter = 'A', purchased = false }) => {
    setReplicaTarget({ unitId, mode, setLetter, purchased });
    setActiveTab('replica');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickSelectUniversity = (uniId) => {
    setActiveTrack('ALL');
    setActiveTab('home');
    setShowcaseUniId(uniId);
    setShowcaseCourseId('');
    setShowcaseUnitId('');
    setSelectedUniId(uniId);
    setTimeout(() => {
      const target = document.getElementById(`school-drawer-${uniId}`) || document.getElementById('all-schools-section');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 90);
  };

  const handleSelectSearchUniversity = (uniId) => {
    setActiveTrack('ALL');
    setSelectedUniId(uniId);
    setSelectedCourseId('');
    setSelectedUnitId('');
    setShowcaseUniId(uniId);
    setShowcaseCourseId('');
    setShowcaseUnitId('');
    if (activeTab === 'catalog') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActiveTab('home');
    setTimeout(() => scrollToSection('exam-finder-section'), 80);
  };

  const handleSelectSearchCourse = (course) => {
    setActiveTrack('ALL');
    setSelectedUniId(course.university_id);
    setSelectedCourseId(course.id);
    setSelectedUnitId('');
    setShowcaseUniId(course.university_id);
    setShowcaseCourseId(course.id);
    setShowcaseUnitId('');
    if (activeTab === 'catalog') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActiveTab('home');
    setTimeout(() => scrollToSection('exam-finder-section'), 80);
  };

  const handleSelectSearchUnit = (unit) => {
    setActiveTrack('ALL');
    setSelectedUniId(unit.university_id);
    setSelectedCourseId(unit.course_id);
    setSelectedUnitId(unit.id);
    setShowcaseUniId(unit.university_id);
    setShowcaseCourseId(unit.course_id);
    setShowcaseUnitId(unit.id);
    if (activeTab === 'catalog') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setActiveTab('home');
    setTimeout(() => {
      const shelfEl = document.querySelector('#exam-finder-section .shelf-wrapper') || document.getElementById('exam-finder-section');
      if (shelfEl) shelfEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 220);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setSearchResults(null);
  };

  const handleSearchSubmit = (q) => {
    setSearchQuery(q);
    setActiveTrack('ALL');
    if (activeTab === 'catalog') return;
    setActiveTab('home');
    setTimeout(() => {
      const target = document.getElementById('search-results-section') || document.getElementById('all-schools-section');
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  const matchedUniversityIds = searchResults
    ? Array.from(new Set([
        ...(searchResults.universities || []).map((u) => u.id),
        ...(searchResults.courses || []).map((c) => c.university_id),
        ...(searchResults.units || []).map((u) => u.university_id)
      ]))
    : [];

  const libraryItemCount = orders.reduce((sum, o) => sum + (o.items?.length || 0), 0);

  return (
    <div className="app-root">
      {!isAdmin && (
        <div className="print-blocked-banner" aria-live="polite">
          Printing and downloading are disabled for NursingExamGuides.com study materials.
        </div>
      )}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cart.length}
        onOpenCart={() => setCartOpen(true)}
        libraryCount={libraryItemCount}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        searchResults={searchResults}
        searchLoading={searchLoading}
        onSearchSubmit={handleSearchSubmit}
        onClearSearch={handleClearSearch}
        onSelectSearchUniversity={handleSelectSearchUniversity}
        onSelectSearchCourse={handleSelectSearchCourse}
        onSelectSearchUnit={handleSelectSearchUnit}
        onLaunchReplica={handleLaunchReplica}
        onScrollToSection={scrollToSection}
        universities={universities}
        onQuickSelectUniversity={handleQuickSelectUniversity}
      />

      {toastMsg && !cartOpen && (
        <div className="toast-banner no-print">
          {toastMsg}
        </div>
      )}

      {/* ==================== HOME STOREFRONT ==================== */}
      {activeTab === 'home' && (
        <div className="home-grid-wrapper">
          {/* Full-bleed Changing Mint-Aqua Hero Backdrop */}
          <div className="hero-mint-backdrop" aria-hidden="true" />

          {/* Main Left Column Row 1: Hero Headline, Eagle Logo & 3D Exam Finder */}
          <section className="hero-blueprint-content">
            <div className="hero-top-row">
              <div className="hero-header">
                <h1 className="hero-title">
                  Pass Every Nursing Exam.
                  <span className="hero-title-sky">Study Your Exact Blueprint.</span>
                </h1>
                <p className="hero-lead">
                  Unit study guides &amp; practice Sets A–G across {healthStats?.universities || 13} U.S. nursing programs.
                </p>
              </div>

              <a
                href="/"
                className="hero-logo-link"
                aria-label="NursingExamGuides.com Home"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveTab('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                <StackedEagleLogo surface="light" size="hero" />
              </a>
            </div>

            <div id="exam-finder-section">
              <CascadingSelector
                universities={universities}
                selectedUniId={selectedUniId}
                setSelectedUniId={setSelectedUniId}
                selectedCourseId={selectedCourseId}
                setSelectedCourseId={setSelectedCourseId}
                selectedUnitId={selectedUnitId}
                setSelectedUnitId={setSelectedUnitId}
                onAddToCart={handleAddToCart}
                onLaunchReplica={handleLaunchReplica}
              />
            </div>
          </section>

          {/* Far-Right Edge Quick Navigator: starts directly below navbar */}
          <div className="home-rail-slot no-print">
            <LeftSidebarRail
              universities={universities}
              activeTrack={activeTrack}
              onSelectTrack={setActiveTrack}
              activeUniId={showcaseUniId}
              onQuickSelectUniversity={handleQuickSelectUniversity}
              onNavigateTab={setActiveTab}
              onScrollToSection={scrollToSection}
            />
          </div>

          {/* Main Left Column Row 2: Search Results, Schools Showcase & Supporting Sections */}
          <main className="main-content home-main-slot">
              {/* Live Search Results Panel wired to Navbar Searchbar */}
              {searchQuery.trim() && (
                <section id="search-results-section" className="global-search-panel">
                  <div className="global-search-head">
                    <div className="global-search-title-wrap">
                      <Search size={17} />
                      <div>
                        <h3>
                          Search Results for &ldquo;{searchQuery.trim()}&rdquo;
                        </h3>
                        <p>
                          {searchLoading
                            ? 'Searching 13 universities, 63+ courses, and 510+ exam modules...'
                            : `${searchResults?.counts?.total || 0} matches across ${searchResults?.counts?.universities || 0} institutions, ${searchResults?.counts?.courses || 0} courses, and ${searchResults?.counts?.units || 0} unit modules`}
                        </p>
                      </div>
                    </div>
                    <button type="button" className="btn-outline btn-xs" onClick={handleClearSearch}>
                      <X size={13} /> Clear Search
                    </button>
                  </div>

                  {!searchLoading && searchResults?.counts?.total === 0 && (
                    <div className="global-search-empty">
                      No exact matches found for &ldquo;{searchQuery.trim()}&rdquo;. Try searching a school name (<strong>Galen</strong>, <strong>Chamberlain</strong>), course code (<strong>NUR 155</strong>, <strong>NR 324</strong>), or clinical topic (<strong>Preeclampsia</strong>, <strong>DKA</strong>, <strong>Pharmacology</strong>).
                    </div>
                  )}

                  {searchResults?.courses?.length > 0 && (
                    <div className="global-search-block">
                      <div className="global-search-sublabel">Matching Courses ({searchResults.counts.courses})</div>
                      <div className="global-search-course-chips">
                        {searchResults.courses.slice(0, 8).map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            className="global-search-course-chip"
                            onClick={() => handleSelectSearchCourse(c)}
                          >
                            <span className="chip-code" style={{ background: c.primary_color }}>{c.code}</span>
                            <span className="chip-text">{c.title}</span>
                            <span className="chip-uni">{c.university_short_name} &bull; {c.program_track}</span>
                            <ArrowRight size={13} />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {searchResults?.units?.length > 0 && (
                    <div className="global-search-block">
                      <div className="global-search-sublabel">Matching Unit Exam Modules, Study Guides &amp; Sets A–G ({searchResults.counts.units})</div>
                      <div className="global-search-grid">
                        {searchResults.units.slice(0, 6).map((unit) => (
                          <div key={unit.id} className="global-search-unit-card">
                            <div className="global-search-unit-badge" style={{ color: unit.primary_color }}>
                              {unit.university_short_name} &bull; {unit.course_code} ({unit.program_track})
                            </div>
                            <h4>{unit.title}</h4>
                            <p className="global-search-domain">
                              {(unit.focus_tags || []).slice(0, 3).join(' • ') || unit.exam_type}
                            </p>
                            <div className="global-search-unit-actions">
                              <button
                                type="button"
                                className="btn-primary btn-xs"
                                onClick={() => handleSelectSearchUnit(unit)}
                              >
                                Unlock in Finder
                              </button>
                              <button
                                type="button"
                                className="btn-outline btn-xs"
                                onClick={() => handleLaunchReplica({ unitId: unit.id, mode: 'guide', setLetter: 'A', purchased: false })}
                              >
                                <BookOpen size={12} /> Study Guide
                              </button>
                              <button
                                type="button"
                                className="btn-outline btn-xs"
                                onClick={() => handleLaunchReplica({ unitId: unit.id, mode: 'set', setLetter: 'A', purchased: false })}
                              >
                                <Layers size={12} /> Sets A–G
                              </button>
                              <button
                                type="button"
                                className="btn-outline btn-xs"
                                onClick={() => handleAddBundleByUnitId(unit.id)}
                              >
                                <ShoppingCart size={12} /> Bundle
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              )}

              {/* Unified "All Nursing Schools Together" Section */}
              <SchoolsShowcase
                universities={universities}
                activeTrack={activeTrack}
                onSelectTrack={setActiveTrack}
                searchQuery={searchQuery}
                matchedUniversityIds={matchedUniversityIds}
                requestedCourseId={showcaseCourseId}
                requestedUnitId={showcaseUnitId}
                activeUniId={showcaseUniId}
                onSelectUniversity={setShowcaseUniId}
                onAddToCart={handleAddToCart}
                onLaunchReplica={handleLaunchReplica}
              />

              {/* What's Included in Every Unit Pack */}
              <section id="included-section" className="supporting-section">
                <div className="section-heading">
                  <div>
                    <h2>What&apos;s Included in Every Unit Pack</h2>
                    <p>Every guide and practice set mirrors your university&apos;s exam format with yellow-highlighted lab values, vital signs, and medication hold parameters.</p>
                  </div>
                </div>

                <div className="included-grid">
                  <div className="included-card">
                    <span className="product-pill"><FileText size={12} /> Study Guides</span>
                    <h3>Blended Unit Master Study Guides</h3>
                    <p>
                      High-yield system pathophysiology paired with medication hold limits, clinical comparison matrices, and bedside priority algorithms.
                    </p>
                  </div>

                  <div className="included-card">
                    <span className="product-pill"><Layers size={12} /> Sets A–G with Audits</span>
                    <h3>Post-Exam Analysis Sets (25 Qs / Set)</h3>
                    <p>
                      Includes 5–6 SATA items per set plus a shaded Distractor Audit Box explaining the correct answer and why every wrong option is unsafe or premature.
                    </p>
                  </div>

                  <div className="included-card">
                    <span className="product-pill"><Award size={12} /> 24/7 Online Access</span>
                    <h3>24/7 Interactive Online Library</h3>
                    <p>
                      Access your blended study guides, timed practice sets A–G, and distractor audits anytime on desktop, tablet, or mobile.
                    </p>
                  </div>
                </div>
              </section>

              {/* Simple 3-Step How It Works Strip */}
              <section id="how-it-works-section" className="supporting-section">
                <div className="how-it-works-panel">
                  <div className="section-heading" style={{ marginBottom: 20 }}>
                    <div>
                      <h2>How It Works</h2>
                      <p>Move from syllabus unit to proctored-exam confidence in three straightforward steps.</p>
                    </div>
                  </div>

                  <div className="how-grid">
                    <div className="how-step">
                      <span className="how-num">1</span>
                      <h3>Choose Your University &amp; Unit</h3>
                      <p>Click your nursing school card or use the 3-step selector to open your exact course code and unit exam module.</p>
                    </div>
                    <div className="how-step">
                      <span className="how-num">2</span>
                      <h3>Review Guides &amp; Take Sets A–G</h3>
                      <p>Study the Blended Master Guide, then drill 25-question Sets A–G in Study Audit or timed Sitting Simulator mode.</p>
                    </div>
                    <div className="how-step">
                      <span className="how-num">3</span>
                      <h3>Audit Distractors &amp; Track Mastery</h3>
                      <p>Master every distractor trap using the 4-part rationale box and save your exam scores online across any device.</p>
                    </div>
                  </div>
                </div>
              </section>
            </main>
        </div>
      )}

      {/* ==================== CATALOG PAGE ==================== */}
      {activeTab === 'catalog' && (
        <CatalogPage
          universities={universities}
          selectedUniId={selectedUniId}
          setSelectedUniId={setSelectedUniId}
          selectedCourseId={selectedCourseId}
          setSelectedCourseId={setSelectedCourseId}
          selectedUnitId={selectedUnitId}
          setSelectedUnitId={setSelectedUnitId}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          searchResults={searchResults}
          onAddToCart={handleAddToCart}
          onLaunchReplica={handleLaunchReplica}
        />
      )}

      {/* ==================== REPLICA EXAM ENGINE ==================== */}
      {activeTab === 'replica' && (
        <ReplicaExamViewer
          unitId={replicaTarget.unitId}
          initialMode={replicaTarget.mode}
          initialSetLetter={replicaTarget.setLetter}
          isPurchased={replicaTarget.purchased}
          isAdmin={isAdmin}
          adminToken={adminToken}
          onAddBundleToCart={handleAddBundleByUnitId}
        />
      )}

      {/* ==================== MY EXAM LIBRARY ==================== */}
      {activeTab === 'library' && (
        <MyLibraryPage
          orders={orders}
          onRefreshOrders={refreshOrders}
          onLaunchReplica={handleLaunchReplica}
        />
      )}

      {/* ==================== ADMIN CURRICULUM MANAGER ==================== */}
      {activeTab === 'admin' && (
        <AdminCurriculumPage
          universities={universities}
          onCurriculumChanged={loadCurriculum}
          isAdmin={isAdmin}
          onAdminLogin={handleAdminLogin}
          onAdminLogout={handleAdminLogout}
          onOpenAdminExportStudio={() => {
            setActiveTab('replica');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}

      {/* ==================== MINT-ACCENTED (#DDF5F0) STRUCTURED FOOTER ==================== */}
      <footer id="site-footer" className="mint-footer no-print">
        <div className="container">
          <div className="mint-footer-grid">
            <div>
              <div className="footer-brand-row">
                <a
                  href="/"
                  className="footer-brand-link"
                  aria-label="NursingExamGuides.com Home"
                  onClick={(e) => {
                    e.preventDefault();
                    setActiveTab('home');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                >
                  <StackedEagleLogo surface="light" size="footerLeft" />
                </a>
              </div>
              <p className="footer-summary">
                Blended Nursing Study Guides and Post-Examination Analysis Review Sets built for PN, ADN/ASN, BSN, MSN/NP, ATI, HESI, and NCLEX sitting exams.
              </p>
            </div>

            <div>
              <div className="footer-col-title">Quick Links</div>
              <div className="footer-links-list">
                <button type="button" onClick={() => { setActiveTab('home'); setTimeout(() => scrollToSection('all-schools-section'), 60); }}>
                  All Universities &amp; Boards
                </button>
                <button type="button" onClick={() => { setActiveTab('home'); setTimeout(() => scrollToSection('exam-finder-section'), 60); }}>
                  3-Step Exam Finder
                </button>
                <button type="button" onClick={() => { setActiveTab('replica'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                  Exam Engine
                </button>
                <button type="button" onClick={() => { setActiveTab('library'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                  My Exam Library
                </button>
              </div>
            </div>

            <div>
              <div className="footer-col-title">Student Support &amp; Promos</div>
              <p className="footer-meta-line">
                Email: <strong>support@nursingexamguides.com</strong>
              </p>
              <p className="footer-meta-line">
                Promo Codes: <strong>NCLEX15</strong> (15% off) &bull; <strong>BUNDLE20</strong> (20% off)
              </p>
            </div>
          </div>

          <div className="mint-footer-bottom">
            <div className="footer-bottom-meta">
              <span>&copy; {new Date().getFullYear()} NursingExamGuides.com. All rights reserved.</span>
              <button
                type="button"
                className="footer-admin-link"
                onClick={() => { setActiveTab('admin'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              >
                Curriculum Admin
              </button>
            </div>

            <a
              href="/"
              className="footer-corner-logo-link"
              aria-label="NursingExamGuides.com Home"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab('home');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <StackedEagleLogo surface="light" size="footerCorner" />
            </a>
          </div>
        </div>
      </footer>

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        onRemove={(sku) => setCart((prev) => prev.filter((i) => i.sku !== sku))}
        onClear={() => setCart([])}
        onCheckout={() => { setCartOpen(false); setCheckoutOpen(true); }}
      />

      <CheckoutModal
        open={checkoutOpen}
        onClose={(goToLibrary) => {
          setCheckoutOpen(false);
          if (goToLibrary === true) setActiveTab('library');
        }}
        cart={cart}
        onOrderComplete={(newOrder) => {
          setCart([]);
          if (newOrder) {
            const normalizedOrder = {
              id: newOrder.id,
              order_number: newOrder.orderNumber,
              customer_name: newOrder.customerName,
              customer_email: newOrder.customerEmail,
              cohort_label: newOrder.cohortLabel,
              total: newOrder.total,
              created_at: newOrder.createdAt,
              items: newOrder.items || []
            };
            setOrders((prev) => {
              const next = [normalizedOrder, ...prev.filter((o) => (o.order_number || o.id) !== normalizedOrder.order_number)];
              try {
                localStorage.setItem('neg_orders_v1', JSON.stringify(next));
              } catch {
                // ignore
              }
              return next;
            });
          }
          refreshOrders();
        }}
      />
    </div>
  );
}
