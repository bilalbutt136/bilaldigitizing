/**
 * Package Size Resolution & Formatting Utility
 * Extracts and maps accurate physical size boundaries for every package tier
 * across Embroidery Digitizing and Custom Patches.
 */

export const getPackageSizeInfo = (pkg, service = 'embroidery', index = 0) => {
  if (pkg?.sizeLimit) {
    return {
      limit: pkg.sizeLimit,
      label: pkg.sizeLabel || pkg.sizeLimit,
      maxInches: pkg.maxSizeInches || 4.0,
      examples: pkg.sizeExamples || ''
    };
  }

  const isPatch = String(service || '').toLowerCase().includes('patch');
  const titleText = String(pkg?.title || '').toLowerCase();
  const bodyText = `${pkg?.title || ''} ${pkg?.subtitle || ''} ${(pkg?.features || []).join(' ')}`.toLowerCase();

  // Check explicit size or tier tokens using word boundaries so words like
  // "production" or "proof" never falsely match "pro".
  const isLarge =
    /\b(12"|12\s*x\s*12|full back|3d puff|premium|wholesale|500\+)\b/i.test(bodyText) ||
    /\b(pro)\b/i.test(titleText);

  const isMedium =
    !isLarge &&
    (/\b(7"|7\s*x\s*7|jacket|sleeve|mid-size|mid size|standard|popular)\b/i.test(bodyText));

  const isSmall =
    !isLarge &&
    !isMedium &&
    (/\b(4"|4\s*x\s*4|cap|left chest|small|basic|sample)\b/i.test(bodyText));

  if (isLarge || (!isSmall && !isMedium && index >= 2)) {
    return {
      limit: isPatch ? 'Up to 5" × 5"+' : 'Up to 12" × 12"',
      label: isPatch ? 'Large (Up to 5"+)' : 'Full Back (Up to 12")',
      maxInches: isPatch ? 5.0 : 12.0,
      examples: isPatch ? 'Back / Tactical Patches' : 'Jacket Back, Hoodies & Oversized'
    };
  }

  if (isMedium || (!isSmall && index === 1)) {
    return {
      limit: isPatch ? 'Up to 4" × 4"' : 'Up to 7" × 7"',
      label: isPatch ? 'Medium (Up to 4")' : 'Mid-Size (Up to 7")',
      maxInches: isPatch ? 4.0 : 7.0,
      examples: isPatch ? 'Uniform & Sleeve Patches' : 'Jacket Front, Sleeves & Bags'
    };
  }

  return {
    limit: isPatch ? 'Up to 3" × 3"' : 'Up to 4" × 4"',
    label: isPatch ? 'Standard (Up to 3")' : 'Small / Cap (Up to 4")',
    maxInches: isPatch ? 3.0 : 4.0,
    examples: isPatch ? 'Cap & Pocket Patches' : 'Caps, Polos, Visors & Left Chest'
  };
};
