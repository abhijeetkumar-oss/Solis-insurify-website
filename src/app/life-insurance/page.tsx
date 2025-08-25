// app/life-insurance/page.tsx
import Script from 'next/script';
import LifeInsuranceLanding from '@/components/Insurance/LifeInsurance';
import Layout from '@/components/layouts/Layout';
import ScrollToTop from '@/components/ScrollToTop';

// Server-rendered metadata (shows up in View Source)
export const metadata = {
  title: 'Best Life Insurance Policy and Life Insurance Plans in India',
  description:
    'Find the best life insurance policies and life insurance plans in India. Explore full life insurance options to choose the right coverage for you.',
  robots: 'index, follow',
  alternates: { canonical: 'https://www.solisinsurify.com/life-insurance' },
};

export default function LifePage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: metadata.title,
    url: metadata.alternates!.canonical,
    description: metadata.description,
    mainEntity: {
      '@type': 'Organization',
      name: 'Solis Insurify',
      url: 'https://www.solisinsurify.com/',
      logo:
        'https://insurify-web-latest.d20kg0w6sctiky.amplifyapp.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finsurify.b27eb7f1.png&w=1200&q=75',
      sameAs: [
        'https://www.facebook.com/solisinsurify',
        'https://www.instagram.com/solisinsurify',
        'https://www.linkedin.com/company/solis-insurify',
        "https://www.youtube.com/@SolisInsurify"
      ],
    },
  };

  return (
    <Layout>
      {/* JSON-LD per Next.js guidance */}
      <Script
        id="ld-json-life"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, '\\u003c'),
        }}
      />
      <LifeInsuranceLanding />
      <ScrollToTop />
    </Layout>
  );
}
