import { matchCategory } from './categoryUtils.js';

export const MIN_PATCH_PIECES = 50;
const RUSH_FEES = Object.freeze({ embroidery: 10, vector: 10, patch: 25 });

export const PATCH_VOLUME_TIERS = Object.freeze([
  { index: 0, tierKey: 'basic', minQty: 50, maxQty: 99, defaultUnitPrice: 3.50, maxStandardInches: 3.5, label: 'Starter Batch (50–99 Pcs)' },
  { index: 1, tierKey: 'standard', minQty: 100, maxQty: 249, defaultUnitPrice: 2.40, maxStandardInches: 4.0, label: 'Standard Batch (100–249 Pcs)' },
  { index: 2, tierKey: 'premium', minQty: 250, maxQty: Infinity, defaultUnitPrice: 1.45, maxStandardInches: 4.0, label: 'Wholesale Bulk (250+ Pcs)' }
]);

export function getPatchVolumeBracket(quantity) {
  const qty = Number(quantity);
  if (!Number.isFinite(qty) || qty < MIN_PATCH_PIECES) return PATCH_VOLUME_TIERS[0];
  if (qty >= 250) return PATCH_VOLUME_TIERS[2];
  if (qty >= 100) return PATCH_VOLUME_TIERS[1];
  return PATCH_VOLUME_TIERS[0];
}

export function validateAndPricePatchSize(patchWidth, patchHeight) {
  if (patchWidth === undefined && patchHeight === undefined) {
    return {
      valid: true,
      maxDimension: null,
      isOversized: false,
      surchargeRate: 0,
      sizeBandLabel: 'Standard Size (Up to 4")'
    };
  }
  const w = Number(patchWidth);
  const h = Number(patchHeight);
  if (!Number.isFinite(w) || !Number.isFinite(h) || w < 0.5 || w > 24 || h < 0.5 || h > 24) {
    return {
      valid: false,
      maxDimension: null,
      isOversized: false,
      surchargeRate: 0,
      sizeBandLabel: 'Invalid dimensions (0.5"–24" allowed)'
    };
  }
  const maxDimension = Math.max(w, h);
  if (maxDimension < 5) {
    return {
      valid: true,
      maxDimension,
      isOversized: false,
      surchargeRate: 0,
      sizeBandLabel: 'Standard Size (Under 5")'
    };
  }
  if (maxDimension < 8) {
    return {
      valid: true,
      maxDimension,
      isOversized: true,
      surchargeRate: 0.40,
      sizeBandLabel: 'Oversized Patch (5"–7.9") · +40%'
    };
  }
  if (maxDimension <= 12) {
    return {
      valid: true,
      maxDimension,
      isOversized: true,
      surchargeRate: 1.00,
      sizeBandLabel: 'Large Jacket Patch (8"–12") · +100%'
    };
  }
  return {
    valid: true,
    maxDimension,
    isOversized: true,
    surchargeRate: 1.50,
    sizeBandLabel: 'Extra-Large Patch (12"+–24") · +150%'
  };
}

export function isDescendingPatchSchedule(tiers) {
  const sortedTiers = Array.isArray(tiers) ? getAvailableTiers(tiers, 'patch') : [];
  if (sortedTiers.length < 3) return false;
  const prices = sortedTiers.slice(0, 3).map((t) => Number(t.price));
  return prices[0] >= prices[1] && prices[1] >= prices[2] && prices[0] > prices[2] && prices[2] > 0;
}

export function resolvePatchTierForQuantity({ tier, tiers, quantity }) {
  const bracket = getPatchVolumeBracket(quantity);
  const sortedTiers = Array.isArray(tiers) ? getAvailableTiers(tiers, 'patch') : [];

  if (sortedTiers.length >= 3) {
    const isDescending = isDescendingPatchSchedule(sortedTiers);
    const matchedTier = sortedTiers[Math.min(bracket.index, sortedTiers.length - 1)] || tier;
    return {
      bracket,
      effectiveTier: matchedTier,
      baseUnitPrice: isDescending ? Number(matchedTier.price) : bracket.defaultUnitPrice
    };
  }

  return {
    bracket,
    effectiveTier: tier,
    baseUnitPrice: bracket.defaultUnitPrice
  };
}

export function buildPackageOrderUrl({ service, tier, packageId, source = 'package_card' } = {}) {
  const normService = String(service || '').toLowerCase().includes('patch') ? 'patch' : 'embroidery';
  const params = new URLSearchParams();
  params.set('service', normService);
  if (tier) params.set('tier', String(tier).toLowerCase().trim());
  if (packageId) params.set('package', String(packageId).trim());
  if (source) params.set('source', String(source).trim());
  return `/order?${params.toString()}`;
}

export function getAvailableTiers(tiers, service) {
  if (!Array.isArray(tiers)) return [];
  return tiers
    .filter((tier) =>
      tier && tier.is_active !== false &&
      matchCategory(tier.service_type, service) &&
      tier.price !== null && tier.price !== undefined && tier.price !== '' &&
      Number.isFinite(Number(tier.price)) && Number(tier.price) > 0
    )
    .sort((a, b) => (Number(a.display_order) || 0) - (Number(b.display_order) || 0));
}

export function getServiceStartingPrice(tiers, service) {
  const prices = getAvailableTiers(tiers, service).map((tier) => Number(tier.price));
  return prices.length ? Math.min(...prices) : null;
}

export function calculatePackageQuote({ tier, tiers, service, quantity, isRush = false, discountPercent = 0, patchWidth, patchHeight }) {
  if (!tier || !getAvailableTiers([tier], service).length) return null;
  const rawQty = Number(quantity);
  if (!Number.isSafeInteger(rawQty) || rawQty < (service === 'patch' ? MIN_PATCH_PIECES : 1) || rawQty > 100000) return null;

  const discountRate = Number.isFinite(Number(discountPercent)) ? Math.max(0, Math.min(100, Number(discountPercent))) : 0;
  const rush = isRush ? (RUSH_FEES[service] ?? 0) : 0;

  if (service === 'patch') {
    const sizeSpec = validateAndPricePatchSize(patchWidth, patchHeight);
    if (!sizeSpec.valid) return null;

    const { bracket, effectiveTier, baseUnitPrice } = resolvePatchTierForQuantity({ tier, tiers, quantity: rawQty });
    const unitPrice = Math.round(baseUnitPrice * (1 + sizeSpec.surchargeRate) * 100) / 100;
    const oversizedSurchargePerPiece = Math.round((unitPrice - baseUnitPrice) * 100) / 100;
    const subtotal = Math.round(unitPrice * rawQty * 100) / 100;
    const discountAmount = Math.round(subtotal * discountRate) / 100;
    const total = Math.round((subtotal - discountAmount + rush) * 100) / 100;
    if (!Number.isFinite(total) || total <= 0) return null;

    return {
      unitPrice,
      baseUnitPrice,
      oversizedSurchargePerPiece,
      oversizedSurchargeRate: sizeSpec.surchargeRate,
      isOversized: sizeSpec.isOversized,
      patchSizeBandLabel: sizeSpec.sizeBandLabel,
      volumeTierLabel: bracket.label,
      subtotal,
      rush,
      total,
      ...(discountRate > 0 ? { discountPercent: discountRate, discountAmount } : {}),
      quantity: rawQty,
      patchPieces: rawQty,
      tierTitle: effectiveTier?.title || tier.title || bracket.label
    };
  }

  const unitPrice = Number(tier.price);
  const subtotal = Math.round(unitPrice * rawQty * 100) / 100;
  const discountAmount = Math.round(subtotal * discountRate) / 100;
  const total = Math.round((subtotal - discountAmount + rush) * 100) / 100;
  if (!Number.isFinite(total) || total <= 0) return null;
  return {
    unitPrice,
    subtotal,
    rush,
    total,
    ...(discountRate > 0 ? { discountPercent: discountRate, discountAmount } : {}),
    quantity: rawQty,
    patchPieces: undefined,
    tierTitle: tier.title || ''
  };
}

export function formatUSD(value) {
  return value !== null && value !== undefined && value !== '' && Number.isFinite(Number(value))
    ? '$' + Number(value).toFixed(2) : 'Pricing unavailable';
}
