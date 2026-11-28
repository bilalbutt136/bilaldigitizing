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
  title: 'Custom Embroidered, Woven & 3D PVC Patches | BDigitizing',
  description: 'Custom embroidered, woven, PVC rubber, and leather patches from 50 pieces. Free 12-hour digital proof, Velcro or iron-on backing, and worldwide air delivery.',
  alternates: {
    canonical: '/custom-patches'
  },
  openGraph: {
    title: 'Custom Embroidered, Woven & 3D PVC Patches | BDigitizing',
    description: 'Custom embroidered, woven, PVC rubber, and leather patches from 50 pieces. Free 12-hour digital proof, Velcro or iron-on backing, and worldwide air delivery.',
    url: '/custom-patches'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Embroidered, Woven & 3D PVC Patches | BDigitizing',
    description: 'Custom embroidered, woven, PVC rubber, and leather patches from 50 pieces. Free 12-hour digital proof, Velcro or iron-on backing, and worldwide air delivery.'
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
      { title: 'Sample Batch (50–100 Pcs)', price: 3.5 },
      { title: 'Production Batch (100–500 Pcs)', price: 4.5 },
      { title: 'Wholesale Bulk Batch (500+ Pcs)', price: 5.5 }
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
