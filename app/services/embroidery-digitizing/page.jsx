import React from 'react';
import { EmbroideryClient } from './EmbroideryClient';
import { JsonLd } from '../../../src/components/seo/JsonLd';
import { SeoGuideSection } from '../../../src/components/seo/SeoGuideSection';
import { fetchPublicCatalogServer } from '../../../src/lib/catalog/serverCatalog';
import { matchCategory } from '../../../src/utils/categoryUtils';
import { buildBreadcrumbJsonLd, buildFaqJsonLd, buildServiceJsonLd } from '../../../src/lib/seo/structuredData';
import { EMBROIDERY_SEO_CONTENT } from '../../../src/lib/seo/seoGuides';

export const revalidate = 300;

export const metadata = {
  title: 'Custom Embroidery Digitizing Services | DST, PES & EMB',
  description: 'Manual commercial embroidery digitizing from $10 with 4–12h delivery. Machine-ready DST, PES, EMB & EXP files for caps, 3D puff, polos, and jacket backs.',
  alternates: {
    canonical: '/services/embroidery-digitizing'
  },
  openGraph: {
    title: 'Custom Embroidery Digitizing Services | DST, PES & EMB',
    description: 'Manual commercial embroidery digitizing from $10 with 4–12h delivery. Machine-ready DST, PES, EMB & EXP files for caps, 3D puff, polos, and jacket backs.',
    url: '/services/embroidery-digitizing'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Custom Embroidery Digitizing Services | DST, PES & EMB',
    description: 'Manual commercial embroidery digitizing from $10 with 4–12h delivery. Machine-ready DST, PES, EMB & EXP files for caps, 3D puff, polos, and jacket backs.'
  }
};

export default async function EmbroideryDigitizingRoute() {
  const catalog = await fetchPublicCatalogServer();
  const tiers = (catalog?.dynamicPricingTiers || []).filter(t => matchCategory(t.service_type, 'embroidery'));

  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Embroidery Digitizing', path: '/services/embroidery-digitizing' }
  ]);
  const serviceSchema = buildServiceJsonLd({
    name: 'Commercial Embroidery Digitizing Services',
    description: metadata.description,
    path: '/services/embroidery-digitizing',
    serviceType: 'Embroidery Digitizing',
    tiers,
    fallbackOffers: [
      { title: 'Left Chest & Cap Small Logo', price: 10 },
      { title: 'Mid-Size Jacket & Sleeve Design', price: 20 },
      { title: 'Full Back & 3D Puff Foam', price: 35 }
    ]
  });
  const faqSchema = buildFaqJsonLd(EMBROIDERY_SEO_CONTENT.faqs);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <EmbroideryClient />
      <SeoGuideSection {...EMBROIDERY_SEO_CONTENT} sectionId="embroidery-seo-guide" />
    </>
  );
}
