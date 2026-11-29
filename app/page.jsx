import HomePageClient from '../src/components/public/HomePageClient';
import { JsonLd } from '../src/components/seo/JsonLd';
import { fetchPublicCatalogServer } from '../src/lib/catalog/serverCatalog';
import { buildFaqJsonLd, buildServiceJsonLd } from '../src/lib/seo/structuredData';
import { HOME_SEO_CONTENT } from '../src/lib/seo/seoGuides';
import { matchCategory } from '../src/utils/categoryUtils';

export const revalidate = 300;

export const metadata = {
  title: {
    absolute: 'Commercial Embroidery Digitizing | BDigitizing'
  },
  description: 'Commercial manual embroidery digitizing starting at $10 with 4–12h delivery. Production-ready DST, PES & EMB stitch files with zero thread breaks.',
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title: 'Commercial Embroidery Digitizing | BDigitizing',
    description: 'Commercial manual embroidery digitizing starting at $10 with 4–12h delivery. Production-ready DST, PES & EMB stitch files with zero thread breaks.',
    url: '/'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Commercial Embroidery Digitizing | BDigitizing',
    description: 'Commercial manual embroidery digitizing starting at $10 with 4–12h delivery. Production-ready DST, PES & EMB stitch files with zero thread breaks.'
  }
};

export default async function HomePage(props) {
  const searchParams = props?.searchParams ? await props.searchParams : {};
  const isApp = searchParams?.app === 'true' || searchParams?.mode === 'app';
  const tab = searchParams?.tab || 'home';
  const initialServiceTab = searchParams?.service === 'embroidery' ? 'embroidery' : null;

  const catalog = await fetchPublicCatalogServer();
  const tiers = (catalog?.dynamicPricingTiers || []).filter(t => matchCategory(t.service_type, 'embroidery'));

  const serviceSchema = buildServiceJsonLd({
    name: 'Commercial Embroidery Digitizing Studio',
    description: metadata.description,
    path: '/',
    serviceType: 'Embroidery Digitizing Service',
    tiers,
    fallbackOffers: [
      { title: 'Left Chest & Cap Embroidery Digitizing', price: 10 },
      { title: 'Mid-Size & 3D Puff Embroidery Digitizing', price: 20 },
      { title: 'Full Jacket Back Embroidery Digitizing', price: 30 }
    ]
  });
  const faqSchema = buildFaqJsonLd(HOME_SEO_CONTENT.faqs);

  return (
    <>
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <HomePageClient
        initialAppMode={isApp}
        initialAppTab={tab}
        initialServiceTab={initialServiceTab}
      />
    </>
  );
}
