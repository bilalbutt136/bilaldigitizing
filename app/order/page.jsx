import React from 'react';
import { StreamlinedOrderFlow } from '../../src/components/customer/StreamlinedOrderFlow';
import {
  ShieldCheck,
  Zap,
  CheckCircle2,
  FileCheck
} from 'lucide-react';

export const metadata = {
  title: 'Upload Artwork & Order Embroidery Digitizing or Custom Patches',
  description: 'Upload your logo or artwork to order commercial embroidery digitizing or custom manufactured patches with transparent instant pricing and fast turnaround.',
  alternates: {
    canonical: '/order'
  },
  openGraph: {
    title: 'Upload Artwork & Order Embroidery Digitizing or Custom Patches',
    description: 'Upload your logo or artwork to order commercial embroidery digitizing or custom manufactured patches with transparent instant pricing and fast turnaround.',
    url: '/order'
  }
};

export default async function OrderPage({ searchParams }) {
  const params = await searchParams;
  const rawService = params?.service || params?.type || null;
  const service = rawService
    ? (String(rawService).toLowerCase().includes('patch') ? 'patch' : 'embroidery')
    : null;
  const rawTier = params?.tier || params?.tierKey || null;
  const tier = rawTier ? String(rawTier).toLowerCase().trim() : null;
  const rawPackage = params?.package || params?.packageId || params?.package_id || null;
  const packageId = rawPackage ? String(rawPackage).trim() : null;

  return (
    <div style={{
      minHeight: '100vh',
      background: 'var(--bg-main, #f8fafc)',
      padding: 'clamp(1rem, 2vw, 2rem) clamp(0.75rem, 2vw, 1.5rem) 4rem',
      color: 'var(--color-text-primary, #0f172a)'
    }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto' }}>

        {/* COMPACT CLEAN HEADER */}
        <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
          <h1 style={{
            fontSize: 'clamp(1.4rem, 2.5vw, 1.9rem)',
            fontFamily: 'var(--font-heading)',
            fontWeight: 900,
            lineHeight: 1.2,
            margin: '0 0 0.35rem',
            color: 'var(--color-text-primary, #0f172a)'
          }}>
            Embroidery Digitizing & <span style={{ color: 'var(--color-primary)' }}>Custom Patches</span>
          </h1>

          <p style={{
            fontSize: '0.88rem',
            color: 'var(--color-text-muted, #64748b)',
            maxWidth: '560px',
            margin: '0 auto 0.75rem',
            lineHeight: 1.45
          }}>
            Choose a service and package tier, upload artwork, and review your transparent quote before checkout.
          </p>

          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '0.85rem',
            fontSize: '0.74rem',
            fontWeight: 700,
            color: 'var(--color-text-secondary, #475569)'
          }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <Zap size={13} style={{ color: 'var(--color-primary)' }} /> Package-Based Turnaround
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <CheckCircle2 size={13} style={{ color: 'var(--color-primary)' }} /> 100% Manual Pathing
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <ShieldCheck size={13} style={{ color: 'var(--color-primary)' }} /> Free Revisions
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <FileCheck size={13} style={{ color: 'var(--color-primary)' }} /> Tajima .DST, Wilcom .EMB, Brother .PES
            </span>
          </div>
        </div>

        {/* EMBEDDED STREAMLINED ORDER FLOW */}
        <StreamlinedOrderFlow initialService={service} initialTier={tier} initialPackage={packageId} />

      </div>
    </div>
  );
}
