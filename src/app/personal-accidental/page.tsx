

import type { Metadata } from 'next';
import Script from 'next/script';
import Layout from '@/components/layouts/Layout';
import PersonalAccidentalInsurance from '@/components/Insurance/PersonalAccidentalInsurance';
import ScrollToTop from '@/components/ScrollToTop';

export const metadata: Metadata = {
  title: { absolute: 'Personal Accidental Insurance – Solis Insurify' },
  description:
    'Personal Accident Insurance plans on Solis Insurify for financial protection against accidents and injuries, ensuring comprehensive coverage and support when it matters most.',
  robots: { index: true, follow: true },
  // full URL so you don’t depend on metadataBase
  alternates: { canonical: 'https://www.solisinsurify.com/personal-accidental' },
  openGraph: {
    type: 'website',
    url: 'https://www.solisinsurify.com/personal-accidental',
    title: 'Personal Accidental Insurance – Solis Insurify',
    description:
      'Personal Accident Insurance plans on Solis Insurify for financial protection against accidents and injuries, ensuring comprehensive coverage and support when it matters most.',
  },
};

export default function Page() {
  const ldJson = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Personal Accidental Insurance – Solis Insurify',
    url: 'https://www.solisinsurify.com/personal-accidental',
    description:
      'Personal Accident Insurance plans on Solis Insurify for financial protection against accidents and injuries, ensuring comprehensive coverage and support when it matters most.',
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
      <PersonalAccidentalInsurance />
    </Layout>
    </>
  );
}
