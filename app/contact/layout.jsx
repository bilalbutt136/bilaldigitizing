import React from 'react';
import { JsonLd } from '../../src/components/seo/JsonLd';
import { buildBreadcrumbJsonLd, getSiteBaseUrl } from '../../src/lib/seo/structuredData';

export const metadata = {
  title: 'Contact BDigitizing Studio | 24/7 Digitizing Support',
  description: 'Contact BDigitizing Studio 24/7 for custom embroidery digitizing quotes, vector redraw estimates, custom patch manufacturing specs, and rush support.',
  alternates: {
    canonical: '/contact'
  },
  openGraph: {
    title: 'Contact BDigitizing Studio | 24/7 Digitizing Support',
    description: 'Contact BDigitizing Studio 24/7 for custom embroidery digitizing quotes, vector redraw estimates, custom patch manufacturing specs, and rush support.',
    url: '/contact'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact BDigitizing Studio | 24/7 Digitizing Support',
    description: 'Contact BDigitizing Studio 24/7 for custom embroidery digitizing quotes, vector redraw estimates, custom patch manufacturing specs, and rush support.'
  }
};

export default function ContactLayout({ children }) {
  const baseUrl = getSiteBaseUrl();
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Contact', path: '/contact' }
  ]);
  const contactPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact BDigitizing Studio',
    description: metadata.description,
    url: `${baseUrl}/contact`,
    mainEntity: { '@id': `${baseUrl}/#organization` }
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={contactPageSchema} />
      {children}
    </>
  );
}
