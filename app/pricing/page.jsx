'use client';

import React, { useState } from 'react';
import { Layers, PenTool as _PenTool, Tag, ArrowRight, CheckCircle, Sparkles, Clock, ShieldCheck, Zap } from 'lucide-react';
import { useAppState } from '../../src/context/StateContext';
import { getAvailableTiers, buildPackageOrderUrl, isDescendingPatchSchedule } from '../../src/utils/livePricing';
import { getPackageSizeInfo } from '../../src/utils/packageSizeUtils';
import { useNavigate } from '../../src/utils/navigation';

const DEFAULT_ALL_PACKAGES = {
  embroidery: [
    {
      display_order: 1,
      service_type: 'embroidery',
      badge_text: 'BASIC',
      is_popular: false,
      title: 'Left Chest & Cap Small Logo',
      subtitle: 'Commercial stitch files for caps, polos, shirts & jackets (.DST, .PES, .EMB)',
      price: 10,
      original_price: 15,
      price_unit: '/ DESIGN',
      turnaround_time: '4–12 Hours',
      button_text: 'Order Left Chest Logo',
      features: [
        'Up to 4" x 4" Dimensions',
        '100% Manual Hand-Mapped Pathing (No Auto-Trace)',
        'Cap Curved Profile Optimization',
        'Optimized Stitch Pathing for Smooth Production',
        'All Machine Formats: Tajima .DST, Wilcom .EMB, Brother .PES',
        'Production PDF Color Sequence Sheet Included'
      ]
    },
    {
      display_order: 2,
      service_type: 'embroidery',
      badge_text: 'MOST POPULAR',
      is_popular: true,
      title: 'Mid-Size Jacket & Sleeve Design',
      subtitle: 'Medium complexity artwork up to 7" x 7" with calculated density and pull compensation.',
      price: 20,
      original_price: 30,
      price_unit: '/ DESIGN',
      turnaround_time: '6–12 Hours',
      button_text: 'Order Mid-Size Design',
      features: [
        'Up to 7" x 7" Medium Artwork Area',
        'Complex Multi-Color Layering & Pathing',
        'Underlay Pull & Push Compensation',
        'Free Unlimited Production Revisions',
        'Production PDF Color Sequence Sheet Included'
      ]
    },
    {
      display_order: 3,
      service_type: 'embroidery',
      badge_text: 'PRO / 3D PUFF',
      is_popular: false,
      title: 'Full Back & 3D Puff Foam',
      subtitle: 'High stitch count full jacket back designs up to 12" x 12" and specialty 3D puff foam.',
      price: 35,
      original_price: 50,
      price_unit: '/ DESIGN',
      turnaround_time: '8–12 Hours',
      button_text: 'Order Full Back / 3D',
      features: [
        'Up to 12" x 12" Full Back Area',
        'High Density 3D Puff Foam Layering',
        'Jacket & Hoodie Fabric Calibration',
        'Color Stops & Machine Trim Optimization',
        '24/7 Priority Master Digitizer Support'
      ]
    }
  ],
  patches: [
    {
      display_order: 1,
      service_type: 'patches',
      badge_text: 'STARTER RUN',
      is_popular: false,
      title: 'Starter Batch (50–99 Pcs)',
      subtitle: 'Standard embroidered, woven or 3D PVC patches up to 3.5" × 3.5" with free digital proof.',
      sizeLimit: 'Up to 3.5" × 3.5"',
      sizeLabel: 'Starter (Up to 3.5")',
      maxSizeInches: 3.5,
      price: 3.50,
      original_price: 4.00,
      price_unit: '/ PIECE',
      turnaround_time: '10–14 Business Days',
      button_text: 'Order Starter Batch ($3.50)',
      features: [
        '50–99 Pieces · Up to 3.5" × 3.5"',
        '12-Hour Free Digital Production Proof',
        'Velcro Hook & Loop or Iron-On Backings',
        'Custom Embroidered, Woven or 3D PVC',
        'Oversized 5"+ patches priced with size surcharge'
      ]
    },
    {
      display_order: 2,
      service_type: 'patches',
      badge_text: 'MOST POPULAR',
      is_popular: true,
      title: 'Standard Batch (100–249 Pcs)',
      subtitle: 'Volume savings for uniforms, hats, clubs & apparel brands up to 4" × 4".',
      sizeLimit: 'Up to 4" × 4"',
      sizeLabel: 'Standard (Up to 4")',
      maxSizeInches: 4.0,
      price: 2.40,
      original_price: 3.00,
      price_unit: '/ PIECE',
      turnaround_time: '10–14 Business Days',
      button_text: 'Order Standard Batch ($2.40)',
      features: [
        '100–249 Pieces · Up to 4" × 4"',
        'Merrowed Border or Laser-Cut Edge',
        'Up to 9 Thread Colors Included Free',
        'Free Digital Proof with Unlimited Edits',
        'Free Worldwide Express Air Shipping'
      ]
    },
    {
      display_order: 3,
      service_type: 'patches',
      badge_text: 'WHOLESALE BULK',
      is_popular: false,
      title: 'Wholesale Bulk (250+ Pcs)',
      subtitle: 'Lowest factory-direct wholesale per-unit rate for 250+ patches up to 4" × 4".',
      sizeLimit: 'Up to 4" × 4"',
      sizeLabel: 'Wholesale (Up to 4")',
      maxSizeInches: 4.0,
      price: 1.45,
      original_price: 2.00,
      price_unit: '/ PIECE',
      turnaround_time: '10–14 Business Days',
      button_text: 'Order Wholesale Bulk ($1.45)',
      features: [
        '250+ Pieces · Up to 4" × 4"',
        'Factory Direct Wholesale Rate ($1.45/pc)',
        'Priority Dedicated Manufacturing Line',
        'Custom Retail Backer Cards Available',
        'Dedicated Production QA Manager'
      ]
    }
  ]
};

const PALETTES = [
  {
    color: 'var(--color-primary)',
    bgLight: 'var(--color-primary-light)',
    border: 'var(--color-border)',
    btnBg: 'var(--color-action-bg)',
    glowColor: 'var(--color-primary-glow)'
  },
  {
    color: 'var(--color-primary)',
    bgLight: 'var(--color-primary-light)',
    border: 'var(--color-primary)',
    btnBg: 'var(--color-action-bg)',
    glowColor: 'var(--color-primary-glow)'
  },
  {
    color: 'var(--color-secondary)',
    bgLight: 'var(--color-primary-light)',
    border: 'var(--color-border)',
    btnBg: 'var(--color-action-bg)',
    glowColor: 'var(--color-primary-glow)'
  }
];

// Universal Tier Theme: supports any number of packages
const getPackageTierTheme = (packageNumber, serviceType = 'embroidery') => {
  const norm = (serviceType || '').toLowerCase().replace('-', '_');
  let icon = Layers;
  let serviceLabel = 'EMBROIDERY DIGITIZING';
  let orderType = 'embroidery';

  if (norm.startsWith('patch')) {
    icon = Tag;
    serviceLabel = 'CUSTOM MANUFACTURED PATCHES';
    orderType = 'patch';
  }

  const order = Number(packageNumber) || 1;
  const pal = PALETTES[(order - 1) % PALETTES.length];

  return {
    packageNumber: order,
    ...pal,
    icon,
    serviceLabel,
    orderType
  };
};

export default function PricingPage() {
  const { dynamicPricingTiers = [] } = useAppState();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'embroidery' | 'vector_art' | 'patches'

  const handleOrder = (serviceType, title, price, packageId, tierKey = 'standard') => {
    navigate(buildPackageOrderUrl({
      service: serviceType,
      tier: tierKey || 'standard',
      packageId: packageId || null,
      source: 'pricing_page'
    }));
  };

  const getCategoryCount = (categoryKey) => {
    const dbTiers = getAvailableTiers(dynamicPricingTiers, categoryKey);
    return dbTiers.length;
  };

  // Show only verified, currently available packages from the live catalog.
  const getPackages = () => {
    if (activeTab === 'all') {
      const embTiers = getAvailableTiers(dynamicPricingTiers, 'embroidery');
      const patchTiers = getAvailableTiers(dynamicPricingTiers, 'patches');
      const coreDefs = [
        ...embTiers.map((db, idx) => ({ cat: 'embroidery', pkgNum: idx + 1, tierKey: idx === 0 ? 'basic' : idx === 1 ? 'standard' : 'premium', def: DEFAULT_ALL_PACKAGES.embroidery[idx] || DEFAULT_ALL_PACKAGES.embroidery[0], db })),
        ...patchTiers.slice(0, 1).map((db) => ({ cat: 'patches', pkgNum: 1, tierKey: 'basic', def: DEFAULT_ALL_PACKAGES.patches[0], db }))
      ];

      return coreDefs.filter(({ db }) => Boolean(db)).map(({ cat, pkgNum, tierKey, def, db }) => {
        const theme = getPackageTierTheme(pkgNum, cat);
        const data = db || def;
        const sizeInfo = getPackageSizeInfo(data, cat, pkgNum - 1);
        return {
          id: data.id || `core-${cat}`,
          tierKey,
          serviceType: theme.orderType,
          categoryLabel: theme.serviceLabel,
          sizeInfo,
          badgeText: data.badge_text || def.badge_text,
          isPopular: data.is_popular !== undefined ? data.is_popular : def.is_popular,
          title: data.title || def.title,
          subtitle: data.subtitle || def.subtitle,
          price: (data.price !== undefined && data.price !== null) ? Number(data.price) : def.price,
          originalPrice: data.original_price ? Number(data.original_price) : def.original_price,
          priceUnit: data.price_unit || def.price_unit,
          turnaround: data.turnaround_time || def.turnaround_time,
          buttonText: data.button_text || def.button_text,
          features: Array.isArray(data.features) && data.features.filter(f => f && f.trim()).length > 0
            ? data.features.filter(f => f && f.trim())
            : def.features,
          theme
        };
      });
    }

    // Specific category selected: render ALL dynamic packages in DB or defaults
    const dbTiers = getAvailableTiers(dynamicPricingTiers, activeTab);
    const usePatchDefaultsForInvertedDb = activeTab === 'patches' && dbTiers.length > 0 && !isDescendingPatchSchedule(dbTiers);

    const sourcePackages = dbTiers.length > 0 ? dbTiers : (DEFAULT_ALL_PACKAGES[activeTab] || []);

    return sourcePackages.map((raw, idx) => {
      const pkgNum = idx + 1;
      const tierKey = idx === 0 ? 'basic' : idx === 1 ? 'standard' : 'premium';
      const theme = getPackageTierTheme(pkgNum, activeTab);
      const def = (DEFAULT_ALL_PACKAGES[activeTab] || [])[Math.min(idx, (DEFAULT_ALL_PACKAGES[activeTab] || []).length - 1)];
      const data = usePatchDefaultsForInvertedDb && def ? { ...def, id: raw.id || def.id } : raw;
      const sizeInfo = getPackageSizeInfo(data, activeTab, idx);

      return {
        id: raw.id || `${activeTab}-tier-${pkgNum}`,
        tierKey,
        serviceType: theme.orderType,
        categoryLabel: `${theme.serviceLabel} · PACKAGE #${pkgNum}`,
        sizeInfo,
        badgeText: data.badge_text,
        isPopular: Boolean(data.is_popular),
        title: data.title,
        subtitle: data.subtitle,
        price: (data.price !== undefined && data.price !== null) ? Number(data.price) : 0,
        originalPrice: data.original_price ? Number(data.original_price) : null,
        priceUnit: data.price_unit || (activeTab === 'patches' ? '/ PIECE' : '/ DESIGN'),
        turnaround: data.turnaround_time,
        buttonText: data.button_text || `Order ${data.title ? data.title.split(' ')[0] : 'Package'}`,
        features: Array.isArray(data.features) && data.features.filter(f => f && f.trim()).length > 0
          ? data.features.filter(f => f && f.trim())
          : [],
        theme
      };
    });
  };

  const displayedPackages = getPackages();

  const tabButtons = [
    { key: 'all', label: 'All Studio Packages', icon: Sparkles },
    { key: 'embroidery', label: `Embroidery Digitizing (${getCategoryCount('embroidery')})`, icon: Layers },
    { key: 'patches', label: `Custom Patches (${getCategoryCount('patches')})`, icon: Tag }
  ];


  return (
    <main style={{ padding: 'clamp(2.5rem, 5vh, 4rem) clamp(1rem, 3vw, 2rem) 5rem', background: 'var(--bg-main)', minHeight: '100vh', color: 'var(--color-text-primary)', fontFamily: 'var(--font-body, "Inter", sans-serif)' }}>
      <div className="container" style={{ maxWidth: '1240px', margin: '0 auto', overflow: 'visible' }}>
        
        {/* Header Hero */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.45rem',
            background: 'var(--color-primary-light)',
            border: '1px solid var(--border-color)',
            color: 'var(--color-primary)',
            padding: '0.4rem 1.1rem',
            borderRadius: '9999px',
            fontSize: '0.85rem',
            fontWeight: '800',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            marginBottom: '1.25rem',
            boxShadow: 'var(--shadow-sm)'
          }}>
            <Sparkles size={16} />
            Two Master Studio Services · Simple Flat Rates
          </div>

          <h1 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontFamily: 'var(--font-heading)', fontWeight: 900, color: 'var(--color-text-primary)', marginBottom: '1.25rem', lineHeight: 1.12, letterSpacing: '-0.025em' }}>
            Choose Your <span style={{ color: 'var(--color-primary)' }}>Service & Package</span>
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--color-text-muted)', maxWidth: '680px', margin: '0 auto', lineHeight: 1.65 }}>
            Transparent factory-direct rates for commercial embroidery digitizing and physical custom patches. Free minor revisions and clean sew-out guarantees included.
          </p>

          {/* Interactive Category Tabs */}
          <div style={{
            display: 'inline-flex',
            gap: '0.5rem',
            background: 'var(--bg-card)',
            padding: '0.45rem',
            borderRadius: '9999px',
            boxShadow: 'var(--shadow-sm)',
            border: '1.5px solid var(--border-color)',
            marginTop: '2rem',
            flexWrap: 'wrap',
            justifyContent: 'center'
          }}>
            {tabButtons.map(t => {
              const isActive = activeTab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setActiveTab(t.key)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    padding: '0.55rem 1.25rem',
                    borderRadius: '9999px',
                    border: 'none',
                    background: isActive ? 'var(--color-action-bg)' : 'transparent',
                    color: isActive ? '#ffffff' : 'var(--color-text-primary)',
                    fontWeight: isActive ? 800 : 700,
                    fontSize: '0.85rem',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    boxShadow: isActive ? '0 4px 14px var(--color-primary-glow)' : 'none'
                  }}
                >
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3 Packages Grid */}
        <h2 style={{ fontSize: 'clamp(1.35rem, 2.5vw, 1.85rem)', fontWeight: 900, textAlign: 'center', color: 'var(--color-text-primary)', margin: '0 0 0.75rem' }}>
          Available Studio Service Packages
        </h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
          gap: '1.5rem',
          alignItems: 'stretch',
          paddingTop: '1.25rem',
          overflow: 'visible'
        }}>
          {displayedPackages.map((pkg) => {
            const IconComp = pkg.theme.icon;

            return (
              <div 
                key={pkg.id} 
                className="card" 
                style={{
                  background: 'var(--bg-card)',
                  border: pkg.isPopular ? `2px solid ${pkg.theme.color}` : '1.5px solid var(--border-color)',
                  borderRadius: '18px',
                  padding: '1.75rem 1.4rem 1.35rem',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  boxShadow: pkg.isPopular ? `0 12px 30px ${pkg.theme.glowColor}` : 'var(--shadow-sm)',
                  transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                  position: 'relative',
                  overflow: 'visible',
                  transform: pkg.isPopular ? 'translateY(-4px)' : 'none'
                }}
              >
                {/* Top Badge Pill */}
                {pkg.badgeText && (
                  <span style={{
                    position: 'absolute',
                    top: '-12px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    background: pkg.theme.color,
                    color: '#ffffff',
                    padding: '0.25rem 1rem',
                    borderRadius: '9999px',
                    fontSize: '0.7rem',
                    fontWeight: 900,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    whiteSpace: 'nowrap',
                    zIndex: 20,
                    boxShadow: `0 4px 12px ${pkg.theme.glowColor}`
                  }}>
                    {pkg.badgeText}
                  </span>
                )}

                <div>
                  {/* Category Header */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', marginBottom: '0.85rem' }}>
                    <div style={{ background: pkg.theme.bgLight, color: pkg.theme.color, padding: '0.5rem', borderRadius: '10px', display: 'flex', flexShrink: 0 }}>
                      <IconComp size={20} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ fontSize: '0.68rem', fontWeight: 800, color: pkg.theme.color, textTransform: 'uppercase', letterSpacing: '0.05em', display: 'block' }}>
                        {pkg.categoryLabel}
                      </span>
                      <h3 style={{ fontSize: '1.125rem', fontFamily: 'var(--font-heading)', fontWeight: 900, margin: '0.1rem 0 0', color: 'var(--color-text-primary)', lineHeight: 1.25, minHeight: '2.8rem', display: 'flex', alignItems: 'center' }}>
                        {pkg.title}
                      </h3>
                      {pkg.sizeInfo && (
                        <div style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.35rem',
                          background: pkg.theme.bgLight,
                          color: pkg.theme.color,
                          padding: '0.2rem 0.6rem',
                          borderRadius: '7px',
                          fontSize: '0.73rem',
                          fontWeight: 800,
                          marginTop: '0.35rem'
                        }}>
                          <span>Max Size: {pkg.sizeInfo.limit}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {pkg.subtitle && (
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: 1.45, minHeight: '2.8rem' }}>
                      {pkg.subtitle}
                    </p>
                  )}

                  {/* Price Box - Centered in the middle */}
                  <div style={{
                    marginBottom: '1.15rem',
                    padding: '0.85rem 1rem',
                    background: 'var(--color-subtle, var(--bg-subtle))',
                    borderRadius: '12px',
                    border: '1px solid var(--border-color)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center'
                  }}>
                    <div style={{ display: 'inline-flex', alignItems: 'baseline', justifyContent: 'center', gap: '0.45rem' }}>
                      <div style={{ fontSize: '2.25rem', fontWeight: 900, color: pkg.theme.color, lineHeight: 1, letterSpacing: '-0.03em' }}>
                        ${typeof pkg.price === 'number' ? pkg.price.toFixed(2) : parseFloat(String(pkg.price).replace(/[^\d.]/g, '') || 0).toFixed(2)}
                      </div>
                      {pkg.originalPrice && (
                        <div style={{ fontSize: '1.1rem', color: 'var(--text-muted)', textDecoration: 'line-through', fontWeight: 700 }}>
                          ${typeof pkg.originalPrice === 'number' ? pkg.originalPrice.toFixed(2) : parseFloat(String(pkg.originalPrice).replace(/[^\d.]/g, '') || 0).toFixed(2)}
                        </div>
                      )}
                    </div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontWeight: 800, marginTop: '0.25rem', textTransform: 'uppercase', letterSpacing: '0.04em', textAlign: 'center' }}>
                      {pkg.priceUnit}
                    </div>
                  </div>

                  {/* Features Checklist */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1.35rem' }}>
                    {pkg.features.map((feat, i) => (
                      <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                        <div style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981', padding: '0.15rem', borderRadius: '50%', marginTop: '2px', flexShrink: 0, display: 'flex' }}>
                          <CheckCircle size={13} />
                        </div>
                        <span style={{ fontSize: '0.825rem', color: 'var(--color-text-secondary)', fontWeight: 600, lineHeight: 1.35 }}>
                          {feat}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Order CTA */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                  <button 
                    onClick={() => handleOrder(pkg.serviceType, pkg.title, pkg.price, pkg.id, pkg.tierKey)}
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
                      background: pkg.theme.btnBg,
                      color: '#ffffff',
                      border: 'none',
                      boxShadow: `0 4px 14px ${pkg.theme.glowColor}`,
                      transition: 'transform 0.2s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
                  >
                    <span>{pkg.buttonText}</span>
                    <ArrowRight size={15} />
                  </button>

                  {pkg.turnaround && (
                    <div style={{ textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem' }}>
                      <Clock size={13} style={{ color: pkg.theme.color }} /> Express Delivery: {pkg.turnaround}
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>

        {/* Bottom Trust Guarantee Bar */}
        <div style={{
          marginTop: '4.5rem',
          padding: '2rem 2.5rem',
          background: 'var(--bg-card)',
          borderRadius: '20px',
          border: '1px solid var(--border-color)',
          display: 'flex',
          justifyContent: 'space-around',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '2rem',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)', padding: '0.65rem', borderRadius: '12px' }}>
              <ShieldCheck size={24} />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--color-text-primary)' }}>100% Quality Guaranteed</div>
              <div style={{ fontSize: '0.825rem', color: 'var(--color-text-muted)' }}>Free unlimited stitch edits until satisfied</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)', padding: '0.65rem', borderRadius: '12px' }}>
              <Zap size={24} />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--color-text-primary)' }}>Lightning Turnaround</div>
              <div style={{ fontSize: '0.825rem', color: 'var(--color-text-muted)' }}>4 to 12 hour express production delivery</div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)', padding: '0.65rem', borderRadius: '12px' }}>
              <Clock size={24} />
            </div>
            <div>
              <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--color-text-primary)' }}>24/7 Studio Support</div>
              <div style={{ fontSize: '0.825rem', color: 'var(--color-text-muted)' }}>Direct access to master digitizing engineers</div>
            </div>
          </div>
        </div>

      </div>
    </main>
  );
}
