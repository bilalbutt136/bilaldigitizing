import HomePageClient from '../src/components/public/HomePageClient';
import { JsonLd } from '../src/components/seo/JsonLd';
import { fetchPublicCatalogServer } from '../src/lib/catalog/serverCatalog';
import { buildFaqJsonLd, buildServiceJsonLd } from '../src/lib/seo/structuredData';
import { HOME_SEO_CONTENT } from '../src/lib/seo/seoGuides';

export const revalidate = 300;

export const metadata = {
  title: {
    absolute: 'Embroidery Digitizing, Vector Art & Custom Patches | BDigitizing'
  },
  description: 'Commercial embroidery digitizing starting at $10 with 4–12h delivery. Production-ready DST, PES & EMB files, vector art conversion, and custom patches.',
  alternates: {
    canonical: '/'
  },
  openGraph: {
    title: 'Embroidery Digitizing, Vector Art & Custom Patches | BDigitizing',
    description: 'Commercial embroidery digitizing starting at $10 with 4–12h delivery. Production-ready DST, PES & EMB files, vector art conversion, and custom patches.',
    url: '/'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Embroidery Digitizing, Vector Art & Custom Patches | BDigitizing',
    description: 'Commercial embroidery digitizing starting at $10 with 4–12h delivery. Production-ready DST, PES & EMB files, vector art conversion, and custom patches.'
  }
};

export default async function HomePage(props) {
  const searchParams = props?.searchParams ? await props.searchParams : {};
  const isApp = searchParams?.app === 'true' || searchParams?.mode === 'app';
  const tab = searchParams?.tab || 'home';
  const initialServiceTab = searchParams?.service === 'embroidery' ? 'embroidery' : null;

  const catalog = await fetchPublicCatalogServer();
  const tiers = catalog?.dynamicPricingTiers || [];

  const serviceSchema = buildServiceJsonLd({
    name: 'Commercial Embroidery Digitizing, Vector Art & Custom Patches',
    description: metadata.description,
    path: '/',
    serviceType: 'Embroidery Digitizing Service',
    tiers,
    fallbackOffers: [
      { title: 'Left Chest & Cap Embroidery Digitizing', price: 10 },
      { title: 'Manual Vector Art Conversion', price: 15 },
      { title: 'Custom Embroidered Patches (Per Piece)', price: 3.5 }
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
