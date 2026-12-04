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

  const svcHint = `${service || ''} ${pkg?.service_type || ''} ${pkg?.category || ''}`.toLowerCase();
  const titleText = String(pkg?.title || '').toLowerCase();
  const bodyText = `${pkg?.title || ''} ${pkg?.subtitle || ''} ${(pkg?.features || []).join(' ')}`.toLowerCase();
  const isPatch =
    svcHint.includes('patch') ||
    (!svcHint.includes('embroid') && !svcHint.includes('vector') && /\bpatch(es)?\b/i.test(titleText));

  if (isPatch) {
    const patchExplicitOversized = /\b(5"|5\s*x\s*5|5\+"\s*|oversized|tactical back|back patch|jumbo)\b/i.test(bodyText);
    const patchIsSmall =
      /\b(3\.5"|3\.5\s*x\s*3\.5|3"|3\s*x\s*3|starter|sample|50[–-]99)\b/i.test(titleText) ||
      (index === 0 && !/\b(4"|4\s*x\s*4|100[–-]249|250\+|wholesale)\b/i.test(titleText));

    if (patchExplicitOversized) {
      return {
        limit: 'Up to 5" × 5"+',
        label: 'Oversized Patch (+Size Surcharge)',
        maxInches: 5.0,
        examples: 'Jacket Back & Tactical Patches'
      };
    }

    if (patchIsSmall) {
      return {
        limit: 'Up to 3.5" × 3.5"',
        label: 'Starter (Up to 3.5")',
        maxInches: 3.5,
        examples: 'Cap, Chest & Pocket Patches'
      };
    }

    return {
      limit: 'Up to 4" × 4"',
      label: index >= 2 || /\b(wholesale|250\+|bulk|premium)\b/i.test(titleText)
        ? 'Wholesale (Up to 4")'
        : 'Standard (Up to 4")',
      maxInches: 4.0,
      examples: 'Uniform, Hat & Apparel Patches'
    };
  }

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
      limit: 'Up to 12" × 12"',
      label: 'Full Back (Up to 12")',
      maxInches: 12.0,
      examples: 'Jacket Back, Hoodies & Oversized'
    };
  }

  if (isMedium || (!isSmall && index === 1)) {
    return {
      limit: 'Up to 7" × 7"',
      label: 'Mid-Size (Up to 7")',
      maxInches: 7.0,
      examples: 'Jacket Front, Sleeves & Bags'
    };
  }

  return {
    limit: 'Up to 4" × 4"',
    label: 'Small / Cap (Up to 4")',
    maxInches: 4.0,
    examples: 'Caps, Polos, Visors & Left Chest'
  };
};
