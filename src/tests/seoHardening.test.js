import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

const read = (p) => fs.readFileSync(p, 'utf8');

test('all core public routes define canonical URLs and unique SEO metadata', () => {
  const routesWithCanonical = [
    ['app/page.jsx', "canonical: '/'"],
    ['app/services/embroidery-digitizing/page.jsx', "canonical: '/services/embroidery-digitizing'"],
    ['app/custom-patches/page.jsx', "canonical: '/custom-patches'"],
    ['app/pricing/layout.jsx', "canonical: '/pricing'"],
    ['app/portfolio/page.jsx', "canonical: '/portfolio'"],
    ['app/blogs/layout.jsx', "canonical: '/blogs'"],
    ['app/faqs/layout.jsx', "canonical: '/faqs'"],
    ['app/contact/layout.jsx', "canonical: '/contact'"],
    ['app/order/page.jsx', "canonical: '/order'"],
    ['app/privacy/page.jsx', "canonical: '/privacy'"],
    ['app/terms/page.jsx', "canonical: '/terms'"]
  ];

  for (const [file, canonicalToken] of routesWithCanonical) {
    const src = read(file);
    assert.equal(src.includes(canonicalToken), true, `${file} must declare ${canonicalToken}`);
  }
});

test('paid-search landing and auth pages stay noindex and out of sitemap.xml', () => {
  const studioLanding = read('app/embroidery-digitizing-studio/page.jsx');
  const loginLayout = read('app/login/layout.jsx');
  const signupLayout = read('app/signup/layout.jsx');
  const sitemap = read('app/sitemap.js');

  assert.match(studioLanding, /index:\s*false/);
  assert.match(loginLayout, /index:\s*false/);
  assert.match(signupLayout, /index:\s*false/);
  assert.equal(sitemap.includes('/embroidery-digitizing-studio'), false);
  assert.equal(sitemap.includes('/services/vector-tracing'), false);
  assert.equal(read('app/services/vector-tracing/page.jsx').includes("permanentRedirect('/services/embroidery-digitizing')"), true);
  assert.equal(sitemap.includes("'/login'") || sitemap.includes('/login`'), false);
  assert.equal(sitemap.includes("'/signup'") || sitemap.includes('/signup`'), false);
  assert.equal(sitemap.includes('/blogs/'), true);
});

test('structured data graph and money page schemas are configured without legacy domains', () => {
  const layout = read('app/layout.jsx');
  const structuredData = read('src/lib/seo/structuredData.js');
  const faqs = read('app/faqs/page.jsx');
  const hero = read('src/components/public/HeroSection.jsx');

  assert.match(layout, /buildOrganizationAndWebsiteGraph/);
  assert.match(structuredData, /ProfessionalService/);
  assert.match(structuredData, /WebSite/);
  assert.match(structuredData, /BreadcrumbList/);
  assert.match(structuredData, /FAQPage/);
  assert.match(structuredData, /BlogPosting/);
  assert.equal(faqs.includes('bdigitizing-pro.com'), false);
  assert.match(hero, /loading="eager"/);
  assert.match(hero, /fetchPriority="high"/);
});
