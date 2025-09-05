import Script from "next/script";
import type { Metadata } from 'next';
import Layout from '@/components/layouts/Layout';
import GroupInsuranceDetail from '@/components/Insurance/GroupInsurance';
import ScrollToTop from '@/components/ScrollToTop';

export const metadata: Metadata = {
  title: { absolute: 'Group Insurance Plans in India | Employee & Corporate Coverage – Solis Insurify' },
  description:
    'Check and compare group insurance plans for employees and businesses on Solis Insurify. Find the best health, term life, personal accident, and top-up health insurance plans with coverage details and premiums.',
  robots: { index: true, follow: true },
  // full URL so you don’t depend on metadataBase
  alternates: { canonical: 'https://www.solisinsurify.com/group-insurance' },
  openGraph: {
    type: 'website',
    url: 'https://www.solisinsurify.com/group-insurance',
    title: 'Group Insurance – Solis Insurify',
    description:
      'Check and compare group insurance plans for employees and businesses on Solis Insurify. Find the best health, term life, personal accident, and top-up health insurance plans with coverage details and premiums.',
  },
};

export default function Page() {
  const ldJson = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Travel Insurance – Solis Insurify',
    url: 'https://www.solisinsurify.com/group-insurance',
    description:
      'Check and compare group insurance plans for employees and businesses on Solis Insurify. Find the best health, term life, personal accident, and top-up health insurance plans with coverage details and premiums.',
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
       <GroupInsuranceDetail />
    </Layout>
    </>
  );
}
