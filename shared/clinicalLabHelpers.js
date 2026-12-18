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

export const PROPRIETARY_LICENSE = 'Proprietary / Owned';
export const DEFAULT_OWNED_SOURCE_NAME = 'NursingExamGuides.com';
export const DEFAULT_OWNED_ATTRIBUTION = '© NursingExamGuides.com';

export function isCcByFlagged(licenseType, attribution) {
  return String(licenseType || '').toLowerCase() === 'cc-by' && !String(attribution || '').trim();
}

export function buildClinicalLabPayload({ manifest = {}, overrides = {}, svgCatalog = [] }) {
  const localRaw = Array.isArray(manifest.items) ? manifest.items : [];

  const localItems = localRaw.map((item) => {
    const key = item.key || `local:${item.file}`;
    const ov = overrides[key] || {};
    const licenseType = ov.licenseType ?? item.licenseType ?? PROPRIETARY_LICENSE;
    const isOwned = String(licenseType).toLowerCase().includes('proprietary');
    const sourceName = ov.sourceName ?? item.sourceName ?? (isOwned ? DEFAULT_OWNED_SOURCE_NAME : '');
    const sourceAttribution =
      ov.sourceAttribution ??
      item.sourceAttribution ??
      ov.attribution ??
      item.attribution ??
      (isOwned ? DEFAULT_OWNED_ATTRIBUTION : '');
    const attribution = sourceAttribution;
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
    const reviewLabel = auditStatus === 'verified' ? 'Verified (5/5 Criteria)' : 'Pending 5/5 Admin Review';

    return {
      ...item,
      key,
      sourceType: 'local-image',
      sourceName,
      licenseType,
      sourceAttribution,
      attribution,
      subject: item.subject || '',
      clinicalFinding: item.clinicalFinding || '',
      altText: item.altText || item.title || '',
      rationaleVisualCue: item.rationaleVisualCue || '',
      legalFlagged,
      criteriaPassed,
      auditStatus,
      reviewLabel,
      assignedUnitIds: Array.isArray(ov.assignedUnitIds) ? ov.assignedUnitIds : (item.assignedUnitIds || []),
      assignedSets: Array.isArray(ov.assignedSets) && ov.assignedSets.length ? ov.assignedSets : (item.assignedSets || ['A']),
      hotspot: ov.hotspot ?? item.hotspot ?? null
    };
  });

  const svgItems = svgCatalog.map((item) => {
    const ov = overrides[item.key] || {};
    const licenseType = ov.licenseType ?? 'original-svg';
    const sourceName = ov.sourceName ?? DEFAULT_OWNED_SOURCE_NAME;
    const sourceAttribution = ov.sourceAttribution ?? ov.attribution ?? '© NursingExamGuides.com Calibrated Vector Diagram';
    const attribution = sourceAttribution;
    const criteriaPassed = ov.criteriaPassed ?? { ...DEFAULT_FIVE_CRITERIA };
    const legalFlagged = isCcByFlagged(licenseType, attribution);
    const allFive = checkAllFiveCriteria(criteriaPassed);
    const desiredStatus = ov.auditStatus ?? 'verified';
    const auditStatus = !legalFlagged && allFive && desiredStatus === 'verified' ? 'verified' : 'pending';
    const reviewLabel = auditStatus === 'verified' ? 'Verified (5/5 Criteria)' : 'Pending 5/5 Admin Review';

    return {
      ...item,
      sourceType: 'exact-svg',
      sourceName,
      licenseType,
      sourceAttribution,
      attribution,
      legalFlagged,
      criteriaPassed,
      auditStatus,
      reviewLabel,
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
