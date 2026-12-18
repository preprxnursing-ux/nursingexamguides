import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const LAB_DIR = path.join(ROOT_DIR, 'public', 'clinical-lab');
const MANIFEST_PATH = path.join(LAB_DIR, 'manifest.json');
const IMAGE_EXTS = new Set(['.png', '.jpg', '.jpeg', '.webp', '.svg']);
const RASTER_MAX_BYTES = 250 * 1024;
const CLINICAL_LAB_FOLDERS = [
  'med-surg',
  'fundamentals-wounds',
  'pharmacology',
  'maternity-peds',
  'anatomy-patho',
  'critical-care'
];

const FOLDER_SUBJECT_MAP = {
  'med-surg': 'Medical-Surgical Nursing & Diagnostic Imaging',
  'fundamentals-wounds': 'Fundamentals of Nursing & Positioning',
  'pharmacology': 'Pharmacology & Dosage Calculation',
  'maternity-peds': 'Maternal-Newborn & Pediatric Nursing',
  'anatomy-patho': 'Anatomy, Planes & Pathophysiology',
  'critical-care': 'Critical Care & Emergency Triage'
};

function readImageDimensions(filePath, ext) {
  try {
    const buf = fs.readFileSync(filePath);
    if (ext === '.svg') {
      const text = buf.toString('utf8', 0, Math.min(buf.length, 4096));
      const vb = text.match(/viewBox\s*=\s*["']\s*[\d.-]+\s+[\d.-]+\s+([\d.]+)\s+([\d.]+)\s*["']/i);
      if (vb) return { width: Math.round(Number(vb[1])), height: Math.round(Number(vb[2])) };
      return null;
    }
    if (ext === '.png' && buf.length >= 24 && buf.toString('ascii', 1, 4) === 'PNG') {
      return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
    }
    if ((ext === '.jpg' || ext === '.jpeg') && buf.length >= 4 && buf[0] === 0xff && buf[1] === 0xd8) {
      let offset = 2;
      while (offset + 8 < buf.length) {
        if (buf[offset] !== 0xff) break;
        const marker = buf[offset + 1];
        const segLen = buf.readUInt16BE(offset + 2);
        if (marker === 0xc0 || marker === 0xc1 || marker === 0xc2) {
          return { width: buf.readUInt16BE(offset + 7), height: buf.readUInt16BE(offset + 5) };
        }
        if (segLen < 2) break;
        offset += 2 + segLen;
      }
    }
    if (ext === '.webp' && buf.length >= 30 && buf.toString('ascii', 0, 4) === 'RIFF') {
      const chunk = buf.toString('ascii', 12, 16);
      if (chunk === 'VP8 ') {
        return { width: buf.readUInt16LE(26) & 0x3fff, height: buf.readUInt16LE(28) & 0x3fff };
      }
      if (chunk === 'VP8L') {
        const b = buf.readUInt32LE(21);
        return { width: (b & 0x3fff) + 1, height: ((b >> 14) & 0x3fff) + 1 };
      }
      if (chunk === 'VP8X' && buf.length >= 30) {
        const w = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
        const h = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
        return { width: w, height: h };
      }
    }
  } catch {
    return null;
  }
  return null;
}

function walkImages(dir, relBase = '') {
  if (!fs.existsSync(dir)) return [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  let files = [];
  for (const ent of entries) {
    if (ent.name === 'manifest.json' || ent.name.startsWith('.')) continue;
    const full = path.join(dir, ent.name);
    const rel = relBase ? `${relBase}/${ent.name}` : ent.name;
    if (ent.isDirectory()) {
      files = files.concat(walkImages(full, rel));
    } else if (IMAGE_EXTS.has(path.extname(ent.name).toLowerCase())) {
      files.push({ full, rel });
    }
  }
  return files;
}

export function syncClinicalLab() {
  fs.mkdirSync(LAB_DIR, { recursive: true });
  for (const folder of CLINICAL_LAB_FOLDERS) {
    fs.mkdirSync(path.join(LAB_DIR, folder), { recursive: true });
  }

  let existing = { items: [] };
  if (fs.existsSync(MANIFEST_PATH)) {
    try {
      existing = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));
    } catch {
      existing = { items: [] };
    }
  }
  const existingMap = new Map((existing.items || []).map((it) => [it.file, it]));

  const discovered = walkImages(LAB_DIR);
  const items = discovered.map(({ full, rel }) => {
    const stat = fs.statSync(full);
    const ext = path.extname(rel).toLowerCase();
    const dims = readImageDimensions(full, ext);
    const prev = existingMap.get(rel) || {};
    const sizeKB = Number((stat.size / 1024).toFixed(1));
    const isVector = ext === '.svg';
    const folder = rel.includes('/') ? rel.split('/')[0] : '';
    const optimizeStatus = isVector || stat.size <= RASTER_MAX_BYTES ? 'optimal' : 'compress-recommended';
    const licenseType = prev.licenseType || (isVector ? 'original-svg' : 'Proprietary / Owned');
    const isOwned = String(licenseType).toLowerCase().includes('proprietary') || licenseType === 'original-svg';
    const sourceName = prev.sourceName || (isOwned ? 'NursingExamGuides.com' : '');
    const sourceAttribution = prev.sourceAttribution || prev.attribution || (isOwned ? '© NursingExamGuides.com' : '');
    const attribution = sourceAttribution;
    const legalFlagged = licenseType === 'cc-by' && !attribution.trim();
    const criteriaPassed = prev.criteriaPassed || {
      relevance: !isVector ? false : true,
      significance: !isVector ? false : true,
      accuracy: !isVector ? false : true,
      specificity: !isVector ? false : true,
      examInclusion: !isVector ? false : true
    };
    const allCriteria = Object.values(criteriaPassed).every(Boolean);
    const auditStatus = !legalFlagged && allCriteria && prev.auditStatus === 'verified' ? 'verified' : 'pending';
    const reviewLabel = auditStatus === 'verified' ? 'Verified (5/5 Criteria)' : 'Pending 5/5 Admin Review';
    const cleanBaseTitle = path.basename(rel, ext).replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

    return {
      id: prev.id || rel.replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase(),
      key: `local:${rel}`,
      sourceType: 'local-image',
      folder,
      file: rel,
      url: `/clinical-lab/${rel}`,
      title: prev.title || cleanBaseTitle,
      subject: prev.subject || FOLDER_SUBJECT_MAP[folder] || 'Nursing Clinical Exhibit',
      clinicalFinding: prev.clinicalFinding || '',
      altText: prev.altText || prev.title || cleanBaseTitle,
      rationaleVisualCue: prev.rationaleVisualCue || '',
      category: prev.category || (isVector ? 'vector-exhibit' : 'clinical-image'),
      format: ext.replace('.', '').toUpperCase(),
      sizeBytes: stat.size,
      sizeKB,
      dimensions: dims,
      optimizeStatus,
      sourceName,
      licenseType,
      sourceAttribution,
      attribution,
      legalFlagged,
      criteriaPassed,
      auditStatus,
      reviewLabel,
      assignedUnitIds: Array.isArray(prev.assignedUnitIds) ? prev.assignedUnitIds : [],
      assignedSets: Array.isArray(prev.assignedSets) && prev.assignedSets.length ? prev.assignedSets : ['A'],
      hotspot: prev.hotspot || null,
      recommendation:
        optimizeStatus === 'optimal'
          ? isVector
            ? 'Crisp vector asset; scales cleanly at 200%+ zoom on mobile & desktop.'
            : 'Compact raster asset (<=250 KB); loads quickly on mobile networks.'
          : 'Exceeds 250 KB mobile budget: convert to WebP (q=86-90, max-width 1400px) to preserve zoomed clarity while cutting transfer size.',
      updatedAt: stat.mtime.toISOString()
    };
  });

  const manifest = {
    version: 1,
    syncedAt: new Date().toISOString(),
    directory: 'public/clinical-lab',
    totalAssets: items.length,
    optimizationPolicy: {
      preferredFormats: ['SVG', 'WebP', 'PNG'],
      targetMaxWidthPx: 1400,
      targetMaxRasterSizeKB: 250,
      zoomClarityNote:
        'Keep medical grids, ECG calipers, and syringe tick marks at >=1200px width (or vector SVG) and compress rasters to WebP q=88 so mobile zoom stays sharp and payload stays small.'
    },
    items
  };

  fs.writeFileSync(MANIFEST_PATH, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
  return manifest;
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  const manifest = syncClinicalLab();
  console.log(`Synced public/clinical-lab/manifest.json: ${manifest.totalAssets} local image asset(s) registered.`);
  for (const item of manifest.items) {
    console.log(` - ${item.file} (${item.format}, ${item.sizeKB} KB, ${item.optimizeStatus})`);
  }
}
