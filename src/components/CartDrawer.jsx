import React from 'react';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

export default function CartDrawer({ open, onClose, cart, onRemove, onClear, onCheckout }) {
  if (!open) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="drawer-backdrop no-print" onClick={onClose}>
      <div className="drawer-panel" onClick={(e) => e.stopPropagation()}>
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <h2 style={{ margin: 0, fontSize: 18, color: '#090D16', display: 'flex', alignItems: 'center', gap: 8 }}>
              <ShoppingBag size={18} color="#1D63ED" /> Your Study Cart ({cart.length})
            </h2>
            <button className="btn-secondary" style={{ padding: '6px 10px' }} onClick={onClose}>
              <X size={16} />
            </button>
          </div>

          {cart.length === 0 ? (
            <div style={{ padding: '40px 10px', textAlign: 'center', color: '#4A5A75' }}>
              Your cart is empty. Use the 3-Step Cascading Selector to add Blended Study Guides, Sets A–G, or Complete Unit Mastery Bundles.
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 10 }}>
              {cart.map((item) => (
                <div
                  key={item.sku}
                  style={{
                    border: '1px solid #B7D2FA',
                    borderRadius: 10,
                    padding: 12,
                    background: '#EEF5FF'
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 700, color: '#1249B8', textTransform: 'uppercase' }}>
                    {item.universityName} &bull; {item.courseCode}
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 13.5, margin: '3px 0', color: '#090D16' }}>{item.title}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 }}>
                    <span style={{ fontWeight: 800, color: '#090D16' }}>${item.price.toFixed(2)}</span>
                    <button
                      className="btn-secondary"
                      style={{ padding: '4px 8px', fontSize: 12, color: '#b91c1c' }}
                      onClick={() => onRemove(item.sku)}
                    >
                      <Trash2 size={13} /> Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {cart.length > 0 && (
          <div style={{ borderTop: '1px solid #cbd5e1', paddingTop: 14, marginTop: 18 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 800, marginBottom: 12 }}>
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <button className="btn-gold" style={{ width: '100%', padding: '12px', fontSize: 14 }} onClick={onCheckout}>
              Proceed to Instant Checkout <ArrowRight size={15} />
            </button>
            <button
              className="btn-secondary"
              style={{ width: '100%', marginTop: 8 }}
              onClick={onClear}
            >
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
