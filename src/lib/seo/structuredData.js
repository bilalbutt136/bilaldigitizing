export function getSiteBaseUrl() {
  const raw = String(process.env.NEXT_PUBLIC_SITE_URL || 'https://bdigitizing.com').trim();
  const withScheme = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    return new URL(withScheme).origin;
  } catch {
    return 'https://bdigitizing.com';
  }
}

function collectSocialSameAs(siteSettings = {}) {
  const socials = siteSettings?.contactInfo?.socials || {};
  return Object.values(socials)
    .map(v => String(v || '').trim())
    .filter(v => /^https?:\/\//i.test(v));
}

export function buildOrganizationAndWebsiteGraph({ branding = {}, siteSettings = {} } = {}) {
  const baseUrl = getSiteBaseUrl();
  const ci = siteSettings?.contactInfo || {};
  const email = String(ci.email || siteSettings?.supportEmail || 'support@bdigitizing.com').trim();
  const phone = String(ci.phone || siteSettings?.supportPhone || '+1 (347) 915-4498').trim();
  const addressText = String(ci.address || siteSettings?.studioAddress || '30 N Gould St Ste R, Sheridan, WY 82801, USA').trim();
  const logoUrl = new URL(branding?.header_logo_url || '/logo.png', baseUrl).toString();
  const ogImageUrl = new URL(branding?.og_image_url || branding?.app_icon_url || '/icon-512x512.png', baseUrl).toString();
  const sameAs = collectSocialSameAs(siteSettings);

  const orgNode = {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': `${baseUrl}/#organization`,
    name: 'BDigitizing Studio',
    alternateName: 'BDigitizing',
    url: baseUrl,
    logo: {
      '@type': 'ImageObject',
      url: logoUrl
    },
    image: ogImageUrl,
    description: 'Commercial machine embroidery digitizing, manual vector art conversion, and custom patch manufacturing backed by 11+ years of studio experience.',
    email,
    telephone: phone,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '30 N Gould St Ste R',
      addressLocality: 'Sheridan',
      addressRegion: 'WY',
      postalCode: '82801',
      addressCountry: 'US',
      name: addressText
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59'
      }
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: phone,
      email,
      contactType: 'Customer Service',
      areaServed: ['US', 'GB', 'CA', 'AU'],
      availableLanguage: ['English']
    },
    ...(sameAs.length > 0 ? { sameAs } : {})
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': `${baseUrl}/#website`,
    url: baseUrl,
    name: 'BDigitizing Studio',
    publisher: { '@id': `${baseUrl}/#organization` }
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [orgNode, websiteNode]
  };
}

export function buildBreadcrumbJsonLd(items = []) {
  const baseUrl = getSiteBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.path.startsWith('http') ? item.path : `${baseUrl}${item.path}`
    }))
  };
}

export function buildServiceJsonLd({
  name,
  description,
  path,
  serviceType,
  tiers = [],
  fallbackOffers = []
}) {
  const baseUrl = getSiteBaseUrl();
  const fullUrl = `${baseUrl}${path}`;
  const activeOffers = (Array.isArray(tiers) && tiers.length > 0 ? tiers : fallbackOffers)
    .map(tier => {
      const numeric = Number(tier?.price);
      if (!Number.isFinite(numeric) || numeric <= 0) return null;
      return {
        '@type': 'Offer',
        name: tier.title || name,
        description: tier.subtitle || description,
        price: numeric.toFixed(2),
        priceCurrency: 'USD',
        url: fullUrl,
        availability: 'https://schema.org/InStock'
      };
    })
    .filter(Boolean);

  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: serviceType || name,
    description,
    url: fullUrl,
    provider: { '@id': `${baseUrl}/#organization` },
    areaServed: [
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Country', name: 'Canada' },
      { '@type': 'Country', name: 'United Kingdom' },
      { '@type': 'Country', name: 'Australia' }
    ],
    ...(activeOffers.length > 0
      ? {
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: `${name} Packages`,
            itemListElement: activeOffers
          }
        }
      : {})
  };
}

export function buildFaqJsonLd(faqs = []) {
  const valid = (faqs || []).filter(item => item?.q && item?.a);
  if (valid.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: valid.map(item => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a
      }
    }))
  };
}

export function buildCollectionPageJsonLd({ name, description, path, items = [] }) {
  const baseUrl = getSiteBaseUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name,
    description,
    url: `${baseUrl}${path}`,
    isPartOf: { '@id': `${baseUrl}/#website` },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: items.length,
      itemListElement: items.slice(0, 12).map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.title || `Studio Sample #${idx + 1}`
      }))
    }
  };
}

export function buildBlogPostingJsonLd(post, slug) {
  const baseUrl = getSiteBaseUrl();
  const articleUrl = `${baseUrl}/blogs/${slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt || String(post.content || '').replace(/[#*\n]+/g, ' ').trim().slice(0, 160),
    datePublished: post.publishedDate || '2026-08-15T00:00:00Z',
    dateModified: post.updatedDate || post.publishedDate || '2026-08-15T00:00:00Z',
    author: {
      '@type': 'Person',
      name: post.author || 'Master Bilal'
    },
    publisher: { '@id': `${baseUrl}/#organization` },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': articleUrl
    },
    articleSection: post.category || 'Embroidery Digitizing',
    keywords: Array.isArray(post.keywords) ? post.keywords.join(', ') : post.category
  };
}
