'use client';

import React, { useEffect } from 'react';
import { useAppState } from '../../context/StateContext';
import { HeroSection } from './HeroSection';
import { ServicesSection } from './ServicesSection';
import { TrustStatsBar } from './TrustStatsBar';
import { WhyChooseUs } from './WhyChooseUs';
import { TestimonialsFAQ } from './TestimonialsFAQ';
import { SeoGuideSection } from '../seo/SeoGuideSection';
import { HOME_SEO_CONTENT } from '../../lib/seo/seoGuides';
import { FinalCTA } from './FinalCTA';
import { BDigitizingMobileApp } from '../mobile/BDigitizingMobileApp';
import MobileWelcomeOffer from '../mobile/MobileWelcomeOffer';

import { normalizeCategory } from '../../utils/categoryUtils';

export default function HomePageClient({ initialAppMode = false, initialAppTab = 'home', initialServiceTab = null }) {
  const {
    currentView, setCurrentView, activeHomeServiceTab, setActiveHomeServiceTab, mobileMode,
    isAuthInitialized, isAuthenticated, authUser, siteSettings, theme
  } = useAppState();
  const activeTab = normalizeCategory(activeHomeServiceTab || 'all');
  // Render mobile app if explicitly launched via ?app=true, PWA standalone, or mobileMode === 'app'. Standard mobile web visitors see website first.
  const shouldRenderApp = Boolean(initialAppMode || mobileMode === 'app');

  const isAdminAccount = Boolean(isAuthInitialized && isAuthenticated && authUser?.role === 'admin');

  // Deep-link to the embroidery hero tab for paid-search visitors; all other
  // homepage visitors retain their usual All Services selection.
  useEffect(() => {
    if (initialServiceTab === 'embroidery') setActiveHomeServiceTab('embroidery');
  }, [initialServiceTab, setActiveHomeServiceTab]);

  useEffect(() => {
    if (isAdminAccount) {
      if (currentView !== 'admin') setCurrentView('admin');
      if (typeof window !== 'undefined') {
        const destination = shouldRenderApp ? '/secure-admin-login?mobile=1' : '/admin-portal';
        if (window.location.pathname !== destination.split('?')[0]) {
          window.location.replace(destination);
        }
      }
      return;
    }

    if (currentView !== 'public') {
      setCurrentView('public');
    }
  }, [isAdminAccount, currentView, setCurrentView, shouldRenderApp]);

  if (shouldRenderApp && isAdminAccount) {
    return (
      <div className="mobile-app-wrapper" style={{ width: '100%', minHeight: '100svh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--color-background, #ffffff)' }}>
        <div style={{ color: 'var(--text-muted)', fontWeight: 700 }}>Opening secure Admin Portal...</div>
      </div>
    );
  }

  if (shouldRenderApp) {
    return (
      <div className="mobile-app-wrapper" style={{ width: '100%', minHeight: '100svh', background: 'var(--color-background, #ffffff)' }}>
        <BDigitizingMobileApp initialTab={initialAppTab} />
      </div>
    );
  }

  return (
    <div className="website-page-wrapper">
      {(
        <div className="bdigi-vip-website-slot" style={{
          padding: '0 0.75rem',
          boxSizing: 'border-box',
          maxWidth: '1040px',
          margin: '0 auto'
        }}>
          <MobileWelcomeOffer
            siteSettings={siteSettings}
            isDark={theme === 'dark'}
            isAuthenticated={Boolean(isAuthenticated)}
            href="/order?source=vip_offer"
          />
        </div>
      )}
      <HeroSection />
      <ServicesSection />
      {activeTab === 'all' && (
        <>
          <TrustStatsBar />
          <WhyChooseUs />
          <TestimonialsFAQ />
          <SeoGuideSection {...HOME_SEO_CONTENT} sectionId="home-seo-guide" />
          <FinalCTA />
        </>
      )}
    </div>
  );
}
