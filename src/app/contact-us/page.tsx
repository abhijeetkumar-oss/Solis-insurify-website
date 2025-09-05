
import type { Metadata } from 'next';
import Script from "next/script";
import Layout from '@/components/layouts/Layout';
import ContactSection from "@/components/Contact";
import ScrollToTop from '@/components/ScrollToTop';

export const metadata: Metadata = {
  // Server-rendered <head> (shows in View Source on direct load)
  title: { absolute: 'Contact Solis Insurify | Insurance Advisory & Support in India' },
  description:
    'Reach out to Solis Insurify for personalized insurance advice and support. Visit us at Plot No. 127, Sector 44, Gurugram, Haryana, or contact us at +91 9899476000 or solis@solisinsurify.in. We\'re here to assist you Monday to Saturday, 10:00 AM – 6:30 PM.',
  robots: { index: true, follow: true },
  // Use a full canonical so you don’t depend on metadataBase elsewhere
  alternates: { canonical: 'https://www.solisinsurify.com/contact-us' },
  openGraph: {
    type: 'website',
    url: 'https://www.solisinsurify.com/contact-us',
    title: 'Contact Solis Insurify | Insurance Advisory & Support in India',
    description:
      'Reach out to Solis Insurify for personalized insurance advice and support. Visit us at Plot No. 127, Sector 44, Gurugram, Haryana, or contact us at +91 9899476000 or solis@solisinsurify.in. We\'re here to assist you Monday to Saturday, 10:00 AM – 6:30 PM.',
  },
};

export default function Page() {
  const ldJson = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Contact Solis Insurify | Insurance Advisory & Support in India',
    url: 'https://www.solisinsurify.com/contact-us',
    description:
      'Reach out to Solis Insurify for personalized insurance advice and support. Visit us at Plot No. 127, Sector 44, Gurugram, Haryana, or contact us at +91 9899476000 or solis@solisinsurify.in. We\'re here to assist you Monday to Saturday, 10:00 AM – 6:30 PM.',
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
   <ContactSection />
    </div>
    </Layout>
    </>
  );
}

