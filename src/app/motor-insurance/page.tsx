// app/motor-insurance/page.tsx
import type { Metadata } from 'next';
import Script from 'next/script';
import Layout from '@/components/layouts/Layout';
import MotorInsuranceDetail from '@/components/Insurance/MotorInsurance';
import ScrollToTop from '@/components/ScrollToTop';

export const metadata: Metadata = {
  title: { absolute: 'Motor Insurance | Car, Bike & Commercial Vehicle Plans – Solis Insurify' },
  description:
    'Check car, bike, and commercial vehicle insurance plans on Solis Insurify. Choose the best coverage, premiums, and benefits for your needs',
  robots: { index: true, follow: true },
  // full URL so you don’t depend on metadataBase
  alternates: { canonical: 'https://www.solisinsurify.com/motor-insurance' },
  openGraph: {
    type: 'website',
    url: 'https://www.solisinsurify.com/motor-insurance',
    title: 'Motor Insurance | Car, Bike & Commercial Vehicle Plans – Solis Insurify',
    description:
      'Check car, bike, and commercial vehicle insurance plans on Solis Insurify. Choose the best coverage, premiums, and benefits for your needs',
  },
};

export default function Page() {
  const ldJson = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Motor Insurance | Car, Bike & Commercial Vehicle Plans – Solis Insurify',
    url: 'https://www.solisinsurify.com/motor-insurance',
    description:
      'Check car, bike, and commercial vehicle insurance plans on Solis Insurify. Choose the best coverage, premiums, and benefits for your needs',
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
      <MotorInsuranceDetail />
    </Layout>
    </>
  );
}
