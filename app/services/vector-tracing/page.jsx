import React from 'react';
import { VectorClient } from './VectorClient';
import { JsonLd } from '../../../src/components/seo/JsonLd';
import { SeoGuideSection } from '../../../src/components/seo/SeoGuideSection';
import { fetchPublicCatalogServer } from '../../../src/lib/catalog/serverCatalog';
import { matchCategory } from '../../../src/utils/categoryUtils';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from '../../../src/lib/seo/structuredData';
import { VECTOR_SEO_CONTENT } from '../../../src/lib/seo/seoGuides';

export const revalidate = 300;

export const metadata = {
  title: 'Vector Art Conversion & Logo Redraw Service | AI, EPS, SVG',
  description: 'Manual raster-to-vector art conversion from $15. Convert blurry JPG/PNG logos into crisp AI, EPS, SVG & PDF files with Pantone PMS separations in 6–12 hours.',
  alternates: {
    canonical: '/services/vector-tracing'
  },
  openGraph: {
    title: 'Vector Art Conversion & Logo Redraw Service | AI, EPS, SVG',
    description: 'Manual raster-to-vector art conversion from $15. Convert blurry JPG/PNG logos into crisp AI, EPS, SVG & PDF files with Pantone PMS separations in 6–12 hours.',
    url: '/services/vector-tracing'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vector Art Conversion & Logo Redraw Service | AI, EPS, SVG',
    description: 'Manual raster-to-vector art conversion from $15. Convert blurry JPG/PNG logos into crisp AI, EPS, SVG & PDF files with Pantone PMS separations in 6–12 hours.'
  }
};

export default async function VectorTracingPage() {
  const catalog = await fetchPublicCatalogServer();
  const tiers = (catalog?.dynamicPricingTiers || []).filter(t => matchCategory(t.service_type, 'vector'));

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Vector Art Conversion', path: '/services/vector-tracing' }
  ]);
  const serviceSchema = buildServiceJsonLd({
    name: 'Manual Vector Art Conversion Service',
    description: metadata.description,
    path: '/services/vector-tracing',
    serviceType: 'Vector Art Conversion',
    tiers,
    fallbackOffers: [
      { title: 'Simple Logo & Typography Redraw', price: 15 },
      { title: 'Medium Detail Artwork with Colors', price: 25 },
      { title: 'Complex Illustration & Mascot', price: 45 }
    ]
  });
  const faqSchema = buildFaqJsonLd(VECTOR_SEO_CONTENT.faqs);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <VectorClient />
      <SeoGuideSection {...VECTOR_SEO_CONTENT} sectionId="vector-seo-guide" />
    </>
  );
}
