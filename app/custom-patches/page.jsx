import React from 'react';
import { CustomPatchesClient } from './CustomPatchesClient';
import { JsonLd } from '../../src/components/seo/JsonLd';
import { SeoGuideSection } from '../../src/components/seo/SeoGuideSection';
import { fetchPublicCatalogServer } from '../../src/lib/catalog/serverCatalog';
import { matchCategory } from '../../src/utils/categoryUtils';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from '../../src/lib/seo/structuredData';
import { PATCHES_SEO_CONTENT } from '../../src/lib/seo/seoGuides';

export const revalidate = 300;

export const metadata = {
  title: 'Custom Embroidered, Woven & 3D PVC Patches',
  description: 'Custom embroidered, woven, PVC rubber, and leather patches from 50 pieces starting at $1.45/pc wholesale ($3.50 starter). Free 12-hour digital proof worldwide.',
  alternates: {
    canonical: '/custom-patches'
  },
  openGraph: {
    title: 'Custom Embroidered, Woven & 3D PVC Patches',
    description: 'Custom embroidered, woven, PVC rubber, and leather patches from 50 pieces starting at $1.45/pc wholesale ($3.50 starter). Free 12-hour digital proof worldwide.',
    url: '/custom-patches'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Embroidered, Woven & 3D PVC Patches',
    description: 'Custom embroidered, woven, PVC rubber, and leather patches from 50 pieces starting at $1.45/pc wholesale ($3.50 starter). Free 12-hour digital proof worldwide.'
  }
};

export default async function CustomPatchesRoute() {
  const catalog = await fetchPublicCatalogServer();
  const tiers = (catalog?.dynamicPricingTiers || []).filter(t => matchCategory(t.service_type, 'patch'));

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Custom Patches', path: '/custom-patches' }
  ]);
  const serviceSchema = buildServiceJsonLd({
    name: 'Custom Embroidered, Woven & 3D PVC Patches',
    description: metadata.description,
    path: '/custom-patches',
    serviceType: 'Custom Patch Manufacturing',
    tiers,
    fallbackOffers: [
      { title: 'Starter Batch (50–99 Pcs)', price: 3.5 },
      { title: 'Standard Batch (100–249 Pcs)', price: 2.4 },
      { title: 'Wholesale Bulk (250+ Pcs)', price: 1.45 }
    ]
  });
  const faqSchema = buildFaqJsonLd(PATCHES_SEO_CONTENT.faqs);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <CustomPatchesClient />
      <SeoGuideSection {...PATCHES_SEO_CONTENT} sectionId="patches-seo-guide" />
    </>
  );
}
