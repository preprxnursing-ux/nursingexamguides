import React, { useEffect, useState } from 'react';
import { Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import { renderClinicalExhibitSvg } from '../../shared/clinicalExhibits.js';

export default function ClinicalExhibit({ exhibit, primaryColor = '#0B2545' }) {
  const [enlarged, setEnlarged] = useState(false);
  const [zoomScale, setZoomScale] = useState(1.25);

  useEffect(() => {
    if (!enlarged) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setEnlarged(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [enlarged]);

  if (!exhibit) return null;
  const svgHtml = renderClinicalExhibitSvg(exhibit);
  if (!svgHtml) return null;

  return (
    <>
      <div
        className="clinical-exhibit-box"
        style={{ borderColor: '#cbd5e1', borderTop: `3px solid ${primaryColor}` }}
      >
        <div className="clinical-exhibit-bar">
          <span className="clinical-exhibit-label">
            Clinical Exhibit &bull; {exhibit.title}
          </span>
          <button
            type="button"
            className="clinical-enlarge-btn no-print"
            onClick={() => {
              setZoomScale(1.25);
              setEnlarged(true);
            }}
          >
            <Maximize2 size={13} /> Click to Enlarge
          </button>
        </div>

        <button
          type="button"
          className="clinical-exhibit-canvas-btn"
          onClick={() => {
            setZoomScale(1.25);
            setEnlarged(true);
          }}
          aria-label={`Enlarge clinical exhibit: ${exhibit.title}`}
          dangerouslySetInnerHTML={{ __html: svgHtml }}
        />

        {exhibit.caption && (
          <div className="clinical-exhibit-caption">{exhibit.caption}</div>
        )}
      </div>

      {enlarged && (
        <div
          className="exhibit-modal-backdrop no-print"
          role="dialog"
          aria-modal="true"
          aria-label={exhibit.title}
          onClick={() => setEnlarged(false)}
        >
          <div className="exhibit-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="exhibit-modal-head" style={{ background: primaryColor }}>
              <div>
                <div className="exhibit-modal-kicker">Calibrated Clinical Exhibit Zoom View</div>
                <h3>{exhibit.title}</h3>
              </div>
              <div className="exhibit-modal-tools">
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

            <div className="exhibit-modal-viewport">
              <div
                className="exhibit-modal-svg-wrap"
                style={{ width: `${Math.round(zoomScale * 100)}%`, minWidth: '100%' }}
                dangerouslySetInnerHTML={{ __html: svgHtml }}
              />
            </div>

            {exhibit.caption && (
              <div className="exhibit-modal-foot">{exhibit.caption}</div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
