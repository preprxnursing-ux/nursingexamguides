import React, { useState } from 'react';
import { Home, BookOpen, FileCheck2, Library, ShoppingCart, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'catalog', label: 'Catalog', icon: BookOpen },
  { id: 'replica', label: 'Exam Engine', icon: FileCheck2 },
  { id: 'library', label: 'My Library', icon: Library }
];

export default function Navbar({ activeTab, setActiveTab, cartCount, onOpenCart, libraryCount }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    setMobileOpen(false);
  };

  return (
    <div className="no-print">
      <div className="top-promo-bar">
        <div className="container top-promo-inner">
          <span>
            Promo: <strong>NCLEX15</strong> (15% off) &bull; <strong>BUNDLE20</strong> (20% off)
          </span>
        </div>
      </div>

      <header className="navbar">
        <div className="container navbar-inner">
          <button className="brand-logo" onClick={() => handleSelectTab('home')}>
            <span className="brand-mark">NEG</span>
            <span>
              <span className="brand-name">NursingExamGuides.com</span>
              <span className="brand-tag">Proctored Exam Study Guides</span>
            </span>
          </button>

          <nav className="nav-links" aria-label="Main navigation">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                className={`nav-btn ${activeTab === id ? 'active' : ''}`}
                onClick={() => handleSelectTab(id)}
              >
                <Icon size={15} />
                {label}
                {id === 'library' && libraryCount > 0 ? ` (${libraryCount})` : ''}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <button className="cart-btn" onClick={onOpenCart} aria-label="Open study cart">
              <ShoppingCart size={15} />
              Cart
              <span className="cart-badge">{cartCount}</span>
            </button>

            <button
              className="mobile-menu-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        <div className={`mobile-nav-drawer ${mobileOpen ? 'open' : ''}`}>
          <div className="container mobile-nav-list">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                className={`nav-btn ${activeTab === id ? 'active' : ''}`}
                onClick={() => handleSelectTab(id)}
              >
                <Icon size={16} />
                {label}
                {id === 'library' && libraryCount > 0 ? ` (${libraryCount})` : ''}
              </button>
            ))}
          </div>
        </div>
      </header>
    </div>
  );
}
