'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAppState } from '../../context/StateContext';
import {
  ArrowRight,
  Clock,
  ChevronDown,
  CheckCircle2,
  PackageCheck,
  Layers,
  Sparkles,
  ShieldCheck
} from 'lucide-react';
import { normalizeCategory, matchCategory } from '../../utils/categoryUtils';
import { getServiceStartingPrice, formatUSD } from '../../utils/livePricing';
import { PackageCard } from './PackageCard';

export const ServicesSection = () => {
  const {
    activeHomeServiceTab = 'all',
    openOrderWizard,
    protectedNavigate,
    dynamicPricingTiers = []
  } = useAppState();

  const activeTab = normalizeCategory(activeHomeServiceTab || 'all');
  const [openFaqIndex, setOpenFaqIndex] = useState(null);

  const handleLaunchOrder = (serviceType, tierKey = 'standard', pkgData = null) => {
    const sType = serviceType === 'patch' || serviceType === 'patches' ? 'patch' : 'embroidery';

    if (openOrderWizard) {
      openOrderWizard({
        type: sType,
        tierKey,
        title: pkgData?.title || undefined,
        rate: pkgData?.price ? `$${Number(pkgData.price).toFixed(2)}` : undefined
      });
    } else if (protectedNavigate) {
      protectedNavigate('customer', true, {
        type: sType,
        tierKey,
        title: pkgData?.title || undefined,
        rate: pkgData?.price ? `$${Number(pkgData.price).toFixed(2)}` : undefined
      });
    }
  };

  // Dynamic Tiers from DB grouped strictly by Embroidery Digitizing (homepage) & Custom Patches (header Services -> /custom-patches)
  const embroideryTiers = (dynamicPricingTiers || [])
    .filter(t => t?.is_active !== false && matchCategory(t.service_type, 'embroidery'))
    .sort((a, b) => (a.display_order || 0) - (b.display_order || 0));

  const patchTiers = (dynamicPricingTiers || [])
    .filter(t => t?.is_active !== false && matchCategory(t.service_type, 'patch'))
    .sort((a, b) => (a.display_order || 0) - (b.display_order || 0));

  const embroideryStart = getServiceStartingPrice(dynamicPricingTiers, 'embroidery');

  const serviceFaqs = {
    embroidery: [
      {
        q: 'What machine file formats will I receive?',
        a: 'We deliver all major commercial and home formats including Tajima (.DST), Wilcom (.EMB), Brother (.PES), Barudan (.DAT), Melco (.EXP), Husqvarna/Pfaff (.VP3), Janome (.JEF), plus PDF stitch simulation run-sheets with exact dimensions, color sequence, and stitch counts.'
      },
      {
        q: 'How fast is your standard delivery turnaround?',
        a: 'Most embroidery digitizing packages are delivered within 4–12 hours depending on size and complexity, with rush priority queues available at checkout.'
      },
      {
        q: 'Do you provide free revisions?',
        a: 'Yes. Minor production revisions and format adjustments are completely free so the delivered file sews out cleanly on your approved garment and machine.'
      },
      {
        q: 'Can you digitize 3D Puff / Foam embroidery for caps?',
        a: 'Absolutely. We specialize in 3D puff cap embroidery with heavy satin top stitching, calibrated underlay density, and capping stitches so EVA foam cuts cleanly.'
      }
    ],
    patches: [
      {
        q: 'What is the minimum order quantity (MOQ) for custom patches?',
        a: 'Our minimum order quantity is 50 pieces for custom embroidered, woven, PVC, or leather patches, including a free 12-hour digital proof and sample inspection.'
      },
      {
        q: 'Do I get to approve a digital proof before mass production?',
        a: 'Yes. Every patch batch includes a free 12-hour digital proof plus stitched photo confirmation before full production ships.'
      },
      {
        q: 'What backing options are available?',
        a: 'We manufacture patches with Military Velcro (Hook & Loop), Heat-Seal Iron-On, Peel & Stick Self-Adhesive, or Plain Sew-On backings.'
      },
      {
        q: 'What is the difference between Embroidered and Woven patches?',
        a: 'Embroidered patches feature classic raised threads on twill fabric, while woven patches use finer threads for crisp detail on small text down to 2mm.'
      }
    ]
  };

  return (
    <section
      id="services"
      style={{
        padding: '4.5rem 0 5.5rem',
        background: 'transparent',
        color: 'var(--text-main)',
        fontFamily: 'var(--font-body, "Inter", sans-serif)',
        position: 'relative',
        borderTop: '1px solid var(--color-border)'
      }}
    >
      <div className="container">
        {/* ====================================================================
            VIEW 1: UNIFIED VIP LANDING SHOWCASE (Embroidery Digitizing Only)
           ==================================================================== */}
        {activeTab === 'all' && (
          <div>
            {/* Section Header */}
            <div style={{ textAlign: 'center', maxWidth: '780px', margin: '0 auto 3rem' }}>
              <div className="badge-pill-glow" style={{ marginBottom: '0.9rem' }}>
                <Sparkles size={14} style={{ color: 'var(--color-primary)' }} />
                <span>Manual Wilcom Stitch Engineering</span>
              </div>
              <h2
                style={{
                  fontSize: 'clamp(1.95rem, 3.6vw, 2.75rem)',
                  fontWeight: 900,
                  color: 'var(--color-text-primary)',
                  letterSpacing: '-0.025em',
                  marginBottom: '0.75rem',
                  lineHeight: 1.15
                }}
              >
                Production-Ready Embroidery &amp; <span className="text-gradient-orange">Launch in Seconds</span>
              </h2>
              <p
                style={{
                  fontSize: '1.03rem',
                  color: 'var(--color-text-secondary)',
                  lineHeight: 1.65,
                  margin: 0
                }}
              >
                100% hand-mapped stitch files for caps, piqué polos, uniforms, and full jacket backs — engineered for commercial embroidery shops that demand zero thread breaks.
              </p>
            </div>

            {/* 3 Flagship Embroidery Specialization Cards */}
            <div
              className="grid-responsive-3"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 290px), 1fr))',
                gap: '1.5rem',
                marginBottom: '2.75rem',
                alignItems: 'stretch'
              }}
            >
              {[
                {
                  badge: embroideryStart !== null ? `Starts ${formatUSD(embroideryStart)}` : 'Up to 4" × 4"',
                  title: 'Left Chest & Piqué Polos',
                  desc: 'Center-out stabilized stitch pathing with push-pull compensation keeps small lettering crisp down to 4mm on golf shirts and uniforms.',
                  bullets: ['Contour + Tatami Underlay', '60wt Small Lettering Calibration', 'Tajima .DST, .EMB & .PES Included']
                },
                {
                  badge: '2mm–3mm Foam',
                  title: '3D Puff Foam Caps',
                  desc: 'Heavy satin columns with clean endpoint capping stitches slice EVA foam neatly along structured cap front panels and seams.',
                  bullets: ['Center-Outward Cap Sequencing', 'Zero Exposed Foam Edges', 'Barudan, Melco & Ricoma Tested']
                },
                {
                  badge: 'Up to 12" × 12"',
                  title: 'Full Jacket Backs & Applique',
                  desc: 'High-stitch-count centerpieces built with directional density tuning and minimal jump trims to prevent puckering.',
                  bullets: ['Lightweight Split-Fill Underlays', 'Tack-Down & Satin Applique Cuts', 'Full PDF Thread Run Sheet']
                }
              ].map((spec) => (
                <div
                  key={spec.title}
                  className="card"
                  style={{
                    background: 'var(--color-surface, var(--bg-card))',
                    border: '1.5px solid var(--color-border)',
                    borderRadius: '20px',
                    padding: '1.85rem 1.75rem',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: 'var(--shadow-sm)'
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.6rem', marginBottom: '1rem' }}>
                      <div
                        style={{
                          width: '42px',
                          height: '42px',
                          borderRadius: '12px',
                          background: 'var(--color-primary-light)',
                          border: '1px solid var(--color-border)',
                          color: 'var(--color-primary)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        <Layers size={20} />
                      </div>
                      <span
                        style={{
                          fontSize: '0.73rem',
                          fontWeight: 850,
                          background: 'var(--color-primary-light)',
                          color: 'var(--color-primary)',
                          border: '1px solid var(--color-border)',
                          padding: '0.28rem 0.72rem',
                          borderRadius: '9999px',
                          letterSpacing: '0.04em',
                          textTransform: 'uppercase'
                        }}
                      >
                        {spec.badge}
                      </span>
                    </div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 900, color: 'var(--color-text-primary)', marginBottom: '0.5rem', letterSpacing: '-0.015em' }}>
                      {spec.title}
                    </h3>
                    <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)', lineHeight: 1.55, marginBottom: '1.1rem' }}>
                      {spec.desc}
                    </p>
                  </div>
                  <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: '0.45rem' }}>
                    {spec.bullets.map((pt) => (
                      <li key={pt} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.84rem', color: 'var(--color-text-primary)', fontWeight: 600 }}>
                        <CheckCircle2 size={15} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Direct Action Strip */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.85rem', flexWrap: 'wrap', marginBottom: '4rem' }}>
              <Link
                href="/order?service=embroidery&source=get_started"
                className="btn-vip-primary"
                style={{ padding: '0.88rem 1.75rem', fontSize: '0.95rem', textDecoration: 'none' }}
              >
                <span>Start Embroidery Order</span>
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/services/embroidery-digitizing"
                className="btn btn-outline"
                style={{
                  padding: '0.88rem 1.45rem',
                  borderRadius: '0.75rem',
                  borderColor: 'var(--color-border)',
                  color: 'var(--color-text-primary)',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                Full Machine Formats &amp; Specs
              </Link>
            </div>

            {/* Live Database Embroidery Packages Grid Directly on Landing Page */}
            <div id="homepage-packages" style={{ scrollMarginTop: '110px' }}>
              <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'var(--color-primary)', fontWeight: 850, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: '0.55rem' }}>
                  <ShieldCheck size={16} />
                  <span>Transparent Flat-Rate Tiers</span>
                </div>
                <h3 style={{ fontSize: 'clamp(1.6rem, 2.8vw, 2.15rem)', fontWeight: 900, color: 'var(--color-text-primary)', margin: '0 0 0.5rem', letterSpacing: '-0.02em' }}>
                  Select an Embroidery Package to Order Instantly
                </h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.96rem', maxWidth: '620px', margin: '0 auto' }}>
                  Click any package below to upload your logo and lock in flat-rate pricing with zero hidden stitch-count surprises.
                </p>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 285px), 1fr))',
                  gap: '1.5rem',
                  alignItems: 'stretch',
                  paddingTop: '0.5rem'
                }}
              >
                {embroideryTiers.map((pkg, idx) => (
                  <PackageCard
                    key={pkg.id || idx}
                    cat={pkg}
                    idx={idx}
                    onSelect={(selectedPkg) =>
                      handleLaunchOrder(
                        'embroidery',
                        idx === 0 ? 'basic' : idx === 1 ? 'standard' : 'premium',
                        selectedPkg
                      )
                    }
                    forceCategory="embroidery"
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            VIEW 2: EMBROIDERY TAB (Focused Embroidery View)
           ==================================================================== */}
        {activeTab === 'embroidery' && (
          <div>
            <div style={{ marginBottom: '3.5rem' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: '1.5rem', textAlign: 'center' }}>
                Embroidery Engineering Advantages
              </h3>
              <div className="grid-responsive-4">
                {[
                  { title: '100% Manual Digitizing', desc: 'No automated auto-tracing shortcuts. Every stitch angle and density point is manually mapped by master digitizers.' },
                  { title: 'Efficient Stitch Pathing', desc: 'Optimized sequencing, smart trim reductions, and proper push-pull compensation reduce production downtime.' },
                  { title: 'All Machine Formats', desc: 'Full compatibility with Tajima (.DST), Wilcom (.EMB), Brother (.PES), Melco (.EXP), Barudan, and Janome.' },
                  { title: '4–12 Hr Fast Delivery', desc: 'Fast turnaround with production simulation run-sheets, thread sequence charts, and free revisions.' }
                ].map((item) => (
                  <div key={item.title} className="card" style={{ background: 'var(--color-surface, var(--bg-card))', padding: '1.75rem 1.5rem', borderRadius: '16px', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'var(--color-primary-light)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1rem' }}>
                      <CheckCircle2 size={22} />
                    </div>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: '0.5rem' }}>{item.title}</h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', lineHeight: 1.55, margin: 0 }}>{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '3.5rem' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: '1.5rem', textAlign: 'center' }}>
                Supported Embroidery Placements &amp; Styles
              </h3>
              <div className="grid-responsive-4">
                {[
                  { name: 'Left Chest & Polo Logos', desc: 'Precision center-out stitching designed specifically for stable front polo and corporate uniform shirts.' },
                  { name: '3D Puff / Foam Caps', desc: 'High-density satin top stitches over EVA puff foam with capped endpoints for clean 3D raised hats.' },
                  { name: 'Full Jacket Backs', desc: 'Large scale designs up to 100,000+ stitches engineered with lightweight underlays to prevent fabric puckering.' },
                  { name: 'Applique & Micro-Text', desc: 'Crisp small lettering down to 4mm and fabric patch tack-down lines with satin border finishes.' }
                ].map((type) => (
                  <div key={type.name} className="card" style={{ background: 'var(--color-surface, var(--bg-card))', padding: '1.5rem', borderRadius: '16px', border: '1.5px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                    <div style={{ color: 'var(--color-primary)', fontWeight: 800, fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.35rem' }}>Embroidery Type</div>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: '0.5rem' }}>{type.name}</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.5, margin: 0 }}>{type.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div id="embroidery-packages-grid" style={{ marginBottom: '3.5rem', scrollMarginTop: '110px' }}>
              <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
                <h3 style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--color-text-primary)', marginBottom: '0.4rem' }}>
                  Choose Your Embroidery Package to Start ({embroideryTiers.length} Tiers)
                </h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.925rem', margin: 0 }}>
                  Select any package tier below to launch your order instantly with pre-configured settings.
                </p>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                  gap: '1.5rem',
                  alignItems: 'stretch'
                }}
              >
                {embroideryTiers.map((pkg, idx) => (
                  <PackageCard
                    key={pkg.id || idx}
                    cat={pkg}
                    idx={idx}
                    onSelect={(selectedPkg) => handleLaunchOrder('embroidery', idx === 0 ? 'basic' : idx === 1 ? 'standard' : 'premium', selectedPkg)}
                    forceCategory="embroidery"
                  />
                ))}
              </div>
            </div>

            <div style={{ background: 'var(--color-subtle, var(--bg-subtle))', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '1.5rem 2rem', marginBottom: '3.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--color-primary-light)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Clock size={24} />
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-text-primary)' }}>Turnaround &amp; Delivery Information</h4>
                  <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Standard Delivery: 4–12 hrs | Express Rush: 2–4 hrs | Delivered straight to your client dashboard &amp; email.</p>
                </div>
              </div>
              <Link href="/order?service=embroidery&source=get_started" className="btn-vip-primary" style={{ padding: '0.68rem 1.25rem', fontSize: '0.9rem', textDecoration: 'none' }}>
                Get Started Now <ArrowRight size={14} />
              </Link>
            </div>

            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: '1.5rem', textAlign: 'center' }}>
                Frequently Asked Questions — Embroidery
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {serviceFaqs.embroidery.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.q} className="card" style={{ background: 'var(--color-surface, var(--bg-card))', borderRadius: '14px', border: isOpen ? '1.5px solid var(--color-primary)' : '1px solid var(--color-border)', overflow: 'hidden' }}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        style={{ width: '100%', padding: '1.25rem 1.5rem', background: 'none', border: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', textAlign: 'left', fontWeight: 700, fontSize: '1rem', color: isOpen ? 'var(--color-primary)' : 'var(--color-text-primary)' }}
                      >
                        <span>{faq.q}</span>
                        <ChevronDown size={18} style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0, color: 'var(--color-primary)' }} />
                      </button>
                      {isOpen && (
                        <div style={{ padding: '0 1.5rem 1.25rem', fontSize: '0.925rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            VIEW 3: PATCHES TAB (Focused Custom Patches View)
           ==================================================================== */}
        {activeTab === 'patches' && (
          <div>
            <div style={{ marginBottom: '3.5rem' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: '1.5rem', textAlign: 'center' }}>
                Patch Types &amp; Manufacturing Materials
              </h3>
              <div className="grid-responsive-4">
                {[
                  { name: 'Custom Embroidered Patches', desc: 'Classic textured 3D embroidery threads stitched over durable twill fabric. Ideal for hats, jackets, and uniforms.' },
                  { name: 'High-Definition Woven Patches', desc: 'Ultra-thin woven threads creating flat, crisp surfaces capable of rendering micro-details and tiny text.' },
                  { name: '3D Molded PVC Rubber Patches', desc: '100% waterproof, flexible, and rugged molded PVC rubber with raised 3D dimensional layers.' },
                  { name: 'Laser Leather & Sublimated Patches', desc: 'Genuine leather, faux leather engraved emblems, and full-color photo-realistic printed patches.' }
                ].map((type) => (
                  <div key={type.name} className="card" style={{ background: 'var(--color-surface, var(--bg-card))', padding: '1.5rem', borderRadius: '16px', border: '1.5px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                    <div style={{ color: 'var(--color-primary)', fontWeight: 800, fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.35rem' }}>Patch Style</div>
                    <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: '0.5rem' }}>{type.name}</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.5, margin: 0 }}>{type.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ marginBottom: '3.5rem' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: '1.5rem', textAlign: 'center' }}>
                Backing &amp; Border Finishes
              </h3>
              <div className="grid-responsive-4">
                {[
                  { title: 'Velcro (Hook & Loop)', desc: 'Military-grade hook backing pre-attached for easy swapping on tactical vests, hats, and jackets.' },
                  { title: 'Heat-Seal Iron-On', desc: 'Industrial heat-activated adhesive backing for fast application with a standard home iron or heat press.' },
                  { title: 'Peel & Stick Adhesive', desc: 'Convenient sticky backing for temporary application on clothing, packaging, event passes, or flat surfaces.' },
                  { title: 'Merrowed / Laser Cut Border', desc: 'Traditional heavy wrap-around merrowed border or ultra-clean laser heat-sealed custom shape edges.' }
                ].map((opt) => (
                  <div key={opt.title} className="card" style={{ background: 'var(--color-surface, var(--bg-card))', padding: '1.5rem', borderRadius: '16px', border: '1px solid var(--color-border)', boxShadow: 'var(--shadow-sm)' }}>
                    <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'var(--color-primary-light)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.75rem' }}>
                      <CheckCircle2 size={20} />
                    </div>
                    <h4 style={{ fontSize: '1.025rem', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: '0.35rem' }}>{opt.title}</h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', lineHeight: 1.5, margin: 0 }}>{opt.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div id="patches-packages-grid" style={{ marginBottom: '3.5rem', scrollMarginTop: '110px' }}>
              <div style={{ textAlign: 'center', marginBottom: '1.75rem' }}>
                <h3 style={{ fontSize: '1.6rem', fontWeight: 900, color: 'var(--color-text-primary)', marginBottom: '0.4rem' }}>
                  Choose Your Custom Patches Package to Start ({patchTiers.length} Tiers)
                </h3>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.925rem', margin: 0 }}>
                  Select any quantity tier below to launch your patch order instantly with pre-configured volume pricing.
                </p>
              </div>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))',
                  gap: '1.5rem',
                  alignItems: 'stretch'
                }}
              >
                {patchTiers.map((pkg, idx) => (
                  <PackageCard
                    key={pkg.id || idx}
                    cat={pkg}
                    idx={idx}
                    onSelect={(selectedPkg) => handleLaunchOrder('patch', idx === 0 ? 'basic' : idx === 1 ? 'standard' : 'premium', selectedPkg)}
                    forceCategory="patch"
                  />
                ))}
              </div>
            </div>

            <div style={{ background: 'var(--color-subtle, var(--bg-subtle))', border: '1px solid var(--color-border)', borderRadius: '16px', padding: '1.5rem 2rem', marginBottom: '3.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'var(--color-primary-light)', color: 'var(--color-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <PackageCheck size={24} />
                </div>
                <div>
                  <h4 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-text-primary)' }}>Free Digital Proof &amp; Doorstep Shipping</h4>
                  <p style={{ margin: '0.2rem 0 0 0', fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>Free digital mockups in 12 hours | Physical production in 3–5 days | Express tracked worldwide delivery.</p>
                </div>
              </div>
              <Link href="/order?service=patch&source=get_started" className="btn-vip-primary" style={{ padding: '0.68rem 1.25rem', fontSize: '0.9rem', textDecoration: 'none' }}>
                Get Instant Proof <ArrowRight size={14} />
              </Link>
            </div>

            <div style={{ maxWidth: '800px', margin: '0 auto' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-text-primary)', marginBottom: '1.5rem', textAlign: 'center' }}>
                Frequently Asked Questions — Custom Patches
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {serviceFaqs.patches.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.q} className="card" style={{ background: 'var(--color-surface, var(--bg-card))', borderRadius: '14px', border: isOpen ? '1.5px solid var(--color-primary)' : '1px solid var(--color-border)', overflow: 'hidden' }}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        style={{ width: '100%', padding: '1.25rem 1.5rem', background: 'none', border: 'none', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', textAlign: 'left', fontWeight: 700, fontSize: '1rem', color: isOpen ? 'var(--color-primary)' : 'var(--color-text-primary)' }}
                      >
                        <span>{faq.q}</span>
                        <ChevronDown size={18} style={{ transform: isOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s', flexShrink: 0, color: 'var(--color-primary)' }} />
                      </button>
                      {isOpen && (
                        <div style={{ padding: '0 1.5rem 1.25rem', fontSize: '0.925rem', color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ServicesSection;
