import HomePageClient from '../../src/components/public/HomePageClient';

// Dedicated paid-search landing URL for the Embroidery Digitizing homepage tab.
// Kept noindex so it never cannibalizes / or /services/embroidery-digitizing in Google Search.
export const metadata = {
  title: 'Embroidery Digitizing Services | DST, PES & EMB',
  description: 'Factory-grade embroidery digitizing with manual stitch pathing, commercial-ready DST, PES and EMB files, and professional sew-out samples.',
  alternates: {
    canonical: '/services/embroidery-digitizing'
  },
  robots: {
    index: false,
    follow: true
  },
  openGraph: {
    title: 'Embroidery Digitizing Services | DST, PES & EMB',
    description: 'Manual embroidery digitizing, optimized sew-outs, and machine-ready DST, PES and EMB files.',
    url: '/embroidery-digitizing-studio'
  }
};

export default function EmbroideryDigitizingLandingPage() {
  return <HomePageClient initialServiceTab="embroidery" />;
}
