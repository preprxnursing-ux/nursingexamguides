import React from 'react';

const MONOGRAMS = {
  galen: 'GCN',
  chamberlain: 'CU',
  herzing: 'HU',
  hondros: 'HCN',
  nightingale: 'NC',
  westcoast: 'WCU',
  rasmussen: 'RU',
  jersey: 'JC',
  ecpi: 'ECPI',
  south: 'SU',
  arizona: 'ACN',
  purdue: 'PG',
  national: 'NGN'
};

export default function SchoolCrest({ university, size = 44 }) {
  const code = MONOGRAMS[university.id] || university.short_name.slice(0, 3).toUpperCase();
  const primary = university.primary_color || '#0B2545';
  const accent = university.accent_color || '#C59B27';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path
        d="M24 3L41 9.5V22.5C41 33.4 33.6 41.9 24 45C14.4 41.9 7 33.4 7 22.5V9.5L24 3Z"
        fill="#FFFFFF"
        stroke={accent}
        strokeWidth="2.5"
      />
      <path
        d="M24 6.5L37.5 11.7V22.3C37.5 31.2 31.5 38.2 24 41C16.5 38.2 10.5 31.2 10.5 22.3V11.7L24 6.5Z"
        fill={primary}
      />
      <circle cx="24" cy="14" r="2.1" fill={accent} />
      <text
        x="24"
        y="28.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize={code.length > 3 ? '9.5' : '11'}
        fontWeight="800"
        fontFamily="Inter, system-ui, sans-serif"
        letterSpacing="0.03em"
      >
        {code}
      </text>
    </svg>
  );
}
