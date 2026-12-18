import React, { useState } from 'react';
import { X, CheckCircle2, Tag, Lock } from 'lucide-react';
import { api } from '../api.js';

export default function CheckoutModal({ open, onClose, cart, onOrderComplete }) {
  const [customerName, setCustomerName] = useState('Jordan Taylor, SN');
  const [customerEmail, setCustomerEmail] = useState('jordan.taylor@nursingstudent.edu');
  const [cohortLabel, setCohortLabel] = useState('Spring 2026 Cohort');
  const [promoCode, setPromoCode] = useState('');
  const [promoData, setPromoData] = useState(null);
  const [promoError, setPromoError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState(null);

  if (!open) return null;

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = promoData ? Number((subtotal * (promoData.discount_percent / 100)).toFixed(2)) : 0;
  const total = Math.max(0, subtotal - discount);

  const handleApplyPromo = async () => {
    setPromoError('');
    try {
      const res = await api.validatePromo(promoCode);
      setPromoData(res);
    } catch (err) {
      setPromoData(null);
      setPromoError(err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const order = await api.createOrder({
        customerName,
        customerEmail,
        cohortLabel,
        promoCode: promoData?.code || null,
        items: cart
      });
      setReceipt(order);
      onOrderComplete(order);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-backdrop no-print" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h2 style={{ margin: 0, fontSize: 19, color: '#0b2545' }}>
            {receipt ? 'Order Confirmed & Unlocked' : 'NursingExamGuides.com Checkout'}
          </h2>
          <button className="btn-secondary" style={{ padding: '6px 10px' }} onClick={() => { setReceipt(null); onClose(); }}>
            <X size={16} />
          </button>
        </div>

        {receipt ? (
          <div>
            <div style={{ background: '#ecfdf5', border: '1px solid #10b981', borderRadius: 10, padding: 16, marginBottom: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#047857', fontWeight: 800, fontSize: 15 }}>
                <CheckCircle2 size={20} /> Order {receipt.orderNumber} Confirmed!
              </div>
              <p style={{ margin: '6px 0 0', fontSize: 13, color: '#334155' }}>
                Your Blended Study Guides &amp; Post-Exam Sets have been unlocked in <strong>My Exam Library</strong> for <strong>{receipt.customerName}</strong> ({receipt.cohortLabel}). Receipt sent from <strong>support@nursingexamguides.com</strong> to {receipt.customerEmail}.
              </p>
            </div>
            <div style={{ fontSize: 13, marginBottom: 16 }}>
              <strong>Total Paid: ${receipt.total.toFixed(2)}</strong> ({receipt.items.length} product(s))
            </div>
            <button
              className="btn-primary"
              style={{ width: '100%' }}
              onClick={() => { setReceipt(null); onClose(true); }}
            >
              Open My Exam Library Now
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Candidate Name (displayed on your Exam Header Strip)</label>
              <input className="input-field" required value={customerName} onChange={(e) => setCustomerName(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Student / Personal Email (for digital receipt &amp; library)</label>
              <input className="input-field" type="email" required value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} />
            </div>
            <div className="form-group">
              <label>Cohort / Term Label</label>
              <input className="input-field" value={cohortLabel} onChange={(e) => setCohortLabel(e.target.value)} />
            </div>

            <div className="form-group">
              <label>Promo Code (try NCLEX15, BUNDLE20, GALEN10, CHAMBERLAIN10)</label>
              <div style={{ display: 'flex', gap: 8 }}>
                <input
                  className="input-field"
                  placeholder="Enter promo code"
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                />
                <button type="button" className="btn-secondary" onClick={handleApplyPromo}>
                  <Tag size={14} /> Apply
                </button>
              </div>
              {promoData && (
                <div style={{ fontSize: 12, color: '#15803d', fontWeight: 700, marginTop: 4 }}>
                  Applied {promoData.code}: {promoData.discount_percent}% off ({promoData.description})
                </div>
              )}
              {promoError && <div style={{ fontSize: 12, color: '#b91c1c', marginTop: 4 }}>{promoError}</div>}
            </div>

            <div style={{ background: '#f8fafc', border: '1px solid #cbd5e1', borderRadius: 10, padding: 12, marginBottom: 14, fontSize: 13 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal ({cart.length} items)</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              {discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#15803d', fontWeight: 700 }}>
                  <span>Promo Discount</span>
                  <span>-${discount.toFixed(2)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: 16, marginTop: 6, borderTop: '1px solid #cbd5e1', paddingTop: 6 }}>
                <span>Total Due</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {error && <div style={{ color: '#b91c1c', fontSize: 13, marginBottom: 10 }}>{error}</div>}

            <button className="btn-gold" style={{ width: '100%', padding: 12 }} disabled={submitting}>
              <Lock size={14} /> {submitting ? 'Processing Order...' : `Complete Order ($${total.toFixed(2)})`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
