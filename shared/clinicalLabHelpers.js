// Shared Clinical Image Lab 5-Point Audit, Legal Attribution & Quick-Assign Validation

export const DEFAULT_FIVE_CRITERIA = {
  relevance: true,
  significance: true,
  accuracy: true,
  specificity: true,
  examInclusion: true
};

export function checkAllFiveCriteria(criteria) {
  if (!criteria || typeof criteria !== 'object') return false;
  return Boolean(
    criteria.relevance &&
    criteria.significance &&
    criteria.accuracy &&
    criteria.specificity &&
    criteria.examInclusion
  );
}

export function isCcByFlagged(licenseType, attribution) {
  return String(licenseType || '').toLowerCase() === 'cc-by' && !String(attribution || '').trim();
}

export function buildClinicalLabPayload({ manifest = {}, overrides = {}, svgCatalog = [] }) {
  const localRaw = Array.isArray(manifest.items) ? manifest.items : [];

  const localItems = localRaw.map((item) => {
    const key = item.key || `local:${item.file}`;
    const ov = overrides[key] || {};
    const licenseType = ov.licenseType ?? item.licenseType ?? 'public-domain';
    const attribution = ov.attribution ?? item.attribution ?? '';
    const criteriaPassed = ov.criteriaPassed ?? item.criteriaPassed ?? {
      relevance: false,
      significance: false,
      accuracy: false,
      specificity: false,
      examInclusion: false
    };
    const legalFlagged = isCcByFlagged(licenseType, attribution);
    const allFive = checkAllFiveCriteria(criteriaPassed);
    const desiredStatus = ov.auditStatus ?? item.auditStatus ?? 'pending';
    const auditStatus = !legalFlagged && allFive && desiredStatus === 'verified' ? 'verified' : 'pending';

    return {
      ...item,
      key,
      sourceType: 'local-image',
      licenseType,
      attribution,
      legalFlagged,
      criteriaPassed,
      auditStatus,
      assignedUnitIds: Array.isArray(ov.assignedUnitIds) ? ov.assignedUnitIds : (item.assignedUnitIds || []),
      assignedSets: Array.isArray(ov.assignedSets) && ov.assignedSets.length ? ov.assignedSets : (item.assignedSets || ['A']),
      hotspot: ov.hotspot ?? item.hotspot ?? null
    };
  });

  const svgItems = svgCatalog.map((item) => {
    const ov = overrides[item.key] || {};
    const licenseType = ov.licenseType ?? 'original-svg';
    const attribution = ov.attribution ?? 'NursingExamGuides.com Calibrated Vector Diagram';
    const criteriaPassed = ov.criteriaPassed ?? { ...DEFAULT_FIVE_CRITERIA };
    const legalFlagged = isCcByFlagged(licenseType, attribution);
    const allFive = checkAllFiveCriteria(criteriaPassed);
    const desiredStatus = ov.auditStatus ?? 'verified';
    const auditStatus = !legalFlagged && allFive && desiredStatus === 'verified' ? 'verified' : 'pending';

    return {
      ...item,
      sourceType: 'exact-svg',
      licenseType,
      attribution,
      legalFlagged,
      criteriaPassed,
      auditStatus,
      assignedUnitIds: Array.isArray(ov.assignedUnitIds) ? ov.assignedUnitIds : [],
      assignedSets: Array.isArray(ov.assignedSets) && ov.assignedSets.length ? ov.assignedSets : ['A'],
      hotspot: ov.hotspot ?? item.defaultHotspot ?? null
    };
  });

  const combined = [...localItems, ...svgItems];
  const verifiedCount = combined.filter((i) => i.auditStatus === 'verified').length;
  const pendingCount = combined.filter((i) => i.auditStatus !== 'verified').length;
  const ccByFlaggedCount = combined.filter((i) => i.legalFlagged).length;

  return {
    manifest: {
      ...manifest,
      totalAssets: localItems.length,
      items: localItems
    },
    svgCatalog: svgItems,
    summary: {
      totalExhibits: combined.length,
      localCount: localItems.length,
      svgCount: svgItems.length,
      verifiedCount,
      pendingCount,
      ccByFlaggedCount
    }
  };
}
