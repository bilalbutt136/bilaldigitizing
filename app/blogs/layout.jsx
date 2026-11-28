import React from 'react';
import { JsonLd } from '../../src/components/seo/JsonLd';
import { buildBreadcrumbJsonLd, getSiteBaseUrl } from '../../src/lib/seo/structuredData';
import { MASTER_DEFAULT_BLOGS, getBlogSlug } from '../../src/data/blogsData';

export const metadata = {
  title: 'Embroidery Digitizing & Vector Art Guides | Studio Blog',
  description: 'Technical guides on 3D puff cap digitizing, DST vs EMB vs PES formats, stitch underlay engineering, Pantone vector separations, and custom patch backings.',
  alternates: {
    canonical: '/blogs'
  },
  openGraph: {
    title: 'Embroidery Digitizing & Vector Art Guides | Studio Blog',
    description: 'Technical guides on 3D puff cap digitizing, DST vs EMB vs PES formats, stitch underlay engineering, Pantone vector separations, and custom patch backings.',
    url: '/blogs'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Embroidery Digitizing & Vector Art Guides | Studio Blog',
    description: 'Technical guides on 3D puff cap digitizing, DST vs EMB vs PES formats, stitch underlay engineering, Pantone vector separations, and custom patch backings.'
  }
};

export default function BlogsLayout({ children }) {
  const baseUrl = getSiteBaseUrl();
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Blogs & Guides', path: '/blogs' }
  ]);
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'BDigitizing Studio Technical Insights',
    description: metadata.description,
    url: `${baseUrl}/blogs`,
    publisher: { '@id': `${baseUrl}/#organization` },
    blogPost: MASTER_DEFAULT_BLOGS.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${baseUrl}/blogs/${getBlogSlug(post)}`,
      datePublished: post.publishedDate,
      author: { '@type': 'Person', name: post.author }
    }))
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={blogSchema} />
      {children}
    </>
  );
}
