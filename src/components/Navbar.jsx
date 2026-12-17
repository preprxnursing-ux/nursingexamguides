import React from 'react';
import { BookOpen, GraduationCap, ShoppingCart, Library, Settings, FileCheck2, Mail } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, cartCount, onOpenCart, libraryCount }) {
  return (
    <div className="no-print">
      <div className="top-announce">
        <div className="container top-announce-inner">
          <span>
            Authentic U.S. Nursing School Replica Sitting Exams &bull; Blended Study Guides + Sets A–G (25 Qs / 5–6 SATA)
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 14 }}>
            <span>Promo Codes: <strong>NCLEX15</strong> (15% off) &bull; <strong>BUNDLE20</strong> (20% off)</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Mail size={13} /> support@nursingexamguides.com
            </span>
          </span>
        </div>
      </div>

      <header className="navbar">
        <div className="container navbar-inner">
          <button className="brand-logo" onClick={() => setActiveTab('home')}>
            <span className="brand-mark">NEG</span>
            <span>
              <span className="brand-name">NursingExamGuides.com</span>
              <span className="brand-tag">Proctored Exam Blueprints &amp; Distractor Audits</span>
            </span>
          </button>

          <nav className="nav-links">
            <button
              className={`nav-btn ${activeTab === 'home' ? 'active' : ''}`}
              onClick={() => setActiveTab('home')}
            >
              <GraduationCap size={16} /> Storefront
            </button>
            <button
              className={`nav-btn ${activeTab === 'catalog' ? 'active' : ''}`}
              onClick={() => setActiveTab('catalog')}
            >
              <BookOpen size={16} /> University Catalog
            </button>
            <button
              className={`nav-btn ${activeTab === 'replica' ? 'active' : ''}`}
              onClick={() => setActiveTab('replica')}
            >
              <FileCheck2 size={16} /> Replica Exam Engine
            </button>
            <button
              className={`nav-btn ${activeTab === 'library' ? 'active' : ''}`}
              onClick={() => setActiveTab('library')}
            >
              <Library size={16} /> My Exam Library {libraryCount > 0 ? `(${libraryCount})` : ''}
            </button>
            <button
              className={`nav-btn ${activeTab === 'admin' ? 'active' : ''}`}
              onClick={() => setActiveTab('admin')}
            >
              <Settings size={16} /> Admin Curriculum
            </button>
          </nav>

          <button className="cart-btn" onClick={onOpenCart}>
            <ShoppingCart size={16} />
            Cart
            <span className="cart-badge">{cartCount}</span>
          </button>
        </div>
      </header>
    </div>
  );
}
