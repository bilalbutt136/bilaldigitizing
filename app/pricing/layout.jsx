import React from 'react';
import { JsonLd } from '../../src/components/seo/JsonLd';
import { SeoGuideSection } from '../../src/components/seo/SeoGuideSection';
import { fetchPublicCatalogServer } from '../../src/lib/catalog/serverCatalog';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from '../../src/lib/seo/structuredData';
import { PRICING_SEO_CONTENT } from '../../src/lib/seo/seoGuides';

export const metadata = {
  title: 'Embroidery Digitizing & Custom Patch Pricing | From $10',
  description: 'Transparent flat-rate pricing for commercial embroidery digitizing ($10–$30) and custom manufactured patches (50+ pcs from $1.45–$3.50/pc) with free minor revisions.',
  alternates: {
    canonical: '/pricing'
  },
  openGraph: {
    title: 'Embroidery Digitizing & Custom Patch Pricing | From $10',
    description: 'Transparent flat-rate pricing for commercial embroidery digitizing ($10–$30) and custom manufactured patches (50+ pcs from $1.45–$3.50/pc) with free minor revisions.',
    url: '/pricing'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Embroidery Digitizing & Custom Patch Pricing | From $10',
    description: 'Transparent flat-rate pricing for commercial embroidery digitizing ($10–$30) and custom manufactured patches (50+ pcs from $1.45–$3.50/pc) with free minor revisions.'
  }
};

export default async function PricingLayout({ children }) {
  const catalog = await fetchPublicCatalogServer();
  const tiers = (catalog?.dynamicPricingTiers || []).filter(t => !String(t.service_type || '').toLowerCase().includes('vector'));

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Pricing', path: '/pricing' }
  ]);
  const serviceSchema = buildServiceJsonLd({
    name: 'BDigitizing Studio Service Pricing',
    description: metadata.description,
    path: '/pricing',
    serviceType: 'Embroidery Digitizing & Custom Patches',
    tiers,
    fallbackOffers: [
      { title: 'Left Chest & Cap Small Logo', price: 10 },
      { title: 'Mid-Size & 3D Puff Embroidery Digitizing', price: 20 },
      { title: 'Starter Patch Batch (50–99 Pcs)', price: 3.5 }
    ]
  });
  const faqSchema = buildFaqJsonLd(PRICING_SEO_CONTENT.faqs);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      {children}
      <SeoGuideSection {...PRICING_SEO_CONTENT} sectionId="pricing-seo-guide" />
    </>
  );
}
