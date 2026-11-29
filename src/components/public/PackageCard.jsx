'use client';

import React from 'react';
import { CheckCircle, Zap, Trophy, Sparkles, Clock, ArrowRight, Layers, PenTool, Tag } from 'lucide-react';
import { useAppState } from '../../context/StateContext';
import { getServiceDiscountPercent, normalizeServiceKey as _normalizeServiceKey } from '../../utils/promoUtils';
import { getPackageSizeInfo } from '../../utils/packageSizeUtils';

const PALETTES = [
  {
    color: 'var(--color-primary)',
    bgLight: 'var(--color-primary-light)',
    border: 'var(--color-border)',
    btnGradient: 'var(--color-action-bg)',
    glow: 'var(--color-primary-glow)'
  },
  {
    color: 'var(--color-primary)',
    bgLight: 'var(--color-primary-light)',
    border: 'var(--color-primary)',
    btnGradient: 'var(--color-action-bg)',
    glow: 'var(--color-primary-glow)'
  },
  {
    color: 'var(--color-secondary)',
    bgLight: 'var(--color-primary-light)',
    border: 'var(--color-border)',
    btnGradient: 'var(--color-action-bg)',
    glow: 'var(--color-primary-glow)'
  }
];

const getTierTheme = (idx = 0, serviceType = '') => {
  const pal = PALETTES[idx % PALETTES.length];
  const sType = (serviceType || '').toLowerCase().replace('-', '_');

  let defaultIcon = Layers;
  let serviceLabel = 'EMBROIDERY DIGITIZING';

  if (sType.includes('vec')) {
    defaultIcon = PenTool;
    serviceLabel = 'EMBROIDERY DIGITIZING';
  } else if (sType.includes('patch')) {
    defaultIcon = Tag;
    serviceLabel = 'CUSTOM MANUFACTURED PATCHES';
  }

  return {
    packageNumber: idx + 1,
    ...pal,
    defaultIcon,
    serviceLabel
  };
};

export const PackageCard = ({ cat = {}, idx = 0, onSelect, forceCategory = '' }) => {
  const isPopular = Boolean(cat.is_popular || cat.popular || cat.badge_text === 'MOST POPULAR' || cat.badge === 'MOST POPULAR' || cat.badge === 'BEST VALUE');
  const rawService = cat.service_type || cat.category || forceCategory || '';
  const tierTheme = getTierTheme(idx, rawService);
  const IconComp = cat.icon || (idx === 0 ? Zap : idx === 1 ? Trophy : Sparkles);

  const { siteSettings } = useAppState?.() || {};
  const activePromo = siteSettings?.promotionsEnabled === true && Array.isArray(siteSettings?.promotions) ? siteSettings.promotions.find(p => p.status === 'active') : null;
  const promoPercent = getServiceDiscountPercent(rawService, activePromo, siteSettings);

  // Rate Formatting with exact 2 decimal places e.g. $4.50, $15.00
  let numericPrice = (cat.price !== undefined && cat.price !== null && cat.price !== '') ? parseFloat(cat.price) : null;
  let displayRate = '$10.00';

  if (numericPrice !== null && !isNaN(numericPrice)) {
    displayRate = `$${numericPrice.toFixed(2)}`;
  } else if (cat.rate) {
    const rawRateStr = String(cat.rate).replace(/\/.*$/, '').trim();
    const priceMatch = rawRateStr.match(/\d+(?:\.\d+)?/);
    if (priceMatch) {
      displayRate = `$${parseFloat(priceMatch[0]).toFixed(2)}`;
    } else {
      displayRate = rawRateStr.startsWith('$') ? rawRateStr : `$${rawRateStr}`;
    }
  }

  // Strike price formatting with exact 2 decimal places e.g. $5.00, $20.00
  let displayStrikePrice = null;
  const rawOrig = cat.original_price ?? cat.originalPrice ?? cat.strikePrice;
  if (rawOrig !== undefined && rawOrig !== null && rawOrig !== '') {
    const parsedOrig = typeof rawOrig === 'number' ? rawOrig : parseFloat(String(rawOrig).replace(/[^\d.]/g, ''));
    if (!isNaN(parsedOrig)) {
      displayStrikePrice = `$${parsedOrig.toFixed(2)}`;
    }
  }

  const unitText = cat.price_unit || cat.unit || (rawService.toLowerCase().includes('patch') ? '/ PIECE' : '/ DESIGN');
  const badgeText = cat.badge_text || cat.badge || cat.discountTag || (isPopular ? 'MOST POPULAR' : (idx === 0 ? 'BASIC' : 'PRO'));
  const descriptionText = cat.subtitle || cat.subTitle || cat.description || '';
  const turnaroundText = cat.turnaround_time || cat.delivery || '4–12 Hours';
  const buttonText = cat.button_text || cat.btnText || `Order ${cat.title ? cat.title.split(' ')[0] : 'Package'} (${displayRate})`;

  return (
    <div
      onClick={() => onSelect && onSelect(cat)}
      onMouseEnter={(e) => {
        e.currentTarget.style.boxShadow = isPopular ? `0 16px 36px ${tierTheme.glow}` : 'var(--shadow-lg)';
        e.currentTarget.style.transform = 'translateY(-6px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.boxShadow = isPopular ? `0 12px 30px ${tierTheme.glow}` : 'var(--shadow-sm)';
        e.currentTarget.style.transform = isPopular ? 'translateY(-4px)' : 'none';
      }}
      style={{
        background: 'var(--color-surface, #ffffff)',
        border: isPopular ? `2px solid ${tierTheme.color}` : '1.5px solid var(--color-border)',
        borderRadius: '18px',
        padding: '1.75rem 1.4rem 1.35rem',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: '100%',
        boxShadow: isPopular ? `0 12px 30px ${tierTheme.glow}` : 'var(--shadow-sm)',
        transform: isPopular ? 'translateY(-4px)' : 'none',
        transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
        cursor: 'pointer',
        overflow: 'visible'
      }}
    >
      {/* Top Badge Pill */}
      {badgeText && (
        <span style={{
          position: 'absolute',
          top: '-12px',
          left: '50%',
          transform: 'translateX(-50%)',
          background: tierTheme.color,
          color: '#ffffff',
          padding: '0.25rem 1rem',
          borderRadius: '9999px',
          fontSize: '0.7rem',
          fontWeight: 900,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
          zIndex: 20,
          boxShadow: `0 4px 12px ${tierTheme.glow}`
        }}>
          {badgeText}
        </span>
      )}

      <div>
        {/* Header with Icon and Category Tag */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem' }}>
          <div style={{ background: tierTheme.bgLight, color: tierTheme.color, padding: '0.5rem', borderRadius: '10px', display: 'flex', flexShrink: 0 }}>
            <IconComp size={20} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <span style={{ fontSize: '0.68rem', fontWeight: 800, color: tierTheme.color, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block' }}>
              {tierTheme.serviceLabel} · #{idx + 1}
            </span>
            <h3 style={{ fontSize: '1.125rem', fontFamily: 'var(--font-heading, "Inter", sans-serif)', fontWeight: 900, margin: '0.1rem 0 0', color: 'var(--color-text-primary)', lineHeight: 1.25, minHeight: '2.8rem', display: 'flex', alignItems: 'center' }}>
              {cat.title}
            </h3>

            {/* Prominent Max Size Badge */}
            {(() => {
              const sizeInfo = getPackageSizeInfo(cat, rawService, idx);
              return (
                <div style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  background: tierTheme.bgLight,
                  color: tierTheme.color,
                  border: `1px solid ${tierTheme.border}`,
                  padding: '0.22rem 0.6rem',
                  borderRadius: '7px',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  marginTop: '0.45rem',
                  marginBottom: '0.35rem'
                }}>
                  <span>📏</span>
                  <span>Max Size: <strong>{sizeInfo.limit}</strong></span>
                  <span style={{ opacity: 0.85, fontWeight: 700, fontSize: '0.72rem' }}>• {sizeInfo.label}</span>
                </div>
              );
            })()}
          </div>
        </div>

        {descriptionText && (
          <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginBottom: '1rem', lineHeight: 1.45, minHeight: '2.8rem' }}>
            {descriptionText}
          </p>
        )}

        {/* Price Box - Centered in the middle */}
        <div style={{
          marginBottom: '1.15rem',
          padding: '0.85rem 1rem',
          background: 'var(--color-surface-elevated, var(--bg-surface))',
          borderRadius: '12px',
          border: '1px solid var(--color-border)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center'
        }}>
          <div style={{ display: 'inline-flex', alignItems: 'baseline', justifyContent: 'center', gap: '0.45rem', flexWrap: 'wrap' }}>
            <div style={{ fontSize: '2.25rem', fontWeight: 900, color: tierTheme.color, lineHeight: 1, letterSpacing: '-0.03em' }}>
              {displayRate}
            </div>
            {displayStrikePrice && (
              <div style={{ fontSize: '1.1rem', color: 'var(--color-text-muted)', textDecoration: 'line-through', fontWeight: 700 }}>
                {displayStrikePrice}
              </div>
            )}
            {promoPercent > 0 && (
              <span style={{ fontSize: '0.72rem', padding: '0.18rem 0.5rem', borderRadius: '6px', background: '#ecfdf5', color: '#047857', fontWeight: 800, border: '1px solid #a7f3d0' }}>
                {promoPercent}% OFF
              </span>
            )}
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', fontWeight: 800, marginTop: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.04em', textAlign: 'center' }}>
            {unitText}
          </div>
        </div>

        {/* Features Checklist */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.35rem' }}>
          {(cat.features || []).map((feat, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
              <div style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)', padding: '0.15rem', borderRadius: '50%', marginTop: '2px', flexShrink: 0, display: 'flex' }}>
                <CheckCircle size={13} />
              </div>
              <span style={{ fontSize: '0.825rem', color: 'var(--color-text-primary)', fontWeight: 600, lineHeight: 1.35 }}>
                {feat}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Order CTA */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            if (onSelect) onSelect(cat);
          }}
          style={{
            width: '100%',
            justifyContent: 'center',
            fontWeight: 800,
            fontSize: '0.9rem',
            padding: '0.75rem 1rem',
            borderRadius: '10px',
            display: 'flex',
            alignItems: 'center',
            gap: '0.4rem',
            cursor: 'pointer',
            background: tierTheme.btnGradient,
            color: '#ffffff',
            border: 'none',
            boxShadow: `0 4px 14px ${tierTheme.glow}`,
            transition: 'transform 0.2s ease'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <span>{buttonText}</span>
          <ArrowRight size={15} />
        </button>

        {turnaroundText && (
          <div style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--color-text-muted)', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem' }}>
            <Clock size={13} style={{ color: tierTheme.color }} /> Express Delivery: {turnaroundText}
          </div>
        )}
      </div>

    </div>
  );
};

export default PackageCard;
