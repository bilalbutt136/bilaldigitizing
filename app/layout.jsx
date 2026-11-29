/* oxlint-disable react/only-export-components -- Next.js App Router layouts export metadata helpers alongside the component */
import '../src/index.css';
import './globals.css';
import { Inter, Plus_Jakarta_Sans } from 'next/font/google';
import { Suspense as _Suspense } from 'react';
import { StateProvider } from '../src/context/StateContext';
import { ErrorBoundary } from '../src/components/ErrorBoundary';
import { ClientLayoutShell } from '../src/components/layout/ClientLayoutShell';
import { fetchPublicCatalogServer } from '../src/lib/catalog/serverCatalog';
import { getSiteBranding, brandingToSiteSettings } from '../src/lib/branding/serverBranding';
import { buildOrganizationAndWebsiteGraph } from '../src/lib/seo/structuredData';
import { THEME_PRESETS, isValidBrandPreset } from '../src/utils/themePresets';

const interFont = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'optional',
  adjustFontFallback: true,
});

const headingFont = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'optional',
  adjustFontFallback: true,
});

const getMetadataBase = () => {
  const envUrl = (process.env.NEXT_PUBLIC_SITE_URL || '').trim();
  if (envUrl) {
    try {
      const valid = envUrl.startsWith('http://') || envUrl.startsWith('https://') ? envUrl : `https://${envUrl}`;
      return new URL(valid);
    } catch {}
  }
  return new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://bdigitizing.com');
};

export async function generateMetadata() {
  const branding = await getSiteBranding();
  const faviconUrl = branding.favicon_url || '/favicon.png';
  const appIconUrl = branding.app_icon_url || '/icon-512x512.png';
  const ogImageUrl = branding.og_image_url || appIconUrl;

  return {
    metadataBase: getMetadataBase(),
    manifest: '/manifest.webmanifest',
    icons: {
      icon: [{ url: faviconUrl }],
      shortcut: faviconUrl,
      apple: [{ url: appIconUrl }]
    },
    appleWebApp: {
      capable: true,
      statusBarStyle: 'black-translucent',
      title: 'BDigitizing'
    },
    title: {
      default: 'Embroidery Digitizing & Custom Patches | BDigitizing',
      template: '%s | BDigitizing Studio'
    },
    description: 'Commercial embroidery digitizing for machine-ready DST, PES and EMB files in 4–12 hours, plus custom embroidered, woven, and 3D PVC patches.',
    keywords: [
      'Embroidery Digitizing',
      'Machine Embroidery Files',
      'DST Format',
      'PES Format',
      'Wilcom EMB Source',
      'Custom Patches',
      'Embroidered Patches',
      '3D PVC Patches',
      '3D Puff Embroidery',
      'Cap Embroidery'
    ],
    authors: [{ name: 'BDigitizing Studio', url: '/' }],
    creator: 'BDigitizing Studio',
    publisher: 'BDigitizing Studio',
    formatDetection: {
      email: false,
      address: false,
      telephone: false
    },
    openGraph: {
      title: 'Embroidery Digitizing & Custom Patches | BDigitizing',
      description: 'Commercial embroidery digitizing for machine-ready DST, PES and EMB files in 4–12 hours, plus custom embroidered, woven, and 3D PVC patches.',
      url: '/',
      siteName: 'BDigitizing Studio',
      locale: 'en_US',
      type: 'website',
      images: [{ url: ogImageUrl, alt: 'BDigitizing Studio' }]
    },
    twitter: {
      card: 'summary_large_image',
      title: 'BDigitizing | Commercial Embroidery Digitizing & Custom Patches Studio',
      description: 'Commercial embroidery digitizing for machine-ready DST, PES and EMB files in 4–12 hours, plus custom embroidered, woven, and 3D PVC patches.',
      images: [ogImageUrl]
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1
      }
    },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || 'BOvOmb7LJUUlzjbW8ms6yvV7UZa6tm7CYT1wHVfCOHc'
    }
  };
}

export async function generateViewport() {
  const branding = await getSiteBranding();

  return {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true,
    viewportFit: 'cover',
    interactiveWidget: 'resizes-content',
    themeColor: branding.theme_color || '#ffffff'
  };
}

export default async function RootLayout({ children }) {
  const [initialCatalog, branding] = await Promise.all([
    fetchPublicCatalogServer(),
    getSiteBranding()
  ]);

  const brandingSettings = brandingToSiteSettings(branding);
  const catalogWithBranding = {
    ...(initialCatalog || {}),
    siteSettings: {
      ...(initialCatalog?.siteSettings || {}),
      ...brandingSettings
    }
  };

  const structuredGraph = buildOrganizationAndWebsiteGraph({
    branding,
    siteSettings: catalogWithBranding?.siteSettings || {}
  });

  const ssrPresetId = isValidBrandPreset(catalogWithBranding?.siteSettings?.themePreset)
    ? catalogWithBranding.siteSettings.themePreset
    : 'graphite-gold';
  const ssrFinish = catalogWithBranding?.siteSettings?.themeFinish === 'solid' ? 'solid' : 'gradient';
  const ssrThemeObj = THEME_PRESETS.find((t) => t.id === ssrPresetId) || THEME_PRESETS[0];
  const buildSsrTokenCss = (tokens, isDarkMode) => {
    const start = tokens['--color-action-start'] || tokens['--color-primary'];
    const end = tokens['--color-action-end'] || tokens['--color-secondary'];
    const actionBg = ssrFinish === 'solid' ? start : `linear-gradient(116deg,${start} 0%,${end} 100%)`;
    const titleFill = ssrFinish === 'solid'
      ? tokens['--color-primary']
      : `linear-gradient(105deg,${tokens['--color-primary']} 8%,${tokens['--color-secondary']} 96%)`;
    const merged = {
      ...tokens,
      '--color-action-bg': actionBg,
      '--brand-title-fill': titleFill,
      '--orange-500': tokens['--color-primary'],
      '--orange-600': tokens['--color-primary-hover'],
      '--orange-400': tokens['--color-secondary'],
      '--orange-50': tokens['--color-primary-light'],
      '--bg-main': tokens['--color-background'],
      '--bg-card': tokens['--color-surface'],
      '--bg-surface': tokens['--color-surface-elevated'],
      '--bg-subtle': tokens['--color-subtle'],
      '--bg-input': tokens['--color-input'],
      '--border-color': tokens['--color-border'],
      '--text-main': tokens['--color-text-primary'],
      '--text-secondary': tokens['--color-text-secondary'],
      '--text-muted': tokens['--color-text-muted'],
      '--navy-950': isDarkMode ? '#ffffff' : tokens['--color-text-primary'],
      '--hero-tabs-icon': tokens['--color-primary'],
    };
    return Object.entries(merged).filter(([, val]) => Boolean(val)).map(([k, val]) => `${k}:${val};`).join('');
  };
  const ssrThemeCss = `:root{${buildSsrTokenCss(ssrThemeObj.tokens.light, false)}}html[data-theme="dark"]{${buildSsrTokenCss(ssrThemeObj.tokens.dark, true)}}`;

  const metaPixelId = String(
    catalogWithBranding?.siteSettings?.metaPixelId ||
    process.env.NEXT_PUBLIC_META_PIXEL_ID ||
    ''
  ).trim();

  const googleAdsTagId = String(
    catalogWithBranding?.siteSettings?.googleAdsTagId ||
    process.env.NEXT_PUBLIC_GOOGLE_ADS_TAG_ID ||
    ''
  ).trim();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style id="bdigi-ssr-theme" dangerouslySetInnerHTML={{ __html: ssrThemeCss }} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var savedTheme = localStorage.getItem('bdigi_theme') || 'light';
                  var root = document.documentElement;
                  root.setAttribute('data-theme', savedTheme === 'dark' ? 'dark' : 'light');
                  root.setAttribute('data-theme-preset', ${JSON.stringify(ssrPresetId)});
                  root.setAttribute('data-brand-finish', ${JSON.stringify(ssrFinish)});
                  root.style.colorScheme = savedTheme === 'dark' ? 'dark' : 'light';
                  if (savedTheme === 'dark') {
                    root.classList.add('dark', 'dark-mode');
                  } else {
                    root.classList.remove('dark', 'dark-mode');
                  }
                } catch(e) {}
              })();
            `
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredGraph)
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var isStandalone = window.matchMedia('(display-mode: standalone)').matches ||
                                     window.navigator.standalone === true;
                  var params = new URLSearchParams(window.location.search);
                  var urlApp = params.get('app') === 'true' || params.get('mode') === 'app';
                  var urlWeb = params.get('web') === 'true' || params.get('mode') === 'web';

                  // Only standalone/installed app or explicit app URL opens app mode. Mobile browsers show the responsive website.
                  if (!urlWeb && (isStandalone || urlApp)) {
                    document.documentElement.classList.add('mobile-app-active');
                    document.documentElement.setAttribute('data-mobile-mode', 'app');
                  } else {
                    document.documentElement.classList.remove('mobile-app-active');
                    document.documentElement.removeAttribute('data-mobile-mode');
                  }
                } catch(e) {}
              })();
            `
          }}
        />
        {/* Meta Pixel Instant Head Script */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var pId = ${JSON.stringify(metaPixelId)} || (typeof localStorage !== 'undefined' ? localStorage.getItem('meta_pixel_id') : '');
                  if (pId && !window.fbq) {
                    !function(f,b,e,v,n,t,s)
                    {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                    n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                    n.queue=[];t=b.createElement(e);t.async=!0;t.id='facebook-jssdk-pixel';
                    t.src=v;s=b.getElementsByTagName(e)[0];
                    s.parentNode.insertBefore(t,s)}(window, document,'script',
                    'https://connect.facebook.net/en_US/fbevents.js');
                    fbq('init', pId);
                    window._fbq_active_pixel_id = pId;
                  }
                } catch(e) {}
              })();
            `
          }}
        />
        {metaPixelId && (
          <noscript>
            <img
              height="1"
              width="1"
              style={{ display: 'none' }}
              src={`https://www.facebook.com/tr?id=${metaPixelId}&ev=PageView&noscript=1`}
              alt=""
            />
          </noscript>
        )}
        {googleAdsTagId && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(googleAdsTagId)}`}
            ></script>
            <script
              dangerouslySetInnerHTML={{
                __html: `
                  window.dataLayer = window.dataLayer || [];
                  window.gtag = window.gtag || function(){ window.dataLayer.push(arguments); };
                  window.gtag('js', new Date());
                  window.gtag('config', ${JSON.stringify(googleAdsTagId)});
                `
              }}
            />
          </>
        )}
        <script src="https://accounts.google.com/gsi/client" async defer></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              if (typeof window !== 'undefined') {
                window.addEventListener('beforeinstallprompt', function(e) {
                  e.preventDefault();
                  window.deferredPWAInstallPrompt = e;
                });
                window.addEventListener('appinstalled', function() {
                  try {
                    localStorage.setItem('bdigi_pwa_installed', 'true');
                  } catch(e) {}
                });
              }
            `
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className={`${interFont.variable} ${headingFont.variable} font-sans antialiased text-slate-900 bg-slate-50 dark:bg-slate-950 dark:text-slate-100`}
      >
        <StateProvider initialCatalog={catalogWithBranding}>
          <ErrorBoundary>
            <ClientLayoutShell>
              {children}
            </ClientLayoutShell>
          </ErrorBoundary>
        </StateProvider>
      </body>
    </html>
  );
}
