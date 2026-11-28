import React from 'react';
import { JsonLd } from '../../src/components/seo/JsonLd';
import { SeoGuideSection } from '../../src/components/seo/SeoGuideSection';
import { fetchPublicCatalogServer } from '../../src/lib/catalog/serverCatalog';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from '../../src/lib/seo/structuredData';
import { PRICING_SEO_CONTENT } from '../../src/lib/seo/seoGuides';

export const metadata = {
  title: 'Embroidery Digitizing, Vector & Patch Pricing | From $10',
  description: 'Transparent flat-rate pricing for embroidery digitizing ($10+), vector art conversion ($15+), and custom patches (50+ pcs) with free minor revisions.',
  alternates: {
    canonical: '/pricing'
  },
  openGraph: {
    title: 'Embroidery Digitizing, Vector & Patch Pricing | From $10',
    description: 'Transparent flat-rate pricing for embroidery digitizing ($10+), vector art conversion ($15+), and custom patches (50+ pcs) with free minor revisions.',
    url: '/pricing'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Embroidery Digitizing, Vector & Patch Pricing | From $10',
    description: 'Transparent flat-rate pricing for embroidery digitizing ($10+), vector art conversion ($15+), and custom patches (50+ pcs) with free minor revisions.'
  }
};

export default async function PricingLayout({ children }) {
  const catalog = await fetchPublicCatalogServer();
  const tiers = catalog?.dynamicPricingTiers || [];

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Pricing', path: '/pricing' }
  ]);
  const serviceSchema = buildServiceJsonLd({
    name: 'BDigitizing Studio Service Pricing',
    description: metadata.description,
    path: '/pricing',
    serviceType: 'Embroidery Digitizing, Vector Art & Custom Patches',
    tiers,
    fallbackOffers: [
      { title: 'Left Chest & Cap Small Logo', price: 10 },
      { title: 'Simple Logo Vector Redraw', price: 15 },
      { title: 'Sample Patch Batch (50–100 Pcs)', price: 3.5 }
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
