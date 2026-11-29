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

  // Prioritize explicit tier/size tokens in titleText so body phrases like
  // "Standard Backing Options" on a Sample tier never misclassify it as Medium.
  const titleIsLarge = /\b(12"|12\s*x\s*12|5"|5\s*x\s*5|full back|3d puff|premium|pro|wholesale|large)\b/i.test(titleText);
  const titleIsMedium = !titleIsLarge && /\b(7"|7\s*x\s*7|standard|medium|mid-size|mid size)\b/i.test(titleText);
  const titleIsSmall = !titleIsLarge && !titleIsMedium && /\b(4"|4\s*x\s*4|3"|3\s*x\s*3|basic|starter|sample|small|entry|cap|left chest)\b/i.test(titleText);

  const isLarge =
    titleIsLarge ||
    (!titleIsMedium && !titleIsSmall && /\b(12"|12\s*x\s*12|full back|3d puff|500\+)\b/i.test(bodyText));

  const isMedium =
    !isLarge &&
    (titleIsMedium || (!titleIsSmall && /\b(7"|7\s*x\s*7|jacket|sleeve|mid-size|mid size)\b/i.test(bodyText)));

  const isSmall =
    !isLarge &&
    !isMedium &&
    (titleIsSmall || /\b(4"|4\s*x\s*4|3"|3\s*x\s*3|cap|left chest|small|basic|sample)\b/i.test(bodyText));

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
