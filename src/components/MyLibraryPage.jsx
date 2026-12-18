import React, { useEffect, useState } from 'react';
import { BookOpen, CheckSquare, PackageCheck, RefreshCw, Library } from 'lucide-react';
import { api } from '../api.js';

export default function MyLibraryPage({ orders, onRefreshOrders, onLaunchReplica }) {
  const [filterEmail, setFilterEmail] = useState('');

  useEffect(() => {
    onRefreshOrders();
  }, []);

  const visibleOrders = filterEmail.trim()
    ? orders.filter((o) => o.customer_email.toLowerCase().includes(filterEmail.toLowerCase()))
    : orders;

  return (
    <div className="container page-section">
      <div className="page-accent-banner">
        <div>
          <span className="page-accent-eyebrow">
            <Library size={13} /> Student Online Study Vault
          </span>
          <h1>My Exam Library &amp; Purchased Suites</h1>
          <p>Launch any purchased Blended Study Guide, Post-Examination Analysis Set (A–G), or Complete Unit Mastery Bundle.</p>
        </div>
        <div className="library-toolbar">
          <input
            className="input-field"
            style={{ width: 'auto', minWidth: 200, flex: '1 1 200px' }}
            placeholder="Filter by student email..."
            value={filterEmail}
            onChange={(e) => setFilterEmail(e.target.value)}
          />
          <button className="btn-secondary" onClick={() => onRefreshOrders()}>
            <RefreshCw size={14} /> Refresh
          </button>
        </div>
      </div>

      {visibleOrders.length === 0 ? (
        <div className="selector-panel" style={{ textAlign: 'center', padding: 48 }}>
          <Library size={38} color="#1249B8" />
          <h3 style={{ margin: '10px 0 6px', color: '#090D16' }}>No Purchased Study Suites Yet</h3>
          <p style={{ color: '#4A5A75', maxWidth: 500, margin: '0 auto' }}>
            Select a University, Course, and Unit using the 3-Step Cascading Selector, add a Study Guide, Set A–G, or Mastery Bundle to your cart, and complete checkout to unlock it permanently here.
          </p>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 18 }}>
          {visibleOrders.map((order) => (
            <div key={order.id} className="selector-panel">
              <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10, borderBottom: '1px solid #D6E6FF', paddingBottom: 10, marginBottom: 14 }}>
                <div>
                  <strong style={{ color: '#090D16', fontSize: 16 }}>Order {order.order_number}</strong>
                  <div style={{ fontSize: 12.5, color: '#4A5A75' }}>
                    {order.customer_name} ({order.cohort_label}) &bull; {order.customer_email}
                  </div>
                </div>
                <div style={{ textAlign: 'right', fontSize: 13 }}>
                  <span className="save-tag">PAID ${Number(order.total).toFixed(2)}</span>
                  <div style={{ fontSize: 11.5, color: '#4A5A75', marginTop: 4 }}>
                    {new Date(order.created_at).toLocaleString()}
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gap: 12 }}>
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      border: '1px solid #B7D2FA',
                      borderRadius: 10,
                      padding: 14,
                      background: '#EEF5FF',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: 12
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 800, color: '#1249B8', textTransform: 'uppercase' }}>
                        {item.university_name} &bull; {item.course_code} &bull; {item.product_type.replace('_', ' ')}
                      </div>
                      <div style={{ fontWeight: 700, fontSize: 14.5, color: '#090D16' }}>{item.title}</div>
                    </div>

                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                      {(item.product_type === 'STUDY_GUIDE' || item.product_type === 'MASTERY_BUNDLE') && (
                        <button
                          className="btn-primary"
                          onClick={() => onLaunchReplica({ unitId: item.unit_id, mode: 'guide', purchased: true })}
                        >
                          <BookOpen size={14} /> Open Study Guide
                        </button>
                      )}

                      {item.product_type === 'EXAM_SET' && (
                        <button
                          className="btn-primary"
                          onClick={() => onLaunchReplica({ unitId: item.unit_id, mode: 'set', setLetter: item.set_letter || 'A', purchased: true })}
                        >
                          <CheckSquare size={14} /> Open Set {item.set_letter || 'A'}
                        </button>
                      )}

                      {item.product_type === 'MASTERY_BUNDLE' && (
                        <div style={{ display: 'inline-flex', gap: 4, flexWrap: 'wrap' }}>
                          {['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((letter) => (
                            <button
                              key={letter}
                              className="btn-secondary"
                              style={{ padding: '7px 10px' }}
                              onClick={() => onLaunchReplica({ unitId: item.unit_id, mode: 'set', setLetter: letter, purchased: true })}
                            >
                              <PackageCheck size={12} /> Set {letter}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
