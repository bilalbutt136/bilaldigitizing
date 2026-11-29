import React from 'react';
import { JsonLd } from '../../src/components/seo/JsonLd';
import { buildBreadcrumbJsonLd } from '../../src/lib/seo/structuredData';

export const metadata = {
  title: 'Embroidery Digitizing & Custom Patches FAQs',
  description: 'Answers on DST, PES and EMB embroidery formats, 3D puff cap digitizing, turnaround times, custom patch minimums, backings, and free revisions.',
  alternates: {
    canonical: '/faqs'
  },
  openGraph: {
    title: 'Embroidery Digitizing & Custom Patches FAQs',
    description: 'Answers on DST, PES and EMB embroidery formats, 3D puff cap digitizing, turnaround times, custom patch minimums, backings, and free revisions.',
    url: '/faqs'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Embroidery Digitizing & Custom Patches FAQs',
    description: 'Answers on DST, PES and EMB embroidery formats, 3D puff cap digitizing, turnaround times, custom patch minimums, backings, and free revisions.'
  }
};

export default function FaqsLayout({ children }) {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'FAQs', path: '/faqs' }
  ]);

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      {children}
    </>
  );
}
