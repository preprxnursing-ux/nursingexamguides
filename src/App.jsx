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
                  <ShieldCheck size={14} /> Tailored to U.S. Nursing Proctored Sitting Exams
                </span>
                <h1 className="hero-title">
                  Train Inside Your Exact University&apos;s Sitting-Exam Blueprint Before Test Day.
                </h1>
                <p className="hero-lead">
                  Pick your school, course, and upcoming unit exam to unlock tailored study guides and practice sets. Every guide and question mirrors your proctored exam format with step-by-step clinical rationales.
                </p>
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

              {/* Slim Aligned Trust Strip */}
              <div className="trust-strip">
                <div className="trust-item">
                  <strong>{healthStats?.universities || 13}</strong>
                  <span>Universities &amp; Exam Boards</span>
                </div>
                <div className="trust-item">
                  <strong>{healthStats?.courses || 63}+</strong>
                  <span>PN, ADN, BSN &amp; MSN/NP Courses</span>
                </div>
                <div className="trust-item">
                  <strong>{healthStats?.units || 510}+</strong>
                  <span>Granular Unit Exam Modules</span>
                </div>
              </div>
            </div>
          </section>

          {/* School-Specific Exam Blueprints Showcase */}
          <section className="container page-section">
            <div className="section-heading">
              <div>
                <h2>School-Specific Sitting-Exam Templates</h2>
                <p>Every study guide and practice set mirrors your university&apos;s exam format with yellow-highlighted lab values, vital signs, and medication hold parameters.</p>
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
                    <div style={{ fontSize: 11, opacity: 0.88, marginBottom: 4 }}>
                      {uni.course_count} Courses &bull; {uni.unit_count} Unit Modules
                    </div>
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
                      Preview {uni.short_name} Exam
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
                    Every question includes the Correct Answer, Why This Comes First, Option-by-Option Distractor Trap Analysis, and a concise Unit Mastery Rule.
                  </p>
                </div>
              </div>

              <div className="product-card">
                <div>
                  <span className="product-pill"><Award size={12} /> Clean, Print-Ready PDFs</span>
                  <h3 className="product-title">Clean, Print-Ready PDFs</h3>
                  <p className="product-desc">
                    Formatted so questions and rationales never split awkwardly across pages—ready to print or save as standalone study packets.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 3-Step How It Works Strip */}
          <section className="container page-section" style={{ paddingTop: 12 }}>
            <div className="how-it-works-panel">
              <div className="section-heading" style={{ marginBottom: 22 }}>
                <div>
                  <h2>How It Works</h2>
                  <p>Go from your syllabus unit to proctored-exam readiness in three steps.</p>
                </div>
              </div>

              <div className="how-grid">
                <div className="how-step">
                  <span className="how-num">1</span>
                  <h3>Pick Your Exam</h3>
                  <p>Select your university, course code, and unit module in the 3-step selector to unlock your exact exam shelf.</p>
                </div>
                <div className="how-step">
                  <span className="how-num">2</span>
                  <h3>Study &amp; Practice</h3>
                  <p>Review the Blended Master Study Guide and test yourself across 25-question Sets A–G with SATA items.</p>
                </div>
                <div className="how-step">
                  <span className="how-num">3</span>
                  <h3>Master Every Distractor</h3>
                  <p>Audit why every wrong option is unsafe or premature, then export clean, print-ready PDFs for final review.</p>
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
      <footer className="no-print" style={{ background: '#071930', color: '#cbd5e1', padding: '32px 0', marginTop: 40 }}>
        <div className="container footer-inner">
          <div>
            <strong style={{ color: '#fff' }}>NursingExamGuides.com</strong> &mdash; Blended Nursing Study Guides &amp; Post-Examination Analysis Review Sets
          </div>
          <div className="footer-right">
            <span>Support: <strong style={{ color: '#fde68a' }}>support@nursingexamguides.com</strong></span>
            <button
              type="button"
              className="footer-admin-link"
              onClick={() => { setActiveTab('admin'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            >
              Curriculum Admin
            </button>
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
