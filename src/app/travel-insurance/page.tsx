
import type { Metadata } from 'next';
import Script from 'next/script';
import Layout from '@/components/layouts/Layout';
import TravelInsuranceDetail from '@/components/Insurance/TravelInsurance';
import ScrollToTop from '@/components/ScrollToTop';

export const metadata: Metadata = {
  title: { absolute: 'Travel Insurance Plans in India | Compare & Buy Policies' },
  description:
    'Buy travel insurance online in minutes with Solis Insurify. Find the best travel insurance policy with wide cover for your trips in India and abroad. Affordable and secure.',
  robots: { index: true, follow: true },
  // full URL so you don’t depend on metadataBase
  alternates: { canonical: 'https://www.solisinsurify.com/travel-insurance' },
  openGraph: {
    type: 'website',
    url: 'https://www.solisinsurify.com/travel-insurance',
    title: 'Travel Insurance – Solis Insurify',
    description:
      'Buy travel insurance online in minutes with Solis Insurify. Find the best travel insurance policy with wide cover for your trips in India and abroad. Affordable and secure.',
  },
};

export default function Page() {
  const ldJson = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Travel Insurance – Solis Insurify',
    url: 'https://www.solisinsurify.com/travel-insurance',
    description:
      'Buy travel insurance online in minutes with Solis Insurify. Find the best travel insurance policy with wide cover for your trips in India and abroad. Affordable and secure.',
    mainEntity: {
      '@type': 'Organization',
      name: 'Solis Insurify',
      url: 'https://www.solisinsurify.com/', // fixed (no stray href=)
      logo:
        'https://www.solisinsurify.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finsurify.b27eb7f1.png&w=1200&q=75',
      sameAs: [
        'https://www.facebook.com/solisinsurify',
        'https://www.instagram.com/solisinsurify',
        'https://www.linkedin.com/company/solis-insurify',
     "https://www.youtube.com/@SolisInsurify"
      ],
    },
  };

  return (
    <>
    {/* ✅ Inject JSON-LD schema into <head> */}
      <Script
        id="about-schema"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }}
      />
    <Layout>
       <TravelInsuranceDetail />
    </Layout>
    </>
  );
}
