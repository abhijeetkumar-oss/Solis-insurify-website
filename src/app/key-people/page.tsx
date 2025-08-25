import Head from 'next/head';
import Leadership from '@/components/KeyPeople/Leadership';
import Layout from '@/components/layouts/Layout';
import ScrollToTop from '@/components/ScrollToTop';

const KeyPeople = () => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": "Key People Behind Solis Insurify | Leadership Team",
    "url": "https://www.solisinsurify.com/key-people",
    "description": "Meet the trusted leaders at Solis Insurify, from Chairman Mr. Sachin Manchanda to CEO Mr. Rahul Koul. Their expertise in insurance, business, and community service powers our commitment to you.",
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
        <title>Customer Grievance Redressal Policy | Solis Insurify</title>
        <meta
          name="description"
          content="Meet the trusted leaders at Solis Insurify, from Chairman Mr. Sachin Manchanda to CEO Mr. Rahul Koul. Their expertise in insurance, business, and community service powers our commitment to you."
        />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://www.solisinsurify.com/key-people" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, '\\u003c')
          }}
        />
      </Head>
      <Layout>
        <Leadership />
        <ScrollToTop />
      </Layout>
    </>
  );
};

export default KeyPeople;
