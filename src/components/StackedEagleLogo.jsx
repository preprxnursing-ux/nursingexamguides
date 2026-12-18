import React from 'react';

export default function StackedEagleLogo({
  surface = 'dark',
  size = 'md',
  className = ''
}) {
  if (surface === 'light') {
    return (
      <img
        src="/logo-transparent.png"
        alt="NursingExamGuides.com Official Eagle Logo"
        className={`stacked-logo-raster stacked-logo-raster-${size} ${className}`.trim()}
      />
    );
  }

  return (
    <span className={`stacked-eagle-lockup stacked-eagle-${size} ${className}`.trim()}>
      <img
        src="/favicon.png"
        alt="NursingExamGuides.com Official Eagle"
        className="stacked-eagle-bird"
      />
      <span className="stacked-eagle-domain">
        Nursing<span className="stacked-eagle-exam">Exam</span>Guides.com
      </span>
    </span>
  );
}
