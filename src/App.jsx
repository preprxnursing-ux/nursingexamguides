import React, { useEffect, useState } from 'react';
import { ShieldCheck, Sparkles, FileText, Layers, Award, ArrowRight, CheckCircle2 } from 'lucide-react';
import { api } from './api.js';
import Navbar from './components/Navbar.jsx';
import CascadingSelector from './components/CascadingSelector.jsx';
import ReplicaExamViewer from './components/ReplicaExamViewer.jsx';
import CatalogPage from './components/CatalogPage.jsx';
import CartDrawer from './components/CartDrawer.jsx';
import CheckoutModal from './components/CheckoutModal.jsx';
import MyLibraryPage from './components/MyLibraryPage.jsx';
import AdminCurriculumPage from './components/AdminCurriculumPage.jsx';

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

  // Replica Engine active target
  const [replicaTarget, setReplicaTarget] = useState({
    unitId: 'galen-nur-170-u3',
    mode: 'set',
    setLetter: 'A',
    purchased: false
  });

  // Cart & Orders
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orders, setOrders] = useState([]);
  const [toastMsg, setToastMsg] = useState('');

  const loadCurriculum = async () => {
    const [unis, health] = await Promise.all([api.getUniversities(), api.getHealth()]);
    setUniversities(unis);
    setHealthStats(health.stats);
  };

  const refreshOrders = async () => {
    try {
      const data = await api.getOrders();
      setOrders(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadCurriculum().catch(console.error);
    refreshOrders();
  }, []);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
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

  const handleQuickSchoolReplica = async (uniId) => {
    const courses = await api.getCourses(uniId);
    if (courses.length > 0) {
      const units = await api.getUnits(courses[0].id);
      if (units.length > 0) {
        setSelectedUniId(uniId);
        setSelectedCourseId(courses[0].id);
        setSelectedUnitId(units[0].id);
        handleLaunchReplica({ unitId: units[0].id, mode: 'set', setLetter: 'A' });
      }
    }
  };

  const libraryItemCount = orders.reduce((sum, o) => sum + (o.items?.length || 0), 0);

  return (
    <div>
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={cart.length}
        onOpenCart={() => setCartOpen(true)}
        libraryCount={libraryItemCount}
      />

      {toastMsg && !cartOpen && (
        <div
          className="no-print"
          style={{
            position: 'fixed',
            bottom: 20,
            left: 20,
            zIndex: 80,
            background: '#0b2545',
            color: '#fff',
            padding: '10px 16px',
            borderRadius: 10,
            fontWeight: 700,
            fontSize: 13,
            boxShadow: '0 8px 24px rgba(0,0,0,0.2)'
          }}
        >
          {toastMsg}
        </div>
      )}

      {/* ==================== HOME STOREFRONT ==================== */}
      {activeTab === 'home' && (
        <>
          <section className="hero-section">
            <div className="container">
              <div className="hero-header">
                <span className="hero-eyebrow">
                  <ShieldCheck size={14} /> U.S. Nursing School Replica Sitting Exams &amp; Study Guides
                </span>
                <h1 className="hero-title">
                  Train Inside Your Exact University&apos;s Sitting-Exam Blueprint Before Test Day.
                </h1>
                <p className="hero-lead">
                  Blended Unit Master Study Guides and 7 Post-Examination Analysis Review Sets (Sets A–G, 25 questions &amp; 5–6 SATA items per set) styled inside authentic school-specific proctored exam templates.
                </p>
                <div className="hero-stats-inline">
                  <span><strong>{healthStats?.universities || 13}</strong> Nursing Universities &amp; Exam Boards</span>
                  <span><strong>{healthStats?.courses || 63}</strong> PN, ADN, BSN &amp; MSN/NP Courses</span>
                  <span><strong>{healthStats?.units || 510}</strong> Granular Unit Exam Modules</span>
                </div>
              </div>

              {/* 3-Step Cascading Dropdown Selector Right in the Hero */}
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

          {/* School-Specific Replica Exam Showcase */}
          <section className="container page-section">
            <div className="section-heading">
              <div>
                <h2>School-Specific Replica Exam Templates</h2>
                <p>Each study guide and practice set renders in an authentic institutional template with yellow-highlighted clinical cues and zero disclaimers.</p>
              </div>
              <button className="btn-secondary" onClick={() => setActiveTab('catalog')}>
                Browse All {universities.length} Institutions <ArrowRight size={14} />
              </button>
            </div>

            <div className="uni-grid">
              {universities.slice(0, 4).map((uni) => (
                <div key={uni.id} className="uni-card">
                  <div
                    className="uni-card-top"
                    style={{
                      background: uni.primary_color,
                      borderBottom: `4px solid ${uni.accent_color}`
                    }}
                  >
                    <h3 style={{ margin: 0, fontSize: 17 }}>{uni.name}</h3>
                  </div>
                  <div className="uni-card-body">
                    <div>
                      <p style={{ margin: '0 0 10px', color: '#334155', fontSize: 13 }}>{uni.rubric_title}</p>
                      <div className="track-chips">
                        {uni.tracks.map((t) => <span key={t} className="track-chip">{t}</span>)}
                      </div>
                    </div>
                    <button
                      className="btn-primary"
                      style={{ width: '100%', background: uni.primary_color }}
                      onClick={() => handleQuickSchoolReplica(uni.id)}
                    >
                      Launch {uni.short_name} Replica
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 3-Pillar Feature Strip */}
          <section className="container page-section">
            <div className="section-heading">
              <div>
                <h2>Built for Proctored Sitting-Exam Mastery</h2>
                <p>Every resource pairs clinical pathophysiology with option-by-option distractor analysis.</p>
              </div>
            </div>

            <div className="shelf-grid">
              <div className="product-card">
                <div>
                  <span className="product-pill"><FileText size={12} /> Blended Study Guides</span>
                  <h3 className="product-title">Pathophysiology, Hold Limits &amp; Priority Algorithms</h3>
                  <p className="product-desc">
                    Each Blended Unit Master Study Guide pairs system pathophysiology with medication hold parameters, comparison tables, and yellow-highlighted clinical cues.
                  </p>
                </div>
              </div>

              <div className="product-card">
                <div>
                  <span className="product-pill"><Layers size={12} /> Sets A–G (175 Qs / Unit)</span>
                  <h3 className="product-title">4-Part Post-Examination Distractor Audit Box</h3>
                  <p className="product-desc">
                    Every question includes Correct Answer, Why This Comes First, Option-by-Option Distractor Trap Analysis, and a concise Unit Mastery Rule.
                  </p>
                </div>
              </div>

              <div className="product-card">
                <div>
                  <span className="product-pill"><Award size={12} /> Print-Perfect PDF Export</span>
                  <h3 className="product-title">Clean Page Breaks Without Mid-Question Splits</h3>
                  <p className="product-desc">
                    Print to PDF or download standalone replica HTML directly from the Exam Engine with strict card integrity and zero filler.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </>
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
        />
      )}

      {/* Footer */}
      <footer className="no-print" style={{ background: '#071930', color: '#cbd5e1', padding: '32px 0', marginTop: 32 }}>
        <div className="container" style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16, fontSize: 13.5 }}>
          <div>
            <strong style={{ color: '#fff' }}>NursingExamGuides.com</strong> &mdash; Blended Nursing Study Guides &amp; Post-Examination Analysis Review Sets
          </div>
          <div>
            Support: <strong style={{ color: '#fde68a' }}>support@nursingexamguides.com</strong> &bull; Promo Codes: <strong>NCLEX15</strong> &bull; <strong>BUNDLE20</strong>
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
        onOrderComplete={() => {
          setCart([]);
          refreshOrders();
        }}
      />
    </div>
  );
}
