// app/privacy-policy/page.tsx
import type { Metadata } from 'next';
import Script from 'next/script';
import Layout from '@/components/layouts/Layout';
import PrivacyPolicyPage from '@/components/privacy-policy';
import ScrollToTop from '@/components/ScrollToTop';

export const metadata: Metadata = {
  // Server-rendered <head> (shows in View Source on direct load)
  title: { absolute: 'Privacy Policy | Solis Insurify – Protecting Your Personal Information' },
  description:
    'At Solis Insurify, we respect your privacy. Learn how we collect, use, and protect your personal data when you use our insurance advisory services. Your trust is our priority.',
  robots: { index: true, follow: true },
  // Use a full canonical so you don’t depend on metadataBase elsewhere
  alternates: { canonical: 'https://www.solisinsurify.com/privacy-policy' },
  openGraph: {
    type: 'website',
    url: 'https://www.solisinsurify.com/privacy-policy',
    title: 'Privacy Policy | Solis Insurify – Protecting Your Personal Information',
    description:
      'At Solis Insurify, we respect your privacy. Learn how we collect, use, and protect your personal data when you use our insurance advisory services. Your trust is our priority.',
  },
};

export default function Page() {
  const ldJson = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Privacy Policy | Solis Insurify – Protecting Your Personal Information',
    url: 'https://www.solisinsurify.com/privacy-policy',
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
      <div className='mt-12'>
      <PrivacyPolicyPage />
    </div>
    </Layout>
    </>
  );
}
