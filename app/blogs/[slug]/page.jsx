/* oxlint-disable react/only-export-components -- Next.js App Router pages export metadata helpers alongside the component */
import React from 'react';
import Link from 'next/link';
import { notFound, permanentRedirect } from 'next/navigation';
import { ArrowLeft, ArrowRight, ChevronRight, Clock, Tag, User } from 'lucide-react';
import { MASTER_DEFAULT_BLOGS, getBlogSlug } from '../../../src/data/blogsData';
import { createAdminClient } from '../../../src/lib/supabase/admin';
import { JsonLd } from '../../../src/components/seo/JsonLd';
import { buildBlogPostingJsonLd, buildBreadcrumbJsonLd } from '../../../src/lib/seo/structuredData';

export const revalidate = 3600;

async function findBlogBySlug(slug) {
  const cleanSlug = String(slug || '').toLowerCase().trim();
  if (cleanSlug === 'vector-color-separation-screen-printing') {
    permanentRedirect('/blogs');
  }
  const localMatch = MASTER_DEFAULT_BLOGS.find((post) => getBlogSlug(post) === cleanSlug);

  try {
    const supabase = createAdminClient();
    const { data } = await supabase
      .from('blogs')
      .select('*')
      .order('created_at', { ascending: false });
    if (Array.isArray(data) && data.length > 0) {
      const dbMatch = data.find((post) => getBlogSlug(post) === cleanSlug);
      if (dbMatch) return { post: dbMatch, allPosts: data };
    }
  } catch {}

  return { post: localMatch || null, allPosts: MASTER_DEFAULT_BLOGS };
}

export async function generateStaticParams() {
  return MASTER_DEFAULT_BLOGS.map((post) => ({
    slug: getBlogSlug(post)
  }));
}

export async function generateMetadata({ params }) {
  const resolved = await params;
  const slug = resolved?.slug || '';
  const { post } = await findBlogBySlug(slug);
  if (!post) {
    return {
      title: 'Guide Not Found',
      robots: { index: false, follow: false }
    };
  }

  const description = (post.excerpt || String(post.content || '').replace(/[#*\n]+/g, ' ').trim()).slice(0, 158);
  const canonicalPath = `/blogs/${getBlogSlug(post)}`;

  return {
    title: post.title,
    description,
    keywords: post.keywords || [post.category, 'Embroidery Digitizing', 'BDigitizing'],
    alternates: {
      canonical: canonicalPath
    },
    openGraph: {
      type: 'article',
      title: post.title,
      description,
      url: canonicalPath,
      publishedTime: post.publishedDate || '2026-08-15T00:00:00Z'
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description
    }
  };
}

function renderInlineMarkdown(text) {
  const parts = String(text || '').split(/(\*\*.*?\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} style={{ fontWeight: 700, color: 'var(--color-text-primary)' }}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export default async function BlogDetailPage({ params }) {
  const resolved = await params;
  const slug = resolved?.slug || '';
  const { post, allPosts } = await findBlogBySlug(slug);

  if (!post) {
    notFound();
  }

  const canonicalSlug = getBlogSlug(post);
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Blogs & Guides', path: '/blogs' },
    { name: post.title, path: `/blogs/${canonicalSlug}` }
  ]);
  const articleSchema = buildBlogPostingJsonLd(post, canonicalSlug);
  const relatedPosts = allPosts.filter((p) => getBlogSlug(p) !== canonicalSlug).slice(0, 3);

  return (
    <div style={{ background: 'var(--bg-main)', color: 'var(--color-text-primary)', minHeight: '100vh', paddingBottom: '5rem' }}>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={articleSchema} />

      <div style={{ background: 'var(--hero-bg, var(--bg-surface, #0f172a))', padding: 'clamp(2.25rem, 5vh, 3.5rem) 1.25rem', color: 'var(--hero-text-primary, #ffffff)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container" style={{ maxWidth: '880px', margin: '0 auto' }}>
          <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.45rem', fontSize: '0.84rem', marginBottom: '1.25rem', color: 'var(--hero-text-secondary, #cbd5e1)' }}>
            <Link href="/" style={{ color: 'inherit', textDecoration: 'none', fontWeight: 600 }}>Home</Link>
            <ChevronRight size={14} />
            <Link href="/blogs" style={{ color: 'inherit', textDecoration: 'none', fontWeight: 600 }}>Blogs</Link>
            <ChevronRight size={14} />
            <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>{post.category}</span>
          </nav>

          <div style={{ display: 'inline-block', background: 'var(--orange-500)', color: '#ffffff', padding: '0.3rem 0.85rem', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '1rem' }}>
            {post.category}
          </div>

          <h1 style={{ fontSize: 'clamp(1.85rem, 4vw, 2.75rem)', fontWeight: 900, fontFamily: 'var(--font-heading)', lineHeight: 1.18, margin: '0 0 1.25rem', letterSpacing: '-0.02em', color: 'var(--hero-text-primary, #ffffff)' }}>
            {post.title}
          </h1>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem 1.5rem', fontSize: '0.88rem', color: 'var(--hero-text-secondary, #cbd5e1)', fontWeight: 600 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <User size={15} /> {post.author}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <Clock size={15} /> {post.date}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-primary)' }}>
              <Tag size={15} /> {post.readTime}
            </span>
          </div>
        </div>
      </div>

      <div className="container" style={{ maxWidth: '880px', margin: '2.5rem auto 0', padding: '0 1.25rem' }}>
        <article style={{ background: 'var(--bg-card)', border: '1px solid var(--border-color)', borderRadius: '18px', padding: 'clamp(1.5rem, 4vw, 2.75rem)', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
            {String(post.content || '').split('\n\n').map((paragraph, index) => {
              const trimmed = paragraph.trim();
              if (!trimmed) return null;

              if (trimmed.startsWith('###')) {
                return (
                  <h2
                    key={index}
                    style={{
                      fontSize: 'clamp(1.2rem, 2.5vw, 1.5rem)',
                      fontWeight: 800,
                      color: 'var(--color-text-primary)',
                      marginTop: index === 0 ? '0.25rem' : '1.5rem',
                      marginBottom: '0.25rem',
                      paddingLeft: '0.85rem',
                      borderLeft: '3.5px solid var(--color-primary)',
                      lineHeight: 1.3
                    }}
                  >
                    {trimmed.replace(/^###\s*/, '')}
                  </h2>
                );
              }

              if (trimmed.startsWith('-')) {
                const listLines = trimmed.split('\n').filter((line) => line.trim().startsWith('-'));
                return (
                  <ul key={index} style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', margin: '0.25rem 0 0.75rem', padding: 0, listStyle: 'none' }}>
                    {listLines.map((line, liIdx) => {
                      const cleanLine = line.replace(/^-\s*/, '').trim();
                      const boldMatch = cleanLine.match(/^\*\*(.*?)\*\*(.*)$/);
                      return (
                        <li key={liIdx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.65rem', lineHeight: 1.7, fontSize: '1rem', color: 'var(--color-text-secondary)' }}>
                          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-primary)', marginTop: '0.6rem', flexShrink: 0 }} />
                          <div>
                            {boldMatch ? (
                              <>
                                <strong style={{ fontWeight: 700, color: 'var(--color-text-primary)', marginRight: '0.35rem' }}>
                                  {boldMatch[1].trim()}
                                </strong>
                                {boldMatch[2].trim()}
                              </>
                            ) : (
                              cleanLine
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                );
              }

              return (
                <p key={index} style={{ fontSize: '1.02rem', color: 'var(--color-text-secondary)', lineHeight: 1.8, margin: 0 }}>
                  {renderInlineMarkdown(trimmed)}
                </p>
              );
            })}
          </div>

          <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
            <Link href="/blogs" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: 'var(--color-text-primary)', fontWeight: 700, textDecoration: 'none' }}>
              <ArrowLeft size={16} /> Back to All Studio Guides
            </Link>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
              {post.relatedServiceHref && (
                <Link href={post.relatedServiceHref} className="btn btn-outline btn-sm" style={{ textDecoration: 'none' }}>
                  {post.relatedServiceLabel || 'Explore Service'}
                </Link>
              )}
              <Link href="/order" className="btn btn-primary-orange btn-sm" style={{ textDecoration: 'none' }}>
                Upload Artwork &amp; Order <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </article>

        {relatedPosts.length > 0 && (
          <section style={{ marginTop: '3rem' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 900, marginBottom: '1.25rem', color: 'var(--color-text-primary)' }}>
              More Technical Guides from BDigitizing
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 240px), 1fr))', gap: '1rem' }}>
              {relatedPosts.map((item) => (
                <Link
                  key={item.id}
                  href={`/blogs/${getBlogSlug(item)}`}
                  style={{
                    background: 'var(--bg-card)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '14px',
                    padding: '1.25rem',
                    textDecoration: 'none',
                    color: 'inherit',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.75rem'
                  }}
                >
                  <div>
                    <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--color-primary)', textTransform: 'uppercase', marginBottom: '0.35rem' }}>
                      {item.category}
                    </div>
                    <h3 style={{ fontSize: '0.98rem', fontWeight: 800, margin: 0, lineHeight: 1.35, color: 'var(--color-text-primary)' }}>
                      {item.title}
                    </h3>
                  </div>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--color-primary)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
                    Read Guide <ArrowRight size={13} />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
