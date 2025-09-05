// app/privacy-policy/page.tsx
import type { Metadata } from 'next';
import Script from "next/script";
import Layout from '@/components/layouts/Layout';
import ScrollToTop from '@/components/ScrollToTop';
import CookiePolicyPage from '@/components/cookie-policy'; // replace with your actual Privacy component

export const metadata: Metadata = {
  // Server-rendered <head> tags (shows in View Source on direct load)
  title: { absolute: 'Cookie Policy | Solis Insurify IMF Pvt. Ltd.' },
  description:
    'Read the Cookie Policy of Solis Insurify IMF Pvt. Ltd. Know how we use cookies to improve site performance, personalize experience, and manage preferences.',
  robots: { index: true, follow: true },
  // Use a FULL canonical URL so you don't depend on metadataBase elsewhere
  alternates: { canonical: 'https://www.solisinsurify.com/cookie-policy' },
  openGraph: {
    type: 'website',
    url: 'https://www.solisinsurify.com/cookie-policy',
    title: 'Cookie Policy | Solis Insurify IMF Pvt. Ltd.',
    description:
      'At Solis Insurify, we respect your privacy. Learn how we collect, use, and protect your personal data when you use our insurance advisory services. Your trust is our priority.',
  },
};

export default function PrivacyPolicyPage() {
  // JSON-LD (recommended as a plain <script> in App Router)
  const ldJson = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Cookie Policy | Solis Insurify IMF Pvt. Ltd.',
    url: 'https://www.solisinsurify.com/cookie-policy',
    description:
      'At Solis Insurify, we respect your privacy. Learn how we collect, use, and protect your personal data when you use our insurance advisory services. Your trust is our priority.',
    mainEntity: {
      '@type': 'Organization',
      name: 'Solis Insurify',
      url: 'https://www.solisinsurify.com/',
      logo:
        'https://www.solisinsurify.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finsurify.b27eb7f1.png&w=1200&q=75',
      sameAs: [
        'https://www.facebook.com/solisinsurify',
        'https://www.instagram.com/solisinsurify',
        'https://www.linkedin.com/company/solis-insurify',
        'https://www.youtube.com/@SolisInsurify',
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
      <div className='mt-12'>
      <CookiePolicyPage />
    </div>
    </Layout>
    </>
  );
}
