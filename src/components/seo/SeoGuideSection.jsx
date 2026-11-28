import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Layers } from 'lucide-react';

export function SeoGuideSection({
  badge,
  title,
  subtitle,
  cards = [],
  specsHeading,
  specsIntro,
  specs = [],
  faqs = [],
  relatedLinks = [],
  sectionId = 'studio-capabilities'
}) {
  return (
    <section
      id={sectionId}
      style={{
        padding: '4.5rem 0',
        background: 'transparent',
        color: 'var(--color-text-primary)',
        borderTop: '1px solid var(--border-color)'
      }}
    >
      <div className="container" style={{ maxWidth: '1240px', margin: '0 auto', padding: '0 1.25rem' }}>
        <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3rem' }}>
          {badge && (
            <div className="badge-pill-glow" style={{ marginBottom: '0.9rem' }}>
              <Layers size={14} style={{ color: 'var(--color-primary)' }} />
              <span>{badge}</span>
            </div>
          )}
          <h2
            style={{
              fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)',
              fontWeight: 900,
              fontFamily: 'var(--font-heading)',
              color: 'var(--color-text-primary)',
              lineHeight: 1.2,
              marginBottom: '0.85rem',
              letterSpacing: '-0.02em'
            }}
          >
            {title}
          </h2>
          {subtitle && (
            <p
              style={{
                fontSize: '1.02rem',
                color: 'var(--color-text-muted)',
                lineHeight: 1.65,
                margin: 0
              }}
            >
              {subtitle}
            </p>
          )}
        </div>

        {cards.length > 0 && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: '1.35rem',
              marginBottom: specs.length > 0 || faqs.length > 0 ? '3.5rem' : '2rem'
            }}
          >
            {cards.map((card) => (
              <article
                key={card.title}
                className="card"
                style={{
                  background: 'var(--bg-card, var(--color-surface))',
                  border: '1.5px solid var(--border-color, var(--color-border))',
                  borderRadius: '18px',
                  padding: '1.75rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <div>
                  {card.eyebrow && (
                    <div
                      style={{
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        color: 'var(--color-primary)',
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        marginBottom: '0.5rem'
                      }}
                    >
                      {card.eyebrow}
                    </div>
                  )}
                  <h3
                    style={{
                      fontSize: '1.18rem',
                      fontWeight: 800,
                      fontFamily: 'var(--font-heading)',
                      color: 'var(--color-text-primary)',
                      margin: '0 0 0.65rem',
                      lineHeight: 1.3
                    }}
                  >
                    {card.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.92rem',
                      color: 'var(--color-text-secondary)',
                      lineHeight: 1.65,
                      margin: 0
                    }}
                  >
                    {card.description}
                  </p>
                </div>
                {card.href && card.linkLabel && (
                  <Link
                    href={card.href}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.88rem',
                      fontWeight: 800,
                      color: 'var(--color-primary)',
                      textDecoration: 'none'
                    }}
                  >
                    <span>{card.linkLabel}</span>
                    <ArrowRight size={15} />
                  </Link>
                )}
              </article>
            ))}
          </div>
        )}

        {specs.length > 0 && (
          <div
            style={{
              background: 'var(--bg-card, var(--color-surface))',
              border: '1.5px solid var(--border-color, var(--color-border))',
              borderRadius: '20px',
              padding: 'clamp(1.5rem, 3vw, 2.25rem)',
              marginBottom: faqs.length > 0 ? '3.5rem' : '2rem',
              boxShadow: 'var(--shadow-sm)'
            }}
          >
            <div style={{ marginBottom: '1.5rem' }}>
              <h2
                style={{
                  fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)',
                  fontWeight: 900,
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--color-text-primary)',
                  margin: '0 0 0.45rem'
                }}
              >
                {specsHeading}
              </h2>
              {specsIntro && (
                <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                  {specsIntro}
                </p>
              )}
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
                gap: '1rem'
              }}
            >
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  style={{
                    background: 'var(--color-subtle, rgba(148, 163, 184, 0.08))',
                    border: '1px solid var(--border-color, var(--color-border))',
                    borderRadius: '14px',
                    padding: '1.1rem 1.25rem'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.4rem' }}>
                    <CheckCircle2 size={16} style={{ color: '#10b981', flexShrink: 0 }} />
                    <h3 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 800, color: 'var(--color-text-primary)' }}>
                      {spec.label}
                    </h3>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--color-text-secondary)', lineHeight: 1.55 }}>
                    {spec.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {faqs.length > 0 && (
          <div style={{ maxWidth: '920px', margin: '0 auto 2.5rem' }}>
            <h2
              style={{
                fontSize: 'clamp(1.45rem, 2.6vw, 2rem)',
                fontWeight: 900,
                fontFamily: 'var(--font-heading)',
                color: 'var(--color-text-primary)',
                textAlign: 'center',
                marginBottom: '1.5rem'
              }}
            >
              Frequently Asked Questions
            </h2>
            <div style={{ display: 'grid', gap: '0.95rem' }}>
              {faqs.map((item) => (
                <div
                  key={item.q}
                  style={{
                    background: 'var(--bg-card, var(--color-surface))',
                    border: '1px solid var(--border-color, var(--color-border))',
                    borderRadius: '14px',
                    padding: '1.25rem 1.4rem',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  <h3
                    style={{
                      fontSize: '1.02rem',
                      fontWeight: 800,
                      color: 'var(--color-text-primary)',
                      margin: '0 0 0.45rem',
                      lineHeight: 1.35
                    }}
                  >
                    {item.q}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.92rem',
                      color: 'var(--color-text-secondary)',
                      lineHeight: 1.65,
                      margin: 0
                    }}
                  >
                    {item.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {relatedLinks.length > 0 && (
          <nav
            aria-label="Related studio pages"
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.75rem',
              paddingTop: '0.5rem'
            }}
          >
            {relatedLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  padding: '0.55rem 1rem',
                  borderRadius: '999px',
                  background: 'var(--bg-card, var(--color-surface))',
                  border: '1px solid var(--border-color, var(--color-border))',
                  color: 'var(--color-text-primary)',
                  fontSize: '0.84rem',
                  fontWeight: 700,
                  textDecoration: 'none'
                }}
              >
                <span>{link.label}</span>
                <ArrowRight size={13} style={{ color: 'var(--color-primary)' }} />
              </Link>
            ))}
          </nav>
        )}
      </div>
    </section>
  );
}
