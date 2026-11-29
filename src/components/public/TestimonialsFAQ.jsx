'use client';

import React from 'react';
import { useAppState } from '../../context/StateContext';
import { Star, Quote, CheckCircle2 } from 'lucide-react';
import { normalizeCategory, matchCategory } from '../../utils/categoryUtils';

export const TestimonialsFAQ = () => {
  const appState = useAppState?.() || {};

  const { activeHomeServiceTab = 'all', homePageConfig = {} } = appState;
  const activeTab = normalizeCategory(activeHomeServiceTab || 'all');

  const dbSettings = homePageConfig?.settings || {};
  const testTitle = dbSettings.testimonials_title || 'Trusted by Commercial Embroiderers & Apparel Brands';
  const testSub = dbSettings.testimonials_sub || 'From complex 3D puff cap digitizing to crisp left chest polo logos, commercial embroidery shops trust our stitch precision on every run.';

  const mappedTestimonials = (appState.testimonials || []).map(t => ({
    name: t.client_name || t.name || 'Verified Client',
    role: t.company ? `${t.role ? t.role + ', ' : ''}${t.company}` : (t.role || 'Verified Customer'),
    rating: t.rating || 5,
    comment: t.review_text || t.comment || '',
    avatar: t.avatar_url || t.avatar || null,
    service: t.service_category || t.service || 'Embroidery',
    isActive: t.is_active !== false
  }));

  // Filter testimonials based on category; keep the main homepage focused strictly on Embroidery Digitizing
  const activeTestimonials = mappedTestimonials.filter(t => t.isActive && !String(t.service || '').toLowerCase().includes('vector'));
  const filteredTestimonials = activeTestimonials.filter(t => {
    if (activeTab === 'all') return !String(t.service || '').toLowerCase().includes('patch');
    return matchCategory(t.service, activeTab);
  });
  const displayTestimonials = filteredTestimonials.length > 0
    ? filteredTestimonials
    : activeTestimonials.filter(t => !String(t.service || '').toLowerCase().includes('patch'));

  return (
    <section id="testimonials" style={{ padding: '3.75rem 0', background: 'transparent', position: 'relative' }}>
      <div className="container">
        
        {/* Testimonials Block */}
        <div>
          <div style={{ textAlign: 'center', maxWidth: '750px', margin: '0 auto 3.5rem' }}>
            <div className="badge-pill-glow" style={{ marginBottom: '1rem' }}>
              <Quote size={15} style={{ color: 'var(--color-primary)' }} />
              <span>Verified Customer Feedback</span>
            </div>
            <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 2.75rem)', color: 'var(--navy-950)', marginBottom: '1rem', fontWeight: 900, letterSpacing: '-0.02em', lineHeight: 1.2 }}>
              {testTitle.includes('3,900+') || testTitle.includes('1,200+') ? (
                <>Trusted by <span className="text-gradient-orange">Commercial Embroiderers</span> & Apparel Brands</>
              ) : (
                testTitle
              )}
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.65 }}>
              {testSub}
            </p>
          </div>

          <div className="grid-responsive-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 320px), 1fr))', gap: '1.5rem' }}>
            {displayTestimonials.map((t, idx) => {
              const serviceLabel = (t.service || 'Embroidery').charAt(0).toUpperCase() + (t.service || 'Embroidery').slice(1);
              return (
                <div 
                  key={idx}
                  className="card"
                  style={{
                    background: 'var(--bg-card)',
                    padding: '2.35rem 2.1rem',
                    borderRadius: '22px',
                    boxShadow: 'var(--shadow-md)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    border: '2px solid var(--color-border)',
                    position: 'relative'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                      <div style={{ display: 'flex', gap: '3px', color: '#f59e0b' }}>
                        {[...Array(t.rating)].map((_, i) => (
                          <Star key={i} size={17} fill="currentColor" stroke="none" />
                        ))}
                      </div>
                      <span style={{ 
                        fontSize: '0.75rem', 
                        fontWeight: 800, 
                        background: 'var(--color-primary-light)', 
                        color: 'var(--color-primary)',
                        border: '1px solid var(--color-border)',
                        padding: '0.25rem 0.65rem',
                        borderRadius: '9999px',
                        textTransform: 'uppercase',
                        letterSpacing: '0.04em'
                      }}>
                        {serviceLabel}
                      </span>
                    </div>
                    <p style={{ color: 'var(--color-text-secondary, var(--navy-800))', fontSize: '1.02rem', fontWeight: 550, lineHeight: 1.65, marginBottom: '2rem', fontStyle: 'italic' }}>
                      "{t.comment}"
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem', borderTop: '1px solid var(--color-border)', paddingTop: '1.25rem' }}>
                    {t.avatar ? (
                      <img 
                        src={t.avatar} 
                        alt={t.name} 
                        style={{ width: '46px', height: '46px', borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--color-border)' }}
                      />
                    ) : (
                      <div style={{
                        width: '46px',
                        height: '46px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg, var(--color-secondary), var(--color-primary))',
                        color: 'var(--color-text-on-primary, #ffffff)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 900,
                        fontSize: '1.1rem',
                        border: '2px solid var(--color-border)',
                        boxShadow: '0 2px 8px var(--color-primary-glow)',
                        flexShrink: 0
                      }}>
                        {(t.name || 'U').charAt(0).toUpperCase()}
                      </div>
                    )}
                    <div>
                      <div style={{ fontWeight: 900, fontSize: '0.98rem', color: 'var(--color-text-primary, var(--navy-950))', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        {t.name} <CheckCircle2 size={15} style={{ color: 'var(--color-success, #10b981)' }} />
                      </div>
                      <div style={{ fontSize: '0.82rem', color: 'var(--color-text-muted, var(--text-muted))', fontWeight: 650 }}>{t.role}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

export default TestimonialsFAQ;

