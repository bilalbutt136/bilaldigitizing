import React from 'react';
import { PortfolioClient } from './PortfolioClient';
import { JsonLd } from '../../src/components/seo/JsonLd';
import { SeoGuideSection } from '../../src/components/seo/SeoGuideSection';
import { fetchPublicCatalogServer } from '../../src/lib/catalog/serverCatalog';
import { buildBreadcrumbJsonLd, buildCollectionPageJsonLd } from '../../src/lib/seo/structuredData';
import { PORTFOLIO_SEO_CONTENT } from '../../src/lib/seo/seoGuides';

// Portfolio is ISR-backed. Catalog mutations call revalidatePath('/portfolio')
// and revalidateTag('portfolio'), while this interval provides a safe fallback.
export const revalidate = 300;

export const metadata = {
  title: 'Embroidery Sew-Out & Vector Art Portfolio | Real Samples',
  description: 'Browse verified embroidery digitizing sew-outs, 3D puff cap samples, crisp vector conversions, and custom manufactured patches from BDigitizing Studio.',
  alternates: {
    canonical: '/portfolio'
  },
  openGraph: {
    title: 'Embroidery Sew-Out & Vector Art Portfolio | Real Samples',
    description: 'Browse verified embroidery digitizing sew-outs, 3D puff cap samples, crisp vector conversions, and custom manufactured patches from BDigitizing Studio.',
    url: '/portfolio'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Embroidery Sew-Out & Vector Art Portfolio | Real Samples',
    description: 'Browse verified embroidery digitizing sew-outs, 3D puff cap samples, crisp vector conversions, and custom manufactured patches from BDigitizing Studio.'
  }
};

export default async function PortfolioRoute() {
  const catalog = await fetchPublicCatalogServer();
  const portfolioItems = (catalog?.portfolioSamples || []).filter(item => item?.is_active !== false);

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' }
  ]);
  const collectionSchema = buildCollectionPageJsonLd({
    name: 'BDigitizing Production Sew-Out & Vector Portfolio',
    description: metadata.description,
    path: '/portfolio',
    items: portfolioItems
  });

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={collectionSchema} />
      <PortfolioClient />
      <SeoGuideSection {...PORTFOLIO_SEO_CONTENT} sectionId="portfolio-seo-guide" />
    </>
  );
}
