// app/health-insurance/page.tsx
import type { Metadata } from 'next';
import Script from "next/script";
import Layout from '@/components/layouts/Layout';
import HealthInsuranceLanding from '@/components/Insurance/HealthInsurance';
import ScrollToTop from '@/components/ScrollToTop';

export const metadata: Metadata = {
  title: {
    absolute:
      'Health Insurance Plans in India | Family, Senior Citizen & Individual Coverage – Solis Insurify',
  },
  description:
    'Get the best health insurance plans in India with Solis Insurify. Choose from family health insurance, senior citizen health insurance, and individual coverage. Enjoy cashless hospitalization, top-up plans, and personalized guidance to secure your health and financial future.',
  robots: { index: true, follow: true },
  // Use a FULL canonical so you don’t depend on metadataBase elsewhere
  alternates: { canonical: 'https://www.solisinsurify.com/health-insurance' },
  openGraph: {
    type: 'website',
    url: 'https://www.solisinsurify.com/health-insurance',
    title:
      'Health Insurance Plans in India | Family, Senior Citizen & Individual Coverage – Solis Insurify',
    description:
      'Get the best health insurance plans in India with Solis Insurify. Choose from family health insurance, senior citizen health insurance, and individual coverage. Enjoy cashless hospitalization, top-up plans, and personalized guidance to secure your health and financial future.',
  },
};

export default function Page() {
  const ldJson = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name:
      'Health Insurance Plans in India | Family, Senior Citizen & Individual Coverage – Solis Insurify',
    url: 'https://www.solisinsurify.com/health-insurance',
    description:
      'Get the best health insurance plans in India with Solis Insurify. Choose from family health insurance, senior citizen health insurance, and individual coverage. Enjoy cashless hospitalization, top-up plans, and personalized guidance to secure your health and financial future.',
    mainEntity: {
      '@type': 'Organization',
      name: 'Solis Insurify',
      // NOTE: fixed your JSON-LD typo: removed the stray `href=` in url
      url: 'https://www.solisinsurify.com/',
      logo:
        'https://www.solisinsurify.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finsurify.b27eb7f1.png&w=1200&q=75',
      sameAs: [
        'https://www.facebook.com/solisinsurify',
        'https://www.instagram.com/solisinsurify',
        'https://www.linkedin.com/company/solis-insurify',
        'https://x.com/SolisInsurify',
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
      <HealthInsuranceLanding />
    </Layout>
    </>
  );
}
