// Exact Deterministic Vector SVG Clinical Exhibit Engine (Zero Generative AI Art)
// Shared cleanly between React UI, Node/Express API, Cloudflare Worker, and Standalone Admin HTML Export.

function esc(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function ecgBeatPath(x0, baseY, opts = {}) {
  const {
    showP = true,
    prGap = 18,
    qrsWidth = 10,
    rHeight = 54,
    qDepth = 7,
    sDepth = 14,
    stLift = 0,
    tHeight = 14,
    tInvert = false,
    wideBizarre = false
  } = opts;

  let d = '';
  let x = x0;

  if (showP) {
    d += ` L ${(x + 4).toFixed(1)},${baseY} Q ${(x + 9).toFixed(1)},${(baseY - 10).toFixed(1)} ${(x + 14).toFixed(1)},${baseY}`;
    x += prGap;
  } else {
    x += 6;
  }

  if (wideBizarre) {
    // Wide monomorphic ventricular beat (> 0.16 s)
    d += ` L ${(x + 3).toFixed(1)},${(baseY + 10).toFixed(1)}`;
    d += ` L ${(x + 11).toFixed(1)},${(baseY - rHeight).toFixed(1)}`;
    d += ` L ${(x + 21).toFixed(1)},${(baseY + 26).toFixed(1)}`;
    d += ` Q ${(x + 30).toFixed(1)},${(baseY + 16).toFixed(1)} ${(x + 37).toFixed(1)},${baseY}`;
    return { path: d, endX: x + 37 };
  }

  // Q wave
  d += ` L ${(x + 2).toFixed(1)},${(baseY + qDepth).toFixed(1)}`;
  // R peak
  d += ` L ${(x + 2 + qrsWidth * 0.45).toFixed(1)},${(baseY - rHeight).toFixed(1)}`;
  // S nadir -> J point (with optional ST elevation)
  d += ` L ${(x + 2 + qrsWidth * 0.85).toFixed(1)},${(baseY + (stLift > 0 ? 2 - stLift * 0.25 : sDepth)).toFixed(1)}`;
  const jX = x + 3 + qrsWidth;
  const jY = baseY - stLift;
  d += ` L ${jX.toFixed(1)},${jY.toFixed(1)}`;

  // ST segment & T wave
  const tStart = jX + 12;
  const tPeakY = tInvert ? baseY + tHeight : jY - tHeight - stLift * 0.2;
  d += ` L ${tStart.toFixed(1)},${(baseY - stLift * 0.85).toFixed(1)}`;
  d += ` Q ${(tStart + 10).toFixed(1)},${tPeakY.toFixed(1)} ${(tStart + 21).toFixed(1)},${baseY}`;

  return { path: d, endX: tStart + 21 };
}

function buildEcgSvg(preset, title) {
  const W = 800;
  const H = 220;
  const baseY = 128;

  // Standard 25 mm/s ECG paper: 5px = 1mm (0.04s / 0.1mV), 25px = 5mm (0.20s / 0.5mV)
  let grid = '';
  for (let x = 0; x <= W; x += 5) {
    const major = x % 25 === 0;
    grid += `<line x1="${x}" y1="24" x2="${x}" y2="196" stroke="${major ? '#fca5a5' : '#fee2e2'}" stroke-width="${major ? 1.1 : 0.6}" />`;
  }
  for (let y = 24; y <= 196; y += 5) {
    const major = (y - 24) % 25 === 0;
    grid += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${major ? '#fca5a5' : '#fee2e2'}" stroke-width="${major ? 1.1 : 0.6}" />`;
  }

  // Calibration pulse (10 mm = 50px high, 25px wide)
  let trace = `M 12,${baseY} L 20,${baseY} L 20,${baseY - 50} L 45,${baseY - 50} L 45,${baseY} L 65,${baseY}`;
  let footer = 'Lead II • 25 mm/s • 10 mm/mV';

  if (preset === 'sinus-bradycardia') {
    // 42 bpm -> R-R ~178px (7.1 large boxes)
    const starts = [76, 254, 432, 610];
    for (const sx of starts) {
      const b = ecgBeatPath(sx, baseY, { showP: true, prGap: 18, qrsWidth: 10, rHeight: 54, tHeight: 14 });
      trace += b.path;
    }
    trace += ` L 790,${baseY}`;
    footer = 'Lead II • 25 mm/s • Regular • Ventricular Rate: 42 bpm • PR 0.16s • QRS 0.08s';
  } else if (preset === 'atrial-fibrillation') {
    // Irregularly irregular R-R + fine fibrillatory baseline (no P waves)
    const rStarts = [74, 126, 206, 268, 368, 424, 514, 578, 668, 728];
    let curX = 65;
    for (const rx of rStarts) {
      while (curX + 6 < rx) {
        const amp = Math.sin(curX * 0.48) * 3 + Math.cos(curX * 0.9) * 2;
        curX += 4;
        trace += ` L ${curX},${(baseY + amp).toFixed(1)}`;
      }
      const b = ecgBeatPath(rx, baseY, { showP: false, qrsWidth: 9, rHeight: 52, tHeight: 11 });
      trace += b.path;
      curX = b.endX;
    }
    trace += ` L 790,${baseY}`;
    footer = 'Lead II • 25 mm/s • Irregularly Irregular • Absent P Waves (f-wave baseline) • Avg HR: 124 bpm';
  } else if (preset === 'svt') {
    // 194 bpm -> R-R ~38.7px (~1.55 large boxes), regular narrow QRS, buried P waves
    for (let sx = 72; sx < 742; sx += 39) {
      const b = ecgBeatPath(sx, baseY, { showP: false, qrsWidth: 8, rHeight: 54, tHeight: 9 });
      trace += b.path;
    }
    trace += ` L 790,${baseY}`;
    footer = 'Lead II • 25 mm/s • Regular Narrow QRS (<0.08s) • Rate: 194 bpm • No Visible P Waves';
  } else if (preset === 'ventricular-tachycardia') {
    // 168 bpm -> R-R ~44.6px, wide bizarre monomorphic QRS (>0.16s)
    for (let sx = 70; sx < 735; sx += 45) {
      const b = ecgBeatPath(sx, baseY, { showP: false, wideBizarre: true, rHeight: 60 });
      trace += b.path;
    }
    trace += ` L 790,${baseY}`;
    footer = 'Lead II • 25 mm/s • Regular Wide Monomorphic QRS (0.18s) • Rate: 168 bpm • AV Dissociation';
  } else if (preset === 'third-degree-block') {
    // P waves march independently at 75 bpm (100px apart); escape QRS march independently at 36 bpm (208px apart)
    const pTimes = [78, 178, 278, 378, 478, 578, 678, 765];
    const qrsTimes = [118, 326, 534, 742];
    const events = [
      ...pTimes.map((x) => ({ x, kind: 'P' })),
      ...qrsTimes.map((x) => ({ x, kind: 'QRS' }))
    ].sort((a, b) => a.x - b.x);
    let cur = 65;
    for (const ev of events) {
      if (ev.x < cur) continue;
      if (ev.kind === 'P') {
        trace += ` L ${ev.x},${baseY} Q ${(ev.x + 6)},${baseY - 11} ${(ev.x + 12)},${baseY}`;
        cur = ev.x + 12;
      } else {
        const b = ecgBeatPath(ev.x, baseY, { showP: false, qrsWidth: 14, rHeight: 54, tHeight: 13 });
        trace += b.path;
        cur = b.endX;
      }
    }
    trace += ` L 790,${baseY}`;
    footer = 'Lead II • 25 mm/s • Complete AV Dissociation • P Rate: 75 bpm (Regular) • Ventricular Escape: 36 bpm';
  } else if (preset === 'anterior-stemi') {
    // Marked 4 mm (20px) ST elevation in V2-V4 at 88 bpm (R-R ~85px)
    for (let sx = 76; sx < 700; sx += 86) {
      const b = ecgBeatPath(sx, baseY, {
        showP: true,
        prGap: 18,
        qrsWidth: 10,
        rHeight: 44,
        qDepth: 16,
        stLift: 20,
        tHeight: 20
      });
      trace += b.path;
    }
    trace += ` L 790,${baseY}`;
    footer = 'Leads V2–V4 • 25 mm/s • 4 mm Tombstone ST-Segment Elevation + Pathologic Q Waves • HR: 88 bpm';
  } else if (preset === 'inferior-rv-stemi') {
    // Marked 3 mm (15px) ST elevation in Leads II, III, aVF + V4R at 96 bpm (R-R ~78px)
    for (let sx = 76; sx < 710; sx += 79) {
      const b = ecgBeatPath(sx, baseY, {
        showP: true,
        prGap: 18,
        qrsWidth: 10,
        rHeight: 48,
        qDepth: 11,
        stLift: 15,
        tHeight: 18
      });
      trace += b.path;
    }
    trace += ` L 790,${baseY}`;
    footer = 'Leads II, III, aVF + V4R • 25 mm/s • 3 mm Inferior & Right Ventricular ST Elevation • HR: 96 bpm';
  } else if (preset === 'hyperkalemia-peaked-t') {
    // Tall narrow-base tented peaked T waves (8.5 mm = 42px), wide QRS (0.16s = 20px), flattened P waves at ~54 bpm (R-R ~139px)
    for (let sx = 76; sx < 700; sx += 139) {
      trace += ` L ${sx},${baseY} Q ${sx + 8},${baseY - 2} ${sx + 16},${baseY}`;
      const qx = sx + 22;
      trace += ` L ${qx},${baseY + 8} L ${qx + 8},${baseY - 46} L ${qx + 18},${baseY + 18} L ${qx + 22},${baseY}`;
      trace += ` L ${qx + 30},${baseY - 4} L ${qx + 38},${baseY - 44} L ${qx + 46},${baseY - 4} L ${qx + 54},${baseY}`;
    }
    trace += ` L 790,${baseY}`;
    footer = 'Lead II • 25 mm/s • Tall Narrow-Base Tented Peaked T Waves + Wide QRS (0.16s) + Flat P • HR: 54 bpm';
  } else {
    // Torsades de Pointes twisting spindle envelope
    for (let x = 66; x <= 786; x += 2) {
      const env = Math.sin((x - 66) / 48) * 58;
      const carrier = Math.sin((x - 66) / 4.4);
      const y = baseY - env * carrier;
      trace += ` L ${x},${y.toFixed(1)}`;
    }
    footer = 'Lead II • 25 mm/s • Polymorphic VTach (Spindle Twisting Around Isoelectric Axis) • Preceding QTc 540 ms';
  }

  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;height:auto;border-radius:6px;background:#fff7f7;border:1px solid #fecaca;" role="img" aria-label="${esc(title)}">
    <title>${esc(title)}</title>
    <rect x="0" y="0" width="${W}" height="24" fill="#0b2545" />
    <text x="14" y="16" fill="#ffffff" font-family="Inter, sans-serif" font-size="11.5" font-weight="700">${esc(title)}</text>
    <text x="${W - 14}" y="16" text-anchor="end" fill="#93c5fd" font-family="Inter, sans-serif" font-size="10.5" font-weight="700">10 mm/mV • 25 mm/s</text>
    ${grid}
    <path d="${trace}" fill="none" stroke="#0f172a" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" />
    <rect x="0" y="196" width="${W}" height="24" fill="#f8fafc" />
    <line x1="0" y1="196" x2="${W}" y2="196" stroke="#cbd5e1" stroke-width="1" />
    <text x="14" y="212" fill="#0f172a" font-family="Inter, sans-serif" font-size="11" font-weight="700">${esc(footer)}</text>
  </svg>`;
}

function buildMedSyringeSvg(preset, title) {
  const configs = {
    'insulin-regular-14u': {
      vialTitle: 'REGULAR INSULIN',
      vialSub: 'Human (rDNA Origin) • Clear',
      conc: '100 units/mL (U-100)',
      marOrder: 'MAR Order: 14 units SubQ now (BG 286 mg/dL)',
      accent: '#dc2626',
      syringeKind: 'u100',
      maxUnits: 50,
      majorStep: 10,
      minorStep: 2,
      fillVal: 14,
      unitLabel: 'UNITS (U-100)',
      fillColor: '#bae6fd'
    },
    'insulin-mix-28u': {
      vialTitle: 'REGULAR + NPH INSULIN',
      vialSub: 'Clear First → Cloudy Second',
      conc: '100 units/mL (U-100)',
      marOrder: 'MAR Order: 10 U Regular + 18 U NPH = 28 U Total',
      accent: '#0369a1',
      syringeKind: 'u100',
      maxUnits: 50,
      majorStep: 10,
      minorStep: 2,
      fillVal: 28,
      unitLabel: 'UNITS (U-100)',
      fillColor: '#cbd5e1'
    },
    'heparin-08ml': {
      vialTitle: 'HEPARIN SODIUM',
      vialSub: 'Multi-Dose Vial • SubQ / IV',
      conc: '5,000 units / mL',
      marOrder: 'MAR Order: Heparin 4,000 units SubQ Q12H',
      accent: '#b45309',
      syringeKind: 'ml3',
      maxUnits: 3.0,
      majorStep: 0.5,
      minorStep: 0.1,
      fillVal: 0.8,
      unitLabel: 'mL (3 mL Syringe)',
      fillColor: '#fde68a'
    },
    'morphine-04ml': {
      vialTitle: 'MORPHINE SULFATE',
      vialSub: 'C-II High-Alert Opioid • IV',
      conc: '10 mg / mL',
      marOrder: 'MAR Order: Morphine 4 mg IV Push over 4–5 min',
      accent: '#7c2d12',
      syringeKind: 'ml3',
      maxUnits: 3.0,
      majorStep: 0.5,
      minorStep: 0.1,
      fillVal: 0.4,
      unitLabel: 'mL (3 mL Syringe)',
      fillColor: '#e0f2fe'
    },
    'digoxin-mar-05ml': {
      vialTitle: 'DIGOXIN (LANOXIN)',
      vialSub: 'Cardiac Glycoside • Check Apical HR',
      conc: '0.25 mg / mL (250 mcg/mL)',
      marOrder: 'Vitals: Apical HR 52 bpm | K+ 3.1 | Order: 0.125 mg',
      accent: '#991b1b',
      syringeKind: 'ml3',
      maxUnits: 3.0,
      majorStep: 0.5,
      minorStep: 0.1,
      fillVal: 0.5,
      unitLabel: 'mL (HOLD IF HR < 60)',
      fillColor: '#fecaca'
    },
    'epi-anaphylaxis-03ml': {
      vialTitle: 'EPINEPHRINE 1 mg/mL',
      vialSub: 'IM Anaphylaxis Concentration (1:1,000)',
      conc: '1 mg / mL — DO NOT GIVE IV PUSH',
      marOrder: 'STAT Order: 0.3 mg IM Vastus Lateralis (Anaphylaxis)',
      accent: '#be123c',
      syringeKind: 'ml1',
      maxUnits: 1.0,
      majorStep: 0.2,
      minorStep: 0.05,
      fillVal: 0.3,
      unitLabel: 'mL (1 mL Syringe)',
      fillColor: '#bae6fd'
    }
  };

  const cfg = configs[preset] || configs['heparin-08ml'];
  const W = 760;
  const H = 250;

  // Draw calibrated syringe barrel from x=385 to x=675 (length 290px)
  const bX = 388;
  const bW = 280;
  const bY = 104;
  const bH = 54;
  const ratio = Math.min(1, Math.max(0, cfg.fillVal / cfg.maxUnits));
  const fillW = Math.round(bW * ratio);

  let ticks = '';
  const totalSteps = Math.round(cfg.maxUnits / cfg.minorStep);
  for (let i = 0; i <= totalSteps; i += 1) {
    const val = Number((i * cfg.minorStep).toFixed(2));
    const tx = bX + (val / cfg.maxUnits) * bW;
    const isMajor = Math.abs((val / cfg.majorStep) - Math.round(val / cfg.majorStep)) < 0.001;
    const tickH = isMajor ? 18 : 9;
    ticks += `<line x1="${tx.toFixed(1)}" y1="${bY}" x2="${tx.toFixed(1)}" y2="${bY + tickH}" stroke="#0f172a" stroke-width="${isMajor ? 1.6 : 0.9}" />`;
    if (isMajor) {
      ticks += `<text x="${tx.toFixed(1)}" y="${bY - 7}" text-anchor="middle" fill="#0f172a" font-family="Inter, sans-serif" font-size="10.5" font-weight="800">${val}</text>`;
    }
  }

  const meniscusX = bX + fillW;

  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;height:auto;border-radius:8px;background:#ffffff;border:1px solid #cbd5e1;" role="img" aria-label="${esc(title)}">
    <title>${esc(title)}</title>
    <rect x="0" y="0" width="${W}" height="30" fill="#0b2545" />
    <text x="14" y="19" fill="#ffffff" font-family="Inter, sans-serif" font-size="12" font-weight="700">${esc(title)}</text>
    <text x="${W - 14}" y="19" text-anchor="end" fill="#fde047" font-family="Inter, sans-serif" font-size="10.5" font-weight="700">CALIBRATED MEDICATION VIAL &amp; SYRINGE</text>

    <!-- Vial Label Box (Left) -->
    <rect x="20" y="48" width="286" height="178" rx="10" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5" />
    <rect x="20" y="48" width="286" height="36" rx="10" fill="${cfg.accent}" />
    <rect x="20" y="74" width="286" height="10" fill="${cfg.accent}" />
    <text x="34" y="71" fill="#ffffff" font-family="Inter, sans-serif" font-size="14" font-weight="800">${esc(cfg.vialTitle)}</text>
    <text x="34" y="104" fill="#334155" font-family="Inter, sans-serif" font-size="11.5" font-weight="600">${esc(cfg.vialSub)}</text>
    <rect x="34" y="118" width="258" height="36" rx="6" fill="#fef9c3" stroke="#eab308" stroke-width="1.2" />
    <text x="163" y="141" text-anchor="middle" fill="#0f172a" font-family="Inter, sans-serif" font-size="14.5" font-weight="800">${esc(cfg.conc)}</text>
    <rect x="34" y="166" width="258" height="44" rx="6" fill="#eff6ff" stroke="#93c5fd" stroke-width="1" />
    <text x="44" y="185" fill="#0b2545" font-family="Inter, sans-serif" font-size="10.5" font-weight="800">ACTIVE CLINICAL ORDER / CUE:</text>
    <text x="44" y="201" fill="#1e293b" font-family="Inter, sans-serif" font-size="11" font-weight="700">${esc(cfg.marOrder)}</text>

    <!-- Syringe Assembly (Right) -->
    <text x="530" y="58" text-anchor="middle" fill="#0b2545" font-family="Inter, sans-serif" font-size="12" font-weight="800">SYRINGE SCALE (${esc(cfg.unitLabel)})</text>

    <!-- Needle hub on left of barrel -->
    <rect x="344" y="122" width="44" height="18" rx="3" fill="#e2e8f0" stroke="#64748b" stroke-width="1.2" />
    <line x1="322" y1="131" x2="344" y2="131" stroke="#475569" stroke-width="2" />

    <!-- Syringe Barrel -->
    <rect x="${bX}" y="${bY}" width="${bW}" height="${bH}" rx="4" fill="#ffffff" stroke="#334155" stroke-width="2" />

    <!-- Fluid fill inside barrel -->
    <rect x="${bX + 1}" y="${bY + 2}" width="${Math.max(0, fillW - 2)}" height="${bH - 4}" fill="${cfg.fillColor}" opacity="0.82" />

    <!-- Black rubber plunger stopper at exact volume line -->
    <rect x="${meniscusX}" y="${bY + 2}" width="12" height="${bH - 4}" rx="2" fill="#1e293b" />
    <!-- Plunger rod extending right -->
    <rect x="${meniscusX + 12}" y="124" width="${Math.max(24, (bX + bW - meniscusX) + 34)}" height="14" fill="#cbd5e1" stroke="#64748b" stroke-width="1" />
    <rect x="${Math.max(meniscusX + 36, bX + bW + 46)}" y="108" width="10" height="46" rx="3" fill="#64748b" />

    <!-- End flange on barrel -->
    <rect x="${bX + bW}" y="${bY - 12}" width="8" height="${bH + 24}" rx="2" fill="#94a3b8" stroke="#334155" stroke-width="1.2" />

    <!-- Calibration ticks above fill -->
    ${ticks}

    <!-- Exact Reading Marker -->
    <line x1="${meniscusX}" y1="${bY + bH + 4}" x2="${meniscusX}" y2="${bY + bH + 24}" stroke="#dc2626" stroke-width="2" />
    <rect x="${Math.max(335, meniscusX - 58)}" y="${bY + bH + 24}" width="116" height="24" rx="12" fill="#dc2626" />
    <text x="${Math.max(393, meniscusX)}" y="${bY + bH + 40}" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="11.5" font-weight="800">DRAWN: ${cfg.fillVal} ${cfg.syringeKind === 'u100' ? 'units' : 'mL'}</text>
  </svg>`;
}

function buildFhrTocoSvg(preset, title) {
  const W = 800;
  const H = 300;
  const fhrTop = 28;
  const fhrH = 148;
  const tocoTop = 194;
  const tocoH = 82;

  const bpmToY = (bpm) => {
    const clamped = Math.max(30, Math.min(240, bpm));
    return fhrTop + ((240 - clamped) / 210) * fhrH;
  };
  const mmhgToY = (mmhg) => {
    const clamped = Math.max(0, Math.min(100, mmhg));
    return tocoTop + ((100 - clamped) / 100) * tocoH;
  };

  // Graph grid (10 columns = 10 min; minor ticks = 20px)
  let grid = '';
  for (let x = 50; x <= 780; x += 18) {
    const bold = (x - 50) % 72 === 0;
    grid += `<line x1="${x}" y1="${fhrTop}" x2="${x}" y2="${fhrTop + fhrH}" stroke="${bold ? '#f87171' : '#fecaca'}" stroke-width="${bold ? 1 : 0.6}" />`;
    grid += `<line x1="${x}" y1="${tocoTop}" x2="${x}" y2="${tocoTop + tocoH}" stroke="${bold ? '#f87171' : '#fecaca'}" stroke-width="${bold ? 1 : 0.6}" />`;
  }
  const fhrLines = [240, 210, 180, 160, 140, 120, 110, 90, 60];
  for (const bpm of fhrLines) {
    const y = bpmToY(bpm);
    grid += `<line x1="50" y1="${y.toFixed(1)}" x2="780" y2="${y.toFixed(1)}" stroke="${bpm === 110 || bpm === 160 ? '#fb7185' : '#fecaca'}" stroke-width="0.8" />`;
    if ([240, 210, 180, 150, 120, 90, 60].includes(bpm) || bpm === 110 || bpm === 160) {
      grid += `<text x="44" y="${(y + 3.5).toFixed(1)}" text-anchor="end" fill="#64748b" font-family="Inter, sans-serif" font-size="9.5" font-weight="700">${bpm}</text>`;
    }
  }
  for (const p of [100, 75, 50, 25, 0]) {
    const y = mmhgToY(p);
    grid += `<line x1="50" y1="${y.toFixed(1)}" x2="780" y2="${y.toFixed(1)}" stroke="#fecaca" stroke-width="0.7" />`;
    grid += `<text x="44" y="${(y + 3.5).toFixed(1)}" text-anchor="end" fill="#64748b" font-family="Inter, sans-serif" font-size="9" font-weight="700">${p}</text>`;
  }

  // Two clear uterine contractions centered at x=240 and x=540 (duration ~110px)
  const ucAt = (x) => {
    const c1 = Math.exp(-Math.pow((x - 240) / 38, 2)) * 68;
    const c2 = Math.exp(-Math.pow((x - 540) / 38, 2)) * 72;
    return 10 + c1 + c2;
  };

  let tocoPath = '';
  let fhrPath = '';
  let labelNote = '';

  for (let x = 52; x <= 778; x += 3) {
    const uc = ucAt(x);
    const ty = mmhgToY(uc);
    tocoPath += (x === 52 ? `M ${x},${ty.toFixed(1)}` : ` L ${x},${ty.toFixed(1)}`);

    // Pseudo-random crisp variability noise
    const modVar = Math.sin(x * 0.27) * 5 + Math.cos(x * 0.63) * 4 + Math.sin(x * 1.1) * 2.5;
    let bpm = 138 + modVar;

    if (preset === 'early-decel') {
      // Mirrors contraction peaks directly (nadir AT x=240 and x=540)
      const d1 = Math.exp(-Math.pow((x - 240) / 38, 2)) * 28;
      const d2 = Math.exp(-Math.pow((x - 540) / 38, 2)) * 30;
      bpm -= (d1 + d2);
      labelNote = 'Uniform Slow Dips Mirroring Contraction Onset & Peak (Nadir Aligned With UC Peak) • Moderate Variability';
    } else if (preset === 'late-decel') {
      // Delayed onset & nadir ~48px AFTER contraction peak (nadir AT x=292 and x=592)
      const d1 = Math.exp(-Math.pow((x - 294) / 40, 2)) * 34;
      const d2 = Math.exp(-Math.pow((x - 594) / 40, 2)) * 36;
      bpm -= (d1 + d2);
      labelNote = 'Uniform Decelerations Starting AFTER Contraction Onset With Nadir & Recovery AFTER UC Peak';
    } else if (preset === 'variable-decel') {
      // Abrupt sharp V/W drops at x=165 and x=495 (timing varies from UC peaks)
      const v1 = Math.exp(-Math.pow((x - 170) / 11, 2)) * 62;
      const v2 = Math.exp(-Math.pow((x - 492) / 12, 2)) * 66;
      bpm -= (v1 + v2);
      labelNote = 'Abrupt Steep V/W-Shaped Drops (<30 sec onset to 72–76 bpm) Varying Relative to Contractions';
    } else if (preset === 'absent-variability') {
      // Flat ruler-straight baseline < 2 bpm amplitude + shallow late dip
      const d1 = Math.exp(-Math.pow((x - 295) / 42, 2)) * 18;
      const d2 = Math.exp(-Math.pow((x - 595) / 42, 2)) * 20;
      bpm = 136 + Math.sin(x * 0.25) * 0.9 - (d1 + d2);
      labelNote = 'Absent Baseline Variability (<2 bpm Flat Line) With Shallow Late Decelerations (Category III)';
    } else {
      // moderate-variability + 2 crisp accelerations (15x15)
      const a1 = Math.exp(-Math.pow((x - 220) / 22, 2)) * 24;
      const a2 = Math.exp(-Math.pow((x - 585) / 24, 2)) * 26;
      bpm += a1 + a2;
      labelNote = 'Baseline 138 bpm • Moderate Variability (6–25 bpm) + Two 15×15 Accelerations (Category I)';
    }

    const fy = bpmToY(bpm);
    fhrPath += (x === 52 ? `M ${x},${fy.toFixed(1)}` : ` L ${x},${fy.toFixed(1)}`);
  }

  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;height:auto;border-radius:8px;background:#fffafa;border:1px solid #fecaca;" role="img" aria-label="${esc(title)}">
    <title>${esc(title)}</title>
    <rect x="0" y="0" width="${W}" height="24" fill="#0b2545" />
    <text x="14" y="16" fill="#ffffff" font-family="Inter, sans-serif" font-size="11.5" font-weight="700">${esc(title)}</text>
    <text x="${W - 14}" y="16" text-anchor="end" fill="#93c5fd" font-family="Inter, sans-serif" font-size="10.5" font-weight="700">EFM • 3 cm/min • Top: FHR (bpm) | Bottom: UC (mmHg)</text>
    <!-- Normal 110-160 bpm shaded band -->
    <rect x="50" y="${bpmToY(160).toFixed(1)}" width="730" height="${(bpmToY(110) - bpmToY(160)).toFixed(1)}" fill="#dcfce7" opacity="0.45" />
    ${grid}
    <path d="${fhrPath}" fill="none" stroke="#0f172a" stroke-width="2" stroke-linejoin="round" />
    <path d="${tocoPath}" fill="none" stroke="#0369a1" stroke-width="2.1" stroke-linejoin="round" />
    <text x="58" y="190" fill="#475569" font-family="Inter, sans-serif" font-size="9.5" font-weight="800">UTERINE TOCODYNAMOMETER (mmHg) — 2 Contractions (68–72 mmHg)</text>
    <rect x="0" y="280" width="${W}" height="20" fill="#f8fafc" />
    <text x="14" y="294" fill="#0f172a" font-family="Inter, sans-serif" font-size="10.5" font-weight="700">${esc(labelNote)}</text>
  </svg>`;
}

function buildMonitorSvg(preset, title) {
  const configs = {
    'shock-sepsis': {
      hr: '128', bp: '78 / 44', map: 'MAP 55', spo2: '91%', rr: '26', extraLabel: 'TEMP / LACTATE', extraVal: '39.2°C • 4.4 mmol/L',
      alert: 'ALERT: HYPOTENSION / MAP < 65 mmHg + HYPERLACTATEMIA'
    },
    'cushing-icp': {
      hr: '48', bp: '192 / 76', map: 'PP 116 mmHg', spo2: '94%', rr: '10 (Irreg)', extraLabel: 'ICP / CPP', extraVal: 'ICP 28 mmHg',
      alert: 'ALERT: WIDENING PULSE PRESSURE + BRADYCARDIA + BRADYPNEA'
    },
    'tamponade-beck': {
      hr: '124', bp: '82 / 64', map: 'PP 18 mmHg', spo2: '93%', rr: '24', extraLabel: 'CVP / JVD', extraVal: 'CVP 19 mmHg',
      alert: 'ALERT: HYPOTENSION + NARROW PULSE PRESSURE + ELEVATED CVP'
    }
  };
  const c = configs[preset] || configs['shock-sepsis'];
  const W = 760;
  const H = 246;

  // Green sinus wave + cyan pleth wave
  let ecgW = 'M 22,82';
  for (let x = 22; x <= 440; x += 68) {
    ecgW += ` L ${x + 12},82 L ${x + 17},52 L ${x + 22},92 L ${x + 27},82 Q ${x + 36},72 ${x + 45},82 L ${x + 64},82`;
  }
  let plethW = 'M 22,158';
  for (let x = 22; x <= 440; x += 68) {
    plethW += ` Q ${x + 18},124 ${x + 34},148 Q ${x + 44},142 ${x + 58},158 L ${x + 68},158`;
  }

  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;height:auto;border-radius:10px;background:#0b1322;border:2px solid #1e293b;" role="img" aria-label="${esc(title)}">
    <title>${esc(title)}</title>
    <rect x="0" y="0" width="${W}" height="30" fill="#13223b" />
    <text x="16" y="19" fill="#f8fafc" font-family="Inter, sans-serif" font-size="12" font-weight="700">${esc(title)}</text>
    <text x="${W - 16}" y="19" text-anchor="end" fill="#38bdf8" font-family="Inter, sans-serif" font-size="10.5" font-weight="700">NGN BEDSIDE TELEMETRY &amp; HEMODYNAMIC MONITOR</text>

    <!-- Waveforms Left -->
    <text x="22" y="50" fill="#4ade80" font-family="Inter, sans-serif" font-size="10" font-weight="800">ECG LEAD II</text>
    <path d="${ecgW}" fill="none" stroke="#4ade80" stroke-width="2.2" stroke-linejoin="round" />

    <text x="22" y="122" fill="#38bdf8" font-family="Inter, sans-serif" font-size="10" font-weight="800">PLETH (SpO2)</text>
    <path d="${plethW}" fill="none" stroke="#38bdf8" stroke-width="2.2" stroke-linejoin="round" />

    <!-- Parameter Grid Right -->
    <rect x="462" y="42" width="136" height="72" rx="6" fill="#0f1b2e" stroke="#22c55e" stroke-width="1" />
    <text x="472" y="58" fill="#86efac" font-family="Inter, sans-serif" font-size="10" font-weight="800">HR (bpm)</text>
    <text x="530" y="100" text-anchor="middle" fill="#4ade80" font-family="Inter, sans-serif" font-size="32" font-weight="900">${esc(c.hr)}</text>

    <rect x="608" y="42" width="136" height="72" rx="6" fill="#0f1b2e" stroke="#38bdf8" stroke-width="1" />
    <text x="618" y="58" fill="#7dd3fc" font-family="Inter, sans-serif" font-size="10" font-weight="800">SpO2 • RR</text>
    <text x="676" y="88" text-anchor="middle" fill="#38bdf8" font-family="Inter, sans-serif" font-size="23" font-weight="900">${esc(c.spo2)}</text>
    <text x="676" y="106" text-anchor="middle" fill="#cbd5e1" font-family="Inter, sans-serif" font-size="11.5" font-weight="700">RR: ${esc(c.rr)} /min</text>

    <rect x="462" y="124" width="136" height="74" rx="6" fill="#0f1b2e" stroke="#f87171" stroke-width="1.2" />
    <text x="472" y="140" fill="#fca5a5" font-family="Inter, sans-serif" font-size="10" font-weight="800">ABP NIBP (mmHg)</text>
    <text x="530" y="169" text-anchor="middle" fill="#f87171" font-family="Inter, sans-serif" font-size="22" font-weight="900">${esc(c.bp)}</text>
    <text x="530" y="188" text-anchor="middle" fill="#fde047" font-family="Inter, sans-serif" font-size="11" font-weight="800">${esc(c.map)}</text>

    <rect x="608" y="124" width="136" height="74" rx="6" fill="#0f1b2e" stroke="#facc15" stroke-width="1.2" />
    <text x="618" y="140" fill="#fde047" font-family="Inter, sans-serif" font-size="10" font-weight="800">${esc(c.extraLabel)}</text>
    <text x="676" y="175" text-anchor="middle" fill="#fef08a" font-family="Inter, sans-serif" font-size="14.5" font-weight="800">${esc(c.extraVal)}</text>

    <!-- Bottom Alarm Strip -->
    <rect x="16" y="208" width="728" height="26" rx="5" fill="#7f1d1d" stroke="#ef4444" stroke-width="1" />
    <text x="380" y="225" text-anchor="middle" fill="#ffffff" font-family="Inter, sans-serif" font-size="11.5" font-weight="800">${esc(c.alert)}</text>
  </svg>`;
}

function buildLabPanelSvg(preset, title) {
  const panels = {
    'dka-panel': [
      { name: 'Arterial pH', val: '7.16', unit: '', ref: '7.35 – 7.45', flag: 'CRITICAL L' },
      { name: 'Arterial PaCO2', val: '24', unit: 'mmHg', ref: '35 – 45', flag: 'LOW' },
      { name: 'Bicarbonate (HCO3-)', val: '11', unit: 'mEq/L', ref: '22 – 26', flag: 'CRITICAL L' },
      { name: 'Serum Glucose', val: '548', unit: 'mg/dL', ref: '70 – 110', flag: 'CRITICAL H' },
      { name: 'Serum Potassium (K+)', val: '5.6', unit: 'mEq/L', ref: '3.5 – 5.0', flag: 'HIGH' },
      { name: 'Anion Gap / Ketones', val: '26 / Large', unit: 'mEq/L', ref: '8 – 12 / Neg', flag: 'HIGH' }
    ],
    'metabolic-alkalosis-ng': [
      { name: 'Arterial pH', val: '7.51', unit: '', ref: '7.35 – 7.45', flag: 'HIGH' },
      { name: 'Arterial PaCO2', val: '46', unit: 'mmHg', ref: '35 – 45', flag: 'HIGH' },
      { name: 'Bicarbonate (HCO3-)', val: '34', unit: 'mEq/L', ref: '22 – 26', flag: 'HIGH' },
      { name: 'Serum Potassium (K+)', val: '2.9', unit: 'mEq/L', ref: '3.5 – 5.0', flag: 'CRITICAL L' },
      { name: 'Serum Chloride (Cl-)', val: '88', unit: 'mEq/L', ref: '98 – 106', flag: 'LOW' }
    ],
    'hyperkalemia-aki': [
      { name: 'Serum Potassium (K+)', val: '6.8', unit: 'mEq/L', ref: '3.5 – 5.0', flag: 'CRITICAL H' },
      { name: 'Serum Creatinine', val: '4.9', unit: 'mg/dL', ref: '0.6 – 1.2', flag: 'CRITICAL H' },
      { name: 'Blood Urea Nitrogen (BUN)', val: '64', unit: 'mg/dL', ref: '10 – 20', flag: 'HIGH' },
      { name: 'Serum Sodium (Na+)', val: '134', unit: 'mEq/L', ref: '136 – 145', flag: 'LOW' },
      { name: 'Serum Calcium (Ca2+)', val: '7.9', unit: 'mg/dL', ref: '9.0 – 10.5', flag: 'LOW' }
    ]
  };
  const rows = panels[preset] || panels['dka-panel'];
  const rowH = 31;
  const H = 68 + rows.length * rowH + 14;
  const W = 760;

  let rowsSvg = '';
  rows.forEach((r, idx) => {
    const y = 66 + idx * rowH;
    const isCrit = r.flag.includes('CRITICAL');
    rowsSvg += `
      <rect x="14" y="${y}" width="732" height="${rowH - 3}" rx="4" fill="${idx % 2 === 0 ? '#f8fafc' : '#ffffff'}" stroke="#e2e8f0" stroke-width="0.8" />
      <text x="26" y="${y + 19}" fill="#0f172a" font-family="Inter, sans-serif" font-size="12" font-weight="700">${esc(r.name)}</text>
      <text x="315" y="${y + 19}" fill="${isCrit ? '#b91c1c' : '#0b2545'}" font-family="Inter, sans-serif" font-size="12.5" font-weight="800">${esc(r.val)} ${esc(r.unit)}</text>
      <text x="485" y="${y + 19}" fill="#64748b" font-family="Inter, sans-serif" font-size="11.5" font-weight="600">${esc(r.ref)}</text>
      <rect x="632" y="${y + 5}" width="102" height="19" rx="9" fill="${isCrit ? '#fee2e2' : '#fef3c7'}" stroke="${isCrit ? '#ef4444' : '#f59e0b'}" stroke-width="0.9" />
      <text x="683" y="${y + 18}" text-anchor="middle" fill="${isCrit ? '#991b1b' : '#92400e'}" font-family="Inter, sans-serif" font-size="10" font-weight="800">${esc(r.flag)}</text>
    `;
  });

  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;height:auto;border-radius:8px;background:#ffffff;border:1px solid #cbd5e1;" role="img" aria-label="${esc(title)}">
    <title>${esc(title)}</title>
    <rect x="0" y="0" width="${W}" height="30" fill="#0b2545" />
    <text x="16" y="19" fill="#ffffff" font-family="Inter, sans-serif" font-size="12" font-weight="700">${esc(title)}</text>
    <text x="${W - 16}" y="19" text-anchor="end" fill="#93c5fd" font-family="Inter, sans-serif" font-size="10.5" font-weight="700">EHR LABORATORY FLOWSHEET</text>
    <rect x="14" y="38" width="732" height="24" rx="4" fill="#ebf1f6" />
    <text x="26" y="54" fill="#0b2545" font-family="Inter, sans-serif" font-size="10.5" font-weight="800">LABORATORY PARAMETER</text>
    <text x="315" y="54" fill="#0b2545" font-family="Inter, sans-serif" font-size="10.5" font-weight="800">RESULT</text>
    <text x="485" y="54" fill="#0b2545" font-family="Inter, sans-serif" font-size="10.5" font-weight="800">REFERENCE RANGE</text>
    <text x="683" y="54" text-anchor="middle" fill="#0b2545" font-family="Inter, sans-serif" font-size="10.5" font-weight="800">STATUS FLAG</text>
    ${rowsSvg}
  </svg>`;
}

function buildBurnChartSvg(preset, title) {
  const is45 = preset === 'parkland-45';
  const W = 760;
  const H = 266;
  // Burn zone highlights (using standard Rule of Nines)
  const burnFill = '#fb923c';
  const burnStroke = '#c2410c';
  const cleanFill = '#f1f5f9';
  const cleanStroke = '#64748b';

  const headFill = is45 ? burnFill : cleanFill;
  const leftArmFill = is45 ? burnFill : cleanFill;
  const rightLegAntFill = is45 ? cleanFill : burnFill;

  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;height:auto;border-radius:8px;background:#ffffff;border:1px solid #cbd5e1;" role="img" aria-label="${esc(title)}">
    <title>${esc(title)}</title>
    <rect x="0" y="0" width="${W}" height="30" fill="#0b2545" />
    <text x="16" y="19" fill="#ffffff" font-family="Inter, sans-serif" font-size="12" font-weight="700">${esc(title)}</text>
    <text x="${W - 16}" y="19" text-anchor="end" fill="#fde047" font-family="Inter, sans-serif" font-size="10.5" font-weight="700">ADULT RULE OF NINES • PARTIAL &amp; FULL-THICKNESS ZONES</text>

    <!-- Anterior Body Figure (Left x=140) -->
    <text x="140" y="48" text-anchor="middle" fill="#0b2545" font-family="Inter, sans-serif" font-size="11.5" font-weight="800">ANTERIOR VIEW</text>
    <circle cx="140" cy="72" r="16" fill="${headFill}" stroke="${is45 ? burnStroke : cleanStroke}" stroke-width="1.6" />
    <text x="140" y="76" text-anchor="middle" fill="#0f172a" font-family="Inter, sans-serif" font-size="9.5" font-weight="800">4.5%</text>
    <!-- Anterior Trunk (18%) -->
    <rect x="115" y="92" width="50" height="72" rx="8" fill="${burnFill}" stroke="${burnStroke}" stroke-width="1.6" />
    <text x="140" y="132" text-anchor="middle" fill="#0f172a" font-family="Inter, sans-serif" font-size="11" font-weight="900">18%</text>
    <!-- Patient's Right Arm (viewer's left) -->
    <rect x="92" y="94" width="18" height="64" rx="7" fill="${burnFill}" stroke="${burnStroke}" stroke-width="1.6" />
    <text x="84" y="128" text-anchor="end" fill="#9a3412" font-family="Inter, sans-serif" font-size="9.5" font-weight="800">4.5%</text>
    <!-- Patient's Left Arm (viewer's right) -->
    <rect x="170" y="94" width="18" height="64" rx="7" fill="${leftArmFill}" stroke="${is45 ? burnStroke : cleanStroke}" stroke-width="1.6" />
    <text x="196" y="128" fill="#0f172a" font-family="Inter, sans-serif" font-size="9.5" font-weight="800">4.5%</text>
    <!-- Anterior Right Leg (viewer's left) -->
    <rect x="116" y="168" width="21" height="74" rx="7" fill="${rightLegAntFill}" stroke="${!is45 ? burnStroke : cleanStroke}" stroke-width="1.6" />
    <text x="126.5" y="208" text-anchor="middle" fill="#0f172a" font-family="Inter, sans-serif" font-size="9.5" font-weight="800">9%</text>
    <!-- Anterior Left Leg (viewer's right) -->
    <rect x="143" y="168" width="21" height="74" rx="7" fill="${cleanFill}" stroke="${cleanStroke}" stroke-width="1.6" />
    <text x="153.5" y="208" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="9.5" font-weight="700">9%</text>

    <!-- Posterior Body Figure (Center x=350) -->
    <text x="350" y="48" text-anchor="middle" fill="#0b2545" font-family="Inter, sans-serif" font-size="11.5" font-weight="800">POSTERIOR VIEW</text>
    <circle cx="350" cy="72" r="16" fill="${headFill}" stroke="${is45 ? burnStroke : cleanStroke}" stroke-width="1.6" />
    <text x="350" y="76" text-anchor="middle" fill="#0f172a" font-family="Inter, sans-serif" font-size="9.5" font-weight="800">4.5%</text>
    <!-- Posterior Trunk (18%) -->
    <rect x="325" y="92" width="50" height="72" rx="8" fill="${cleanFill}" stroke="${cleanStroke}" stroke-width="1.6" />
    <text x="350" y="132" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="10.5" font-weight="700">18%</text>
    <!-- Posterior Left Arm (viewer's left) -->
    <rect x="302" y="94" width="18" height="64" rx="7" fill="${leftArmFill}" stroke="${is45 ? burnStroke : cleanStroke}" stroke-width="1.6" />
    <text x="294" y="128" text-anchor="end" fill="#0f172a" font-family="Inter, sans-serif" font-size="9.5" font-weight="800">4.5%</text>
    <!-- Posterior Right Arm (viewer's right) -->
    <rect x="380" y="94" width="18" height="64" rx="7" fill="${burnFill}" stroke="${burnStroke}" stroke-width="1.6" />
    <text x="406" y="128" fill="#9a3412" font-family="Inter, sans-serif" font-size="9.5" font-weight="800">4.5%</text>
    <!-- Posterior Legs -->
    <rect x="326" y="168" width="21" height="74" rx="7" fill="${cleanFill}" stroke="${cleanStroke}" stroke-width="1.6" />
    <text x="336.5" y="208" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="9.5" font-weight="700">9%</text>
    <rect x="353" y="168" width="21" height="74" rx="7" fill="${cleanFill}" stroke="${cleanStroke}" stroke-width="1.6" />
    <text x="363.5" y="208" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="9.5" font-weight="700">9%</text>

    <!-- Chart Legend & Patient Data Box (Right) -->
    <rect x="462" y="54" width="278" height="190" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" />
    <text x="476" y="76" fill="#0b2545" font-family="Inter, sans-serif" font-size="12" font-weight="800">INJURY ASSESSMENT CUES</text>
    <rect x="476" y="90" width="16" height="16" rx="3" fill="${burnFill}" stroke="${burnStroke}" stroke-width="1.2" />
    <text x="500" y="102" fill="#0f172a" font-family="Inter, sans-serif" font-size="11.5" font-weight="700">Shaded = Deep Partial / Full-Thickness</text>
    <rect x="476" y="114" width="16" height="16" rx="3" fill="${cleanFill}" stroke="${cleanStroke}" stroke-width="1.2" />
    <text x="500" y="126" fill="#475569" font-family="Inter, sans-serif" font-size="11.5" font-weight="600">Unshaded = Intact / Superficial Only</text>
    <line x1="476" y1="142" x2="726" y2="142" stroke="#cbd5e1" stroke-width="1" />
    <text x="476" y="162" fill="#0b2545" font-family="Inter, sans-serif" font-size="11.5" font-weight="700">${is45 ? 'Burned Zones: Ant Trunk (18%)' : 'Burned Zones: Ant Trunk (18%)'}</text>
    <text x="476" y="179" fill="#0b2545" font-family="Inter, sans-serif" font-size="11.5" font-weight="700">${is45 ? '+ Entire R Arm (9%) + Entire L Arm (9%)' : '+ Entire Right Arm (4.5%+4.5% = 9%)'}</text>
    <text x="476" y="196" fill="#0b2545" font-family="Inter, sans-serif" font-size="11.5" font-weight="700">${is45 ? '+ Entire Head & Neck (9%) | Wt: 70 kg' : '+ Anterior Right Leg (9%) | Wt: 80 kg'}</text>
    <rect x="476" y="208" width="250" height="24" rx="5" fill="#fef3c7" stroke="#f59e0b" stroke-width="1" />
    <text x="601" y="224" text-anchor="middle" fill="#92400e" font-family="Inter, sans-serif" font-size="11" font-weight="800">Calculate %TBSA &amp; 24-Hr Parkland Rate</text>
  </svg>`;
}

function buildAnatomySvg(preset, title) {
  const W = 760;
  const H = 280;

  if (preset === 'ventrogluteal-im') {
    return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;height:auto;border-radius:8px;background:#f8fafc;border:1px solid #cbd5e1;" role="img" aria-label="${esc(title)}">
      <title>${esc(title)}</title>
      <rect x="0" y="0" width="${W}" height="30" fill="#0b2545" />
      <text x="16" y="19" fill="#ffffff" font-family="Inter, sans-serif" font-size="12" font-weight="700">${esc(title)}</text>
      <text x="${W - 16}" y="19" text-anchor="end" fill="#93c5fd" font-family="Inter, sans-serif" font-size="10.5" font-weight="700">LATERAL HIP ANATOMY • HOT-SPOT LANDMARK</text>

      <!-- Lateral Hip Contour (Patient lying on side, head left, thigh right-down) -->
      <path d="M 110,170 C 125,85 215,48 355,46 C 485,44 590,74 652,135 L 668,248 L 118,248 Z" fill="#fff7ed" stroke="#94a3b8" stroke-width="2" />

      <!-- Iliac Crest Superior Curve -->
      <path d="M 278,94 Q 390,56 502,90" fill="none" stroke="#b45309" stroke-width="4" stroke-linecap="round" />
      <text x="390" y="64" text-anchor="middle" fill="#92400e" font-family="Inter, sans-serif" font-size="11" font-weight="800">Iliac Crest</text>

      <!-- Anterior Superior Iliac Spine (ASIS - anterior/right) -->
      <circle cx="496" cy="116" r="10" fill="#fef3c7" stroke="#d97706" stroke-width="2" />
      <text x="514" y="114" fill="#92400e" font-family="Inter, sans-serif" font-size="11" font-weight="800">ASIS (Anterior Iliac Spine)</text>

      <!-- Greater Trochanter of Femur -->
      <ellipse cx="385" cy="202" rx="34" ry="22" fill="#e2e8f0" stroke="#475569" stroke-width="2" />
      <line x1="385" y1="224" x2="405" y2="262" stroke="#64748b" stroke-width="10" stroke-linecap="round" opacity="0.45" />
      <text x="385" y="206" text-anchor="middle" fill="#0f172a" font-family="Inter, sans-serif" font-size="10.5" font-weight="800">Greater Trochanter</text>

      <!-- Posterior Gluteus Maximus & Sciatic Nerve Danger Zone (Left/Posterior) -->
      <path d="M 235,108 Q 212,175 232,248" fill="none" stroke="#dc2626" stroke-width="3.2" stroke-dasharray="6 4" />
      <text x="206" y="182" text-anchor="end" fill="#b91c1c" font-family="Inter, sans-serif" font-size="10.5" font-weight="800">Sciatic Nerve</text>
      <text x="206" y="196" text-anchor="end" fill="#b91c1c" font-family="Inter, sans-serif" font-size="9.5" font-weight="700">(Posterior / Unsafe)</text>

      <!-- Subtle dashed triangle cue connecting Trochanter -> ASIS -> Iliac Crest (no answer text!) -->
      <polygon points="385,180 482,118 362,88" fill="none" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 4" opacity="0.65" />

      <!-- Anterolateral Vastus Lateralis Reference far right -->
      <text x="582" y="208" fill="#475569" font-family="Inter, sans-serif" font-size="10.5" font-weight="700">Anterior Thigh</text>
      <text x="582" y="222" fill="#475569" font-family="Inter, sans-serif" font-size="9.5" font-weight="600">(Distal Lateral)</text>

      <rect x="0" y="256" width="${W}" height="24" fill="#f1f5f9" />
      <text x="16" y="272" fill="#0b2545" font-family="Inter, sans-serif" font-size="11" font-weight="700">Click directly on the anatomical muscle pocket formed within the trochanter-ASIS-iliac crest V-triangle.</text>
    </svg>`;
  }

  // Default: 'auscultation-chest' Anterior Thoracic Rib Cage & ICS Map
  const ribYs = [74, 102, 130, 158, 186, 214];
  let ribsSvg = '';
  ribYs.forEach((ry, idx) => {
    const icsNum = idx + 1;
    // Right ribs (viewer left) & Left ribs (viewer right)
    ribsSvg += `
      <path d="M 358,${ry} Q 255,${ry + 10} 200,${ry - 6}" fill="none" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round" />
      <path d="M 402,${ry} Q 505,${ry + 10} 560,${ry - 6}" fill="none" stroke="#cbd5e1" stroke-width="10" stroke-linecap="round" />
    `;
    if (icsNum <= 5) {
      const icsY = ry + 14;
      const ord = icsNum === 1 ? '1st' : icsNum === 2 ? '2nd' : icsNum === 3 ? '3rd' : `${icsNum}th`;
      ribsSvg += `<text x="172" y="${icsY + 4}" text-anchor="end" fill="#475569" font-family="Inter, sans-serif" font-size="10" font-weight="800">${ord} ICS</text>`;
      ribsSvg += `<text x="588" y="${icsY + 4}" fill="#475569" font-family="Inter, sans-serif" font-size="10" font-weight="800">${ord} ICS</text>`;
    }
  });

  return `<svg viewBox="0 0 ${W} ${H}" width="100%" style="display:block;height:auto;border-radius:8px;background:#ffffff;border:1px solid #cbd5e1;" role="img" aria-label="${esc(title)}">
    <title>${esc(title)}</title>
    <rect x="0" y="0" width="${W}" height="30" fill="#0b2545" />
    <text x="16" y="19" fill="#ffffff" font-family="Inter, sans-serif" font-size="12" font-weight="700">${esc(title)}</text>
    <text x="${W - 16}" y="19" text-anchor="end" fill="#93c5fd" font-family="Inter, sans-serif" font-size="10.5" font-weight="700">ANTERIOR THORAX • HOT-SPOT LANDMARK</text>

    <!-- Torso Silhouette -->
    <path d="M 185,46 L 575,46 Q 605,82 588,246 L 172,246 Q 155,82 185,46 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.6" />

    <!-- Right & Left Patient Labels -->
    <text x="206" y="60" fill="#64748b" font-family="Inter, sans-serif" font-size="10" font-weight="800">PATIENT RIGHT</text>
    <text x="554" y="60" text-anchor="end" fill="#64748b" font-family="Inter, sans-serif" font-size="10" font-weight="800">PATIENT LEFT</text>

    <!-- Clavicles -->
    <path d="M 358,54 Q 275,44 198,64" fill="none" stroke="#94a3b8" stroke-width="6" stroke-linecap="round" />
    <path d="M 402,54 Q 485,44 562,64" fill="none" stroke="#94a3b8" stroke-width="6" stroke-linecap="round" />

    <!-- Ribs & ICS Guides -->
    ${ribsSvg}

    <!-- Sternum -->
    <rect x="360" y="54" width="40" height="148" rx="12" fill="#e2e8f0" stroke="#64748b" stroke-width="1.6" />
    <polygon points="380,202 371,222 389,222" fill="#cbd5e1" stroke="#64748b" stroke-width="1.2" />
    <text x="380" y="132" text-anchor="middle" fill="#334155" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" transform="rotate(-90 380 132)">STERNUM</text>

    <!-- Midsternal & Left Midclavicular Line Guides -->
    <line x1="460" y1="52" x2="460" y2="242" stroke="#0b6bdb" stroke-width="1.4" stroke-dasharray="5 4" />
    <text x="464" y="238" fill="#0b6bdb" font-family="Inter, sans-serif" font-size="10" font-weight="800">Left Midclavicular Line (MCL)</text>

    <!-- Subtle faint heart silhouette behind left ribs 3-5 -->
    <path d="M 378,108 C 412,96 456,126 458,180 C 425,198 378,186 364,158 Z" fill="#fee2e2" stroke="#f87171" stroke-width="1.2" opacity="0.55" />

    <!-- Sternal border neutral marker dots (unlabeled so student genuinely selects the right ICS!) -->
    <circle cx="348" cy="116" r="5" fill="#94a3b8" opacity="0.55" />
    <circle cx="412" cy="116" r="5" fill="#94a3b8" opacity="0.55" />
    <circle cx="412" cy="144" r="5" fill="#94a3b8" opacity="0.55" />
    <circle cx="412" cy="172" r="5" fill="#94a3b8" opacity="0.55" />
    <circle cx="460" cy="200" r="5" fill="#94a3b8" opacity="0.55" />

    <rect x="0" y="256" width="${W}" height="24" fill="#f1f5f9" />
    <text x="16" y="272" fill="#0b2545" font-family="Inter, sans-serif" font-size="11" font-weight="700">Click the exact intercostal space &amp; line landmark specified in the clinical prompt.</text>
  </svg>`;
}

export const CLINICAL_EXHIBIT_CATALOG = [
  { key: 'ecg:inferior-rv-stemi', type: 'ecg', preset: 'inferior-rv-stemi', title: '12-Lead Strip: Inferior / Right Ventricular STEMI (Leads II, III, aVF + V4R)', calibration: '25 mm/s • 10 mm/mV' },
  { key: 'ecg:anterior-stemi', type: 'ecg', preset: 'anterior-stemi', title: '12-Lead Strip: Anterior Wall STEMI (Leads V2–V4)', calibration: '25 mm/s • 10 mm/mV' },
  { key: 'ecg:svt', type: 'ecg', preset: 'svt', title: 'Cardiac Telemetry: Supraventricular Tachycardia (SVT, 194 bpm)', calibration: '25 mm/s • 10 mm/mV' },
  { key: 'ecg:ventricular-tachycardia', type: 'ecg', preset: 'ventricular-tachycardia', title: 'Cardiac Telemetry: Monomorphic Ventricular Tachycardia (168 bpm)', calibration: '25 mm/s • 10 mm/mV' },
  { key: 'ecg:atrial-fibrillation', type: 'ecg', preset: 'atrial-fibrillation', title: 'Cardiac Telemetry: Atrial Fibrillation With Rapid Ventricular Response', calibration: '25 mm/s • 10 mm/mV' },
  { key: 'ecg:sinus-bradycardia', type: 'ecg', preset: 'sinus-bradycardia', title: 'Cardiac Telemetry: Symptomatic Sinus Bradycardia (42 bpm)', calibration: '25 mm/s • 10 mm/mV' },
  { key: 'ecg:third-degree-block', type: 'ecg', preset: 'third-degree-block', title: 'Cardiac Telemetry: Complete Third-Degree AV Heart Block', calibration: '25 mm/s • 10 mm/mV' },
  { key: 'ecg:torsades', type: 'ecg', preset: 'torsades', title: 'Cardiac Telemetry: Polymorphic VTach (Torsades de Pointes)', calibration: '25 mm/s • 10 mm/mV' },
  { key: 'ecg:hyperkalemia-peaked-t', type: 'ecg', preset: 'hyperkalemia-peaked-t', title: 'Cardiac Telemetry: Hyperkalemia Peaked T Waves & Widened QRS', calibration: '25 mm/s • 10 mm/mV' },
  { key: 'med-syringe:insulin-regular-14u', type: 'med-syringe', preset: 'insulin-regular-14u', title: 'U-100 Regular Insulin Vial & Drawn Syringe Exhibit', calibration: 'U-100 • 100 units/mL' },
  { key: 'med-syringe:insulin-mix-28u', type: 'med-syringe', preset: 'insulin-mix-28u', title: 'Mixed Regular + NPH Insulin U-100 Syringe Preparation', calibration: 'Clear Before Cloudy' },
  { key: 'med-syringe:heparin-08ml', type: 'med-syringe', preset: 'heparin-08ml', title: 'Heparin Sodium Vial & Calibrated 3 mL Syringe', calibration: '5,000 units/mL' },
  { key: 'med-syringe:morphine-04ml', type: 'med-syringe', preset: 'morphine-04ml', title: 'Morphine Sulfate High-Alert Opioid Vial & 3 mL Syringe', calibration: '10 mg/mL' },
  { key: 'med-syringe:digoxin-mar-05ml', type: 'med-syringe', preset: 'digoxin-mar-05ml', title: 'Digoxin MAR Order, Vial & Bedside Hold Audit', calibration: '0.25 mg/mL' },
  { key: 'med-syringe:epi-anaphylaxis-03ml', type: 'med-syringe', preset: 'epi-anaphylaxis-03ml', title: 'Epinephrine 1 mg/mL IM Anaphylaxis Vial & 1 mL Syringe', calibration: '1 mg/mL (1:1,000)' },
  { key: 'fhr-toco:early-decel', type: 'fhr-toco', preset: 'early-decel', title: 'FHR & Tocodynamometer Strip: Early Decelerations', calibration: '3 cm/min • EFM' },
  { key: 'fhr-toco:late-decel', type: 'fhr-toco', preset: 'late-decel', title: 'FHR & Tocodynamometer Strip: Late Decelerations', calibration: '3 cm/min • EFM' },
  { key: 'fhr-toco:variable-decel', type: 'fhr-toco', preset: 'variable-decel', title: 'FHR & Tocodynamometer Strip: Variable Decelerations', calibration: '3 cm/min • EFM' },
  { key: 'fhr-toco:absent-variability', type: 'fhr-toco', preset: 'absent-variability', title: 'FHR & Tocodynamometer Strip: Absent Variability (Category III)', calibration: '3 cm/min • EFM' },
  { key: 'fhr-toco:moderate-variability', type: 'fhr-toco', preset: 'moderate-variability', title: 'FHR & Tocodynamometer Strip: Moderate Variability + Accelerations', calibration: '3 cm/min • EFM' },
  { key: 'monitor:shock-sepsis', type: 'monitor', preset: 'shock-sepsis', title: 'NGN Bedside ICU Monitor: Septic Shock & Hypoperfusion', calibration: 'Telemetry + NIBP' },
  { key: 'monitor:cushing-icp', type: 'monitor', preset: 'cushing-icp', title: 'NGN Neuro ICU Monitor: Elevated ICP & Cushing Triad', calibration: 'Telemetry + ICP' },
  { key: 'monitor:tamponade-beck', type: 'monitor', preset: 'tamponade-beck', title: 'NGN Critical Care Monitor: Cardiac Tamponade / Beck Triad', calibration: 'Telemetry + CVP' },
  { key: 'lab-panel:dka-panel', type: 'lab-panel', preset: 'dka-panel', title: 'EHR Critical Lab Flowsheet: DKA ABG & Electrolyte Panel', calibration: 'Critical Chemistry' },
  { key: 'lab-panel:metabolic-alkalosis-ng', type: 'lab-panel', preset: 'metabolic-alkalosis-ng', title: 'EHR ABG & Electrolyte Flowsheet: Prolonged NG Suctioning', calibration: 'ABG + BMP' },
  { key: 'lab-panel:hyperkalemia-aki', type: 'lab-panel', preset: 'hyperkalemia-aki', title: 'EHR Renal & Electrolyte Flowsheet: Acute Kidney Injury Hyperkalemia', calibration: 'BMP Critical' },
  { key: 'burn-chart:parkland-36', type: 'burn-chart', preset: 'parkland-36', title: 'Rule of Nines Adult Burn Chart (36% TBSA • 80 kg)', calibration: 'Parkland Calculation' },
  { key: 'burn-chart:parkland-45', type: 'burn-chart', preset: 'parkland-45', title: 'Rule of Nines Adult Burn Chart (45% TBSA + Facial/Arm)', calibration: 'Airway & TBSA' },
  { key: 'anatomy:auscultation-chest', type: 'anatomy', preset: 'auscultation-chest', title: 'Anterior Thoracic Rib Cage & Auscultation Landmark Map', calibration: 'Hot-Spot Anatomy', defaultHotspot: { xPct: 60.5, yPct: 71.4, rPct: 7.5, label: '5th LICS Left Midclavicular Line (Mitral / Apical PMI)' } },
  { key: 'anatomy:ventrogluteal-im', type: 'anatomy', preset: 'ventrogluteal-im', title: 'Adult Lateral Hip Ventrogluteal IM Injection Landmarks', calibration: 'Hot-Spot Anatomy', defaultHotspot: { xPct: 53.9, yPct: 46.0, rPct: 8.5, label: 'Ventrogluteal V-Triangle Safe IM Muscle Site' } }
];

export function getExhibitCaliperConfig(exhibit) {
  if (!exhibit) return null;
  if (exhibit.type === 'ecg') {
    return {
      mode: 'ecg',
      widthPx: 800,
      secPerPx: 0.008, // 25 mm/s -> 5 px = 1 mm = 0.04 s -> 1 px = 0.008 s
      mmPerPx: 0.2
    };
  }
  if (exhibit.type === 'fhr-toco') {
    return {
      mode: 'fhr',
      widthPx: 800,
      secPerPx: 60 / 72, // 72 px major column = 1 min (60 sec) at 3 cm/min; 18 px minor = 15 sec
      mmPerPx: null
    };
  }
  return null;
}

export function renderClinicalExhibitSvg(exhibit) {
  if (!exhibit || !exhibit.type) return '';
  if (exhibit.type === 'local-image' && exhibit.imageUrl) {
    return '';
  }
  if (!exhibit.preset) return '';
  const title = exhibit.title || 'Clinical Exhibit';
  switch (exhibit.type) {
    case 'ecg':
      return buildEcgSvg(exhibit.preset, title);
    case 'med-syringe':
      return buildMedSyringeSvg(exhibit.preset, title);
    case 'fhr-toco':
      return buildFhrTocoSvg(exhibit.preset, title);
    case 'monitor':
      return buildMonitorSvg(exhibit.preset, title);
    case 'lab-panel':
      return buildLabPanelSvg(exhibit.preset, title);
    case 'burn-chart':
      return buildBurnChartSvg(exhibit.preset, title);
    case 'anatomy':
      return buildAnatomySvg(exhibit.preset, title);
    default:
      return '';
  }
}
