'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronRight, Clock, User, Tag, ArrowRight } from 'lucide-react';
import { supabase } from '../../src/lib/supabase/client';
import { MASTER_DEFAULT_BLOGS, getBlogSlug } from '../../src/data/blogsData';
import { JsonLd } from '../../src/components/seo/JsonLd';
import { buildBreadcrumbJsonLd, getSiteBaseUrl } from '../../src/lib/seo/structuredData';

export default function BlogsPage() {
  const [blogPosts, setBlogPosts] = useState(MASTER_DEFAULT_BLOGS);
  const baseUrl = getSiteBaseUrl();
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Blogs & Guides', path: '/blogs' }
  ]);
  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'BDigitizing Studio Technical Insights',
    description: 'Technical guides on 3D puff cap digitizing, DST vs EMB vs PES formats, stitch underlay engineering, Pantone vector separations, and custom patch backings.',
    url: `${baseUrl}/blogs`,
    publisher: { '@id': `${baseUrl}/#organization` },
    blogPost: blogPosts.map((post) => ({
      '@type': 'BlogPosting',
      headline: post.title,
      url: `${baseUrl}/blogs/${getBlogSlug(post)}`,
      datePublished: post.publishedDate || '2026-08-15T00:00:00Z',
      author: { '@type': 'Person', name: post.author || 'Master Bilal' }
    }))
  };

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const { data, error: _error } = await supabase.from('blogs').select('*').order('created_at', { ascending: false });
        if (data && data.length > 0) {
          setBlogPosts(data);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchBlogs();
  }, []);

  return (
    <div style={{ background: 'var(--bg-main)', color: 'var(--color-text-primary)', minHeight: '100vh', paddingBottom: '6rem' }}>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={blogSchema} />

      {/* Blog Header Hero */}
      <div style={{ background: 'var(--hero-bg, var(--bg-surface, #0f172a))', padding: 'clamp(2.5rem, 5vh, 4rem) 1.25rem', textAlign: 'center', color: 'var(--hero-text-primary, var(--color-text-primary))', borderBottom: '1px solid var(--border-color)' }}>
        <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', fontWeight: 900, marginBottom: '1.25rem', letterSpacing: '-0.02em', color: 'var(--hero-text-primary, var(--color-text-primary))' }}>
          Industry <span style={{ color: 'var(--color-primary)' }}>Insights</span>
        </h1>
        <p style={{ fontSize: '1.05rem', color: 'var(--hero-text-secondary, var(--color-text-secondary))', maxWidth: '650px', margin: '0 auto', lineHeight: 1.6 }}>
          Expert guides, technical deep-dives, and creative inspiration covering everything from commercial embroidery digitizing to scalable vector art and custom patch manufacturing.
        </p>
      </div>

      <div className="container" style={{ maxWidth: '1000px', margin: '-2.5rem auto 0 auto', padding: '0 1rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {blogPosts.map((post) => {
            const slug = getBlogSlug(post);
            const postHref = `/blogs/${slug}`;

            return (
              <article
                key={post.id}
                style={{
                  background: 'var(--bg-card)',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: 'var(--shadow-sm)',
                  border: '1px solid var(--border-color)',
                  position: 'relative'
                }}
              >
                {/* Decorative Image/Color Banner */}
                <div style={{ height: '160px', width: '100%', background: post.imageGradient || 'linear-gradient(135deg, #1e3a8a 0%, #0f172a 100%)', position: 'relative' }}>
                  <div style={{
                    position: 'absolute',
                    bottom: '-16px',
                    left: '1.25rem',
                    background: 'var(--orange-500)',
                    color: '#ffffff',
                    padding: '0.35rem 1rem',
                    borderRadius: '999px',
                    fontWeight: 800,
                    fontSize: '0.8rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    boxShadow: '0 4px 12px rgba(255, 122, 0, 0.3)'
                  }}>
                    {post.category}
                  </div>
                </div>

                <div style={{ padding: 'clamp(1.5rem, 4vw, 2.5rem) clamp(1rem, 3vw, 2rem)' }}>
                  <h2 style={{ fontSize: 'clamp(1.35rem, 3.5vw, 2.1rem)', fontWeight: 900, color: 'var(--color-text-primary)', marginBottom: '0.85rem', lineHeight: 1.2, letterSpacing: '-0.01em' }}>
                    <Link href={postHref} style={{ color: 'inherit', textDecoration: 'none' }}>
                      {post.title}
                    </Link>
                  </h2>

                  {/* Meta Information */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem 1.25rem', color: 'var(--color-text-muted)', fontSize: '0.85rem', fontWeight: 600, marginBottom: '1.5rem' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <User size={15} /> {post.author}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <Clock size={15} /> {post.date}
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-primary)' }}>
                      <Tag size={15} /> {post.readTime}
                    </span>
                  </div>

                  {/* Article Content Rendered with Editorial Typography */}
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '1rem',
                      paddingTop: '0.5rem'
                    }}
                  >
                    {String(post.content || '').split('\n\n').map((paragraph, index) => {
                      const trimmed = paragraph.trim();
                      if (!trimmed) return null;

                      if (trimmed.startsWith('###')) {
                        const headingText = trimmed.replace(/^###\s*/, '');
                        return (
                          <h3
                            key={index}
                            style={{
                              fontSize: 'clamp(1.15rem, 2.5vw, 1.35rem)',
                              fontWeight: 800,
                              color: 'var(--color-text-primary, #0f172a)',
                              marginTop: index === 0 ? '0.5rem' : '1.75rem',
                              marginBottom: '0.4rem',
                              paddingLeft: '0.75rem',
                              borderLeft: '3.5px solid var(--color-primary)',
                              lineHeight: 1.3,
                              letterSpacing: '-0.01em'
                            }}
                          >
                            {headingText}
                          </h3>
                        );
                      }

                      if (trimmed.startsWith('-')) {
                        const listLines = trimmed.split('\n').filter(line => line.trim().startsWith('-'));
                        return (
                          <ul
                            key={index}
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '0.65rem',
                              margin: '0.5rem 0 0.85rem 0',
                              padding: 0,
                              listStyle: 'none'
                            }}
                          >
                            {listLines.map((line, liIdx) => {
                              const cleanLine = line.replace(/^-\s*/, '').trim();
                              const boldMatch = cleanLine.match(/^\*\*(.*?)\*\*(.*)$/);

                              if (boldMatch) {
                                const boldTitle = boldMatch[1].trim();
                                const restText = boldMatch[2].trim();
                                return (
                                  <li
                                    key={liIdx}
                                    style={{
                                      display: 'flex',
                                      alignItems: 'flex-start',
                                      gap: '0.65rem',
                                      lineHeight: 1.7,
                                      fontSize: 'clamp(0.92rem, 1.8vw, 1rem)'
                                    }}
                                  >
                                    <span
                                      style={{
                                        width: '6px',
                                        height: '6px',
                                        borderRadius: '50%',
                                        background: 'var(--color-primary)',
                                        marginTop: '0.55rem',
                                        flexShrink: 0
                                      }}
                                    />
                                    <div style={{ color: 'var(--color-text-secondary, #475569)', fontWeight: 400 }}>
                                      <strong style={{ fontWeight: 700, color: 'var(--color-text-primary, #0f172a)', marginRight: '0.35rem' }}>
                                        {boldTitle}
                                      </strong>
                                      {restText}
                                    </div>
                                  </li>
                                );
                              }

                              return (
                                <li
                                  key={liIdx}
                                  style={{
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    gap: '0.65rem',
                                    lineHeight: 1.7,
                                    fontSize: 'clamp(0.92rem, 1.8vw, 1rem)'
                                  }}
                                >
                                  <span
                                    style={{
                                      width: '6px',
                                      height: '6px',
                                      borderRadius: '50%',
                                      background: 'var(--color-primary)',
                                      marginTop: '0.55rem',
                                      flexShrink: 0
                                    }}
                                  />
                                  <div style={{ color: 'var(--color-text-secondary, #475569)', fontWeight: 400 }}>
                                    {cleanLine}
                                  </div>
                                </li>
                              );
                            })}
                          </ul>
                        );
                      }

                      const renderInlineMarkdown = (text) => {
                        const parts = text.split(/(\*\*.*?\*\*)/g);
                        return parts.map((part, i) => {
                          if (part.startsWith('**') && part.endsWith('**')) {
                            return (
                              <strong key={i} style={{ fontWeight: 700, color: 'var(--color-text-primary, #0f172a)' }}>
                                {part.slice(2, -2)}
                              </strong>
                            );
                          }
                          return part;
                        });
                      };

                      return (
                        <p
                          key={index}
                          style={{
                            fontSize: 'clamp(0.94rem, 1.8vw, 1.02rem)',
                            fontWeight: 400,
                            color: 'var(--color-text-secondary, #475569)',
                            lineHeight: 1.75,
                            margin: 0
                          }}
                        >
                          {renderInlineMarkdown(trimmed)}
                        </p>
                      );
                    })}
                  </div>

                  <div style={{ marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <Link
                      href={postHref}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        color: 'var(--color-primary)',
                        fontWeight: 800,
                        fontSize: '0.9rem',
                        textDecoration: 'none'
                      }}
                    >
                      <span>Open Dedicated Guide URL</span>
                      <ArrowRight size={15} />
                    </Link>

                    {post.relatedServiceHref && (
                      <Link
                        href={post.relatedServiceHref}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          color: 'var(--color-text-primary)',
                          fontWeight: 700,
                          fontSize: '0.86rem',
                          textDecoration: 'none'
                        }}
                      >
                        <span>{post.relatedServiceLabel || 'Explore Service'}</span>
                        <ChevronRight size={15} />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Support CTA at bottom */}
        <div style={{ marginTop: '4rem', textAlign: 'center', padding: '3rem', background: 'var(--navy-900)', borderRadius: '16px', color: '#ffffff' }}>
          <h3 style={{ fontSize: '1.8rem', fontWeight: 900, marginBottom: '1rem' }}>Need personalized advice?</h3>
          <p style={{ color: 'var(--navy-200)', fontSize: '1.1rem', maxWidth: '500px', margin: '0 auto 2rem auto' }}>
            Our industry experts are available 24/7 to review your artwork and recommend the best digitizing or manufacturing approach.
          </p>
          <Link
            href="/contact"
            style={{
              background: 'linear-gradient(135deg, #ff7a00, #ff9d40)',
              color: '#ffffff',
              border: 'none',
              padding: '1rem 2.5rem',
              borderRadius: '999px',
              fontSize: '1.05rem',
              fontWeight: 800,
              cursor: 'pointer',
              boxShadow: '0 8px 20px rgba(255, 122, 0, 0.3)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              textDecoration: 'none',
              transition: 'transform 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-2px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            Talk to an Expert <ChevronRight size={18} />
          </Link>
        </div>

      </div>
    </div>
  );
}
