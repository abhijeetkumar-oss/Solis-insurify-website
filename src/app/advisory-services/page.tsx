import Head from 'next/head';
import ContactSection from '@/components/Contact';
import Layout from '../../components/layouts/Layout';
import AdvisoryServices from '@/components/Pages/AdvisoryServices';
import ScrollToTop from '@/components/ScrollToTop';

const Advisory = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Advisory Services | Solis Insurify—Guidance You Can Trust",
    "url": "https://www.solisinsurify.com/advisory-services",
    "description": "Let Solis Insurify’s expert advisory team help you make confident insurance choices. We offer personalized guidance across various areas, including health, life, business, risk management, and more.",
    "mainEntity": {
      "@type": "Organization",
      "name": "Solis Insurify",
      "url": "https://www.solisinsurify.com/",
      "logo": "https://insurify-web-latest.d20kg0w6sctiky.amplifyapp.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finsurify.b27eb7f1.png&w=1200&q=75",
      "sameAs": [
        "https://www.facebook.com/solisinsurify",
        "https://www.instagram.com/solisinsurify",
        "https://www.linkedin.com/company/solis-insurify",
      "https://www.youtube.com/@SolisInsurify"
      ]
    }
  };

  return (
    <>
      <Head>
        <title>Advisory Services | Solis Insurify—Guidance You Can Trust</title>
        <meta
          name="description"
          content="Let Solis Insurify’s expert advisory team help you make confident insurance choices. We offer personalized guidance across various areas, including health, life, business, risk management, and more."
        />
        <meta name="robots" content="index, follow" />
        <link
          rel="canonical"
          href="https://www.solisinsurify.com/advisory-services"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c')
          }}
        />
      </Head>
      <Layout>
        <AdvisoryServices />
        <ScrollToTop />
      </Layout>
    </>
  );
};

export default Advisory;
