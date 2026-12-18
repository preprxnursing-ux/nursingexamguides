import React, { useEffect, useRef, useState } from 'react';
import { Maximize2, X, ZoomIn, ZoomOut, RotateCcw, Ruler, Crosshair } from 'lucide-react';
import { renderClinicalExhibitSvg, getExhibitCaliperConfig } from '../../shared/clinicalExhibits.js';

export function isPointInsideHotspot(point, target) {
  if (!point || !target) return false;
  const dx = Number(point.xPct) - Number(target.xPct);
  const dy = Number(point.yPct) - Number(target.yPct);
  // Adjust slightly for 760:280 wide aspect ratio (~2.7:1) vs circular visual target
  const normDy = dy * 0.42;
  return Math.hypot(dx, normDy) <= Number(target.rPct || 7.5);
}

export default function ClinicalExhibit({
  exhibit,
  exhibits,
  primaryColor = '#0B2545',
  isAdmin = false,
  hotspotMode = false,
  selectedPoint = null,
  hotspotTarget = null,
  showTargetZone = false,
  onHotspotSelect
}) {
  const list = Array.isArray(exhibits) && exhibits.length > 0
    ? exhibits
    : exhibit
      ? [exhibit]
      : [];

  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [enlarged, setEnlarged] = useState(false);
  const [zoomScale, setZoomScale] = useState(1.25);

  // Caliper state inside lightbox (percentage positions across SVG width 0..100)
  const [caliperOn, setCaliperOn] = useState(false);
  const [pinAPct, setPinAPct] = useState(28);
  const [pinBPct, setPinBPct] = useState(44);
  const [draggingPin, setDraggingPin] = useState(null); // 'A' | 'B' | null
  const caliperStageRef = useRef(null);
  const inlineCanvasRef = useRef(null);

  useEffect(() => {
    setActiveTabIdx(0);
    setCaliperOn(false);
  }, [list.map((e) => e.id).join('|')]);

  useEffect(() => {
    if (!enlarged) {
      setDraggingPin(null);
      return undefined;
    }
    const onKey = (e) => {
      if (e.key === 'Escape') setEnlarged(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enlarged]);

  useEffect(() => {
    if (!draggingPin) return undefined;
    const handleMove = (e) => {
      const el = caliperStageRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width) return;
      const clientX = e.touches?.[0]?.clientX ?? e.clientX;
      const pct = Math.min(99, Math.max(1, ((clientX - rect.left) / rect.width) * 100));
      if (draggingPin === 'A') setPinAPct(Number(pct.toFixed(2)));
      else setPinBPct(Number(pct.toFixed(2)));
    };
    const handleUp = () => setDraggingPin(null);

    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    window.addEventListener('touchmove', handleMove, { passive: true });
    window.addEventListener('touchend', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
      window.removeEventListener('touchmove', handleMove);
      window.removeEventListener('touchend', handleUp);
    };
  }, [draggingPin]);

  if (list.length === 0) return null;
  const activeExhibit = list[Math.min(activeTabIdx, list.length - 1)];
  const svgHtml = renderClinicalExhibitSvg(activeExhibit);
  const isLocalRaster = activeExhibit.type === 'local-image' && activeExhibit.imageUrl;
  if (!svgHtml && !isLocalRaster) return null;

  const caliperCfg = getExhibitCaliperConfig(activeExhibit);
  const dxPct = Math.abs(pinBPct - pinAPct);
  const dxPx = caliperCfg ? (dxPct / 100) * caliperCfg.widthPx : 0;
  const secExact = caliperCfg ? dxPx * caliperCfg.secPerPx : 0;
  const mmDist = caliperCfg?.mmPerPx ? dxPx * caliperCfg.mmPerPx : 0;
  const largeBoxes = mmDist / 5;
  const calcBpm = secExact >= 0.16 ? Math.round(60 / secExact) : null;

  const handleCanvasClick = (e) => {
    if (hotspotMode && onHotspotSelect && inlineCanvasRef.current) {
      const rect = inlineCanvasRef.current.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const xPct = Math.min(99, Math.max(1, ((e.clientX - rect.left) / rect.width) * 100));
      const yPct = Math.min(99, Math.max(1, ((e.clientY - rect.top) / rect.height) * 100));
      onHotspotSelect({
        xPct: Number(xPct.toFixed(1)),
        yPct: Number(yPct.toFixed(1))
      });
      return;
    }
    setZoomScale(1.25);
    setEnlarged(true);
  };

  const guardAntiCopy = (e) => {
    if (!isAdmin) e.preventDefault();
  };

  const hitValid = showTargetZone && selectedPoint && hotspotTarget
    ? isPointInsideHotspot(selectedPoint, hotspotTarget)
    : null;

  const renderGraphicContent = (extraClass = '') => (
    isLocalRaster ? (
        <img
          src={activeExhibit.imageUrl}
          alt={activeExhibit.altText || activeExhibit.title || 'Clinical Lab Exhibit'}
          className={`clinical-local-img ${extraClass}`}
        loading="lazy"
        decoding="async"
        draggable={isAdmin}
        onDragStart={guardAntiCopy}
      />
    ) : (
      <div
        className={extraClass}
        dangerouslySetInnerHTML={{ __html: svgHtml }}
      />
    )
  );

  return (
    <>
      <div
        className={`clinical-exhibit-box ${!isAdmin ? 'exhibit-protected' : ''}`}
        style={{ borderColor: '#cbd5e1', borderTop: `3px solid ${primaryColor}` }}
        onContextMenu={guardAntiCopy}
        onDragStart={guardAntiCopy}
      >
        {/* Multi-Tab Hospital EHR Exhibit Header when > 1 exhibits */}
        {list.length > 1 && (
          <div className="ngn-exhibit-tabs no-print" role="tablist" aria-label="Clinical chart exhibits">
            {list.map((ex, idx) => (
              <button
                key={ex.id || idx}
                type="button"
                role="tab"
                aria-selected={activeTabIdx === idx}
                className={`ngn-exhibit-tab ${activeTabIdx === idx ? 'active' : ''}`}
                style={activeTabIdx === idx ? { borderBottomColor: primaryColor, color: primaryColor } : undefined}
                onClick={() => setActiveTabIdx(idx)}
              >
                <span>{ex.tabLabel || `Exhibit ${idx + 1}`}</span>
              </button>
            ))}
          </div>
        )}

        <div className="clinical-exhibit-bar">
          <span className="clinical-exhibit-label">
            {hotspotMode ? <Crosshair size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} /> : null}
            Clinical Exhibit &bull; {activeExhibit.title}
          </span>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {hotspotMode && (
              <span className="hotspot-status-chip">
                {selectedPoint
                  ? `Marker Placed (${selectedPoint.xPct}%, ${selectedPoint.yPct}%)`
                  : 'Click Image to Place Marker'}
              </span>
            )}
            <button
              type="button"
              className="clinical-enlarge-btn no-print"
              onClick={() => {
                setZoomScale(1.25);
                setCaliperOn(Boolean(caliperCfg));
                setEnlarged(true);
              }}
            >
              <Maximize2 size={13} /> {caliperCfg ? 'Enlarge & Caliper' : 'Click to Enlarge'}
            </button>
          </div>
        </div>

        <div
          ref={inlineCanvasRef}
          role="button"
          tabIndex={0}
          className={`clinical-exhibit-canvas-wrap ${hotspotMode ? 'is-hotspot-cursor' : ''}`}
          onClick={handleCanvasClick}
          onKeyDown={(e) => {
            if (!hotspotMode && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              setZoomScale(1.25);
              setEnlarged(true);
            }
          }}
          aria-label={hotspotMode ? `Click landmark on: ${activeExhibit.title}` : `Enlarge clinical exhibit: ${activeExhibit.title}`}
        >
          {renderGraphicContent()}

          {/* Correct Clinical Target Zone Overlay in Study Audit / Graded Review */}
          {showTargetZone && hotspotTarget && (
            <div
              className="hotspot-target-zone"
              style={{
                left: `${hotspotTarget.xPct}%`,
                top: `${hotspotTarget.yPct}%`,
                width: `${Number(hotspotTarget.rPct || 7.5) * 2}%`,
                aspectRatio: '1 / 1'
              }}
              title={hotspotTarget.label}
            >
              <span className="hotspot-target-tag">{hotspotTarget.label || 'Target Zone'}</span>
            </div>
          )}

          {/* Student Click Marker Pin */}
          {selectedPoint && (
            <div
              className={`hotspot-student-pin ${hitValid === true ? 'is-hit' : hitValid === false ? 'is-miss' : ''}`}
              style={{ left: `${selectedPoint.xPct}%`, top: `${selectedPoint.yPct}%` }}
            >
              <span className="hotspot-pin-dot" />
            </div>
          )}

          {/* Non-obstructive faint corner mark in lower padding */}
          {!isAdmin && (
            <span className="exhibit-corner-mark" aria-hidden="true">
              NursingExamGuides.com
            </span>
          )}
        </div>

        {activeExhibit.caption && (
          <div className="clinical-exhibit-caption">{activeExhibit.caption}</div>
        )}
      </div>

      {enlarged && (
        <div
          className={`exhibit-modal-backdrop no-print ${!isAdmin ? 'exhibit-protected' : ''}`}
          role="dialog"
          aria-modal="true"
          aria-label={activeExhibit.title}
          onClick={() => setEnlarged(false)}
          onContextMenu={guardAntiCopy}
        >
          <div className="exhibit-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="exhibit-modal-head" style={{ background: primaryColor }}>
              <div>
                <div className="exhibit-modal-kicker">
                  {list.length > 1 ? `EHR Tab ${activeTabIdx + 1} of ${list.length} • ` : ''}Calibrated Clinical Exhibit Zoom View
                </div>
                <h3>{activeExhibit.title}</h3>
              </div>
              <div className="exhibit-modal-tools">
                {caliperCfg && (
                  <button
                    type="button"
                    className={`exhibit-caliper-toggle ${caliperOn ? 'active' : ''}`}
                    onClick={() => setCaliperOn((c) => !c)}
                  >
                    <Ruler size={14} /> Clinical Caliper {caliperOn ? 'ON' : 'OFF'}
                  </button>
                )}
                <button
                  type="button"
                  className="exhibit-zoom-btn"
                  onClick={() => setZoomScale((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                  aria-label="Zoom out"
                >
                  <ZoomOut size={15} />
                </button>
                <span className="exhibit-zoom-readout">{Math.round(zoomScale * 100)}%</span>
                <button
                  type="button"
                  className="exhibit-zoom-btn"
                  onClick={() => setZoomScale(1)}
                  aria-label="Reset zoom to 100%"
                  title="Reset Zoom"
                >
                  <RotateCcw size={14} />
                </button>
                <button
                  type="button"
                  className="exhibit-zoom-btn"
                  onClick={() => setZoomScale((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))))}
                  aria-label="Zoom in"
                >
                  <ZoomIn size={15} />
                </button>
                <button
                  type="button"
                  className="exhibit-close-btn"
                  onClick={() => setEnlarged(false)}
                  aria-label="Close exhibit preview"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {caliperOn && caliperCfg && (
              <div className="caliper-readout-bar">
                {caliperCfg.mode === 'ecg' ? (
                  <>
                    <span><strong>Interval (Pin A ↔ Pin B):</strong> {secExact.toFixed(2)} sec</span>
                    <span><strong>25 mm/s Grid:</strong> {mmDist.toFixed(1)} mm ({largeBoxes.toFixed(2)} large boxes)</span>
                    <span><strong>Calculated R–R Rate:</strong> {calcBpm ? `${calcBpm} bpm` : 'Widen pins'}</span>
                  </>
                ) : (
                  <>
                    <span><strong>EFM Time Span (Pin A ↔ Pin B):</strong> {secExact.toFixed(0)} sec ({(secExact / 60).toFixed(2)} min)</span>
                    <span>Drag cyan Pin A and amber Pin B across the strip to measure UC lag or accel duration.</span>
                  </>
                )}
              </div>
            )}

            <div className="exhibit-modal-viewport">
              <div
                ref={caliperStageRef}
                className="exhibit-modal-svg-wrap"
                style={{ width: `${Math.round(zoomScale * 100)}%`, minWidth: '100%' }}
              >
                {renderGraphicContent()}

                {caliperOn && caliperCfg && (
                  <div className="caliper-overlay-layer">
                    {/* Shaded span band */}
                    <div
                      className="caliper-span-band"
                      style={{
                        left: `${Math.min(pinAPct, pinBPct)}%`,
                        width: `${Math.abs(pinBPct - pinAPct)}%`
                      }}
                    />

                    {/* Pin A */}
                    <div className="caliper-line caliper-pin-a" style={{ left: `${pinAPct}%` }}>
                      <button
                        type="button"
                        className="caliper-handle is-a"
                        onPointerDown={(e) => { e.preventDefault(); setDraggingPin('A'); }}
                        onTouchStart={() => setDraggingPin('A')}
                        aria-label="Drag Caliper Pin A"
                      >
                        A
                      </button>
                    </div>

                    {/* Pin B */}
                    <div className="caliper-line caliper-pin-b" style={{ left: `${pinBPct}%` }}>
                      <button
                        type="button"
                        className="caliper-handle is-b"
                        onPointerDown={(e) => { e.preventDefault(); setDraggingPin('B'); }}
                        onTouchStart={() => setDraggingPin('B')}
                        aria-label="Drag Caliper Pin B"
                      >
                        B
                      </button>
                    </div>
                  </div>
                )}

                {!isAdmin && (
                  <span className="exhibit-corner-mark" aria-hidden="true">
                    NursingExamGuides.com
                  </span>
                )}
              </div>
            </div>

            {activeExhibit.caption && (
              <div className="exhibit-modal-foot">{activeExhibit.caption}</div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
