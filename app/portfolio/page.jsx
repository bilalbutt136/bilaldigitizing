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
  title: 'Embroidery Sew-Out & Custom Patch Portfolio | Real Samples',
  description: 'Browse verified embroidery digitizing sew-outs, 3D puff cap samples, and custom manufactured embroidered, woven, and PVC patches from BDigitizing Studio.',
  alternates: {
    canonical: '/portfolio'
  },
  openGraph: {
    title: 'Embroidery Sew-Out & Custom Patch Portfolio | Real Samples',
    description: 'Browse verified embroidery digitizing sew-outs, 3D puff cap samples, and custom manufactured embroidered, woven, and PVC patches from BDigitizing Studio.',
    url: '/portfolio'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Embroidery Sew-Out & Custom Patch Portfolio | Real Samples',
    description: 'Browse verified embroidery digitizing sew-outs, 3D puff cap samples, and custom manufactured embroidered, woven, and PVC patches from BDigitizing Studio.'
  }
};

export default async function PortfolioRoute() {
  const catalog = await fetchPublicCatalogServer();
  const portfolioItems = (catalog?.portfolioSamples || []).filter(item => item?.is_active !== false && !String(item?.category || '').toLowerCase().includes('vector'));

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' }
  ]);
  const collectionSchema = buildCollectionPageJsonLd({
    name: 'BDigitizing Production Sew-Out & Custom Patch Portfolio',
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
