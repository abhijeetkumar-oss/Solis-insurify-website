
import type { Metadata } from "next";
import Script from "next/script";
import Layout from "@/components/layouts/Layout";
import Leadership from '@/components/KeyPeople/Leadership';
import ScrollToTop from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: " Key People Behind Solis Insurify | Leadership Team",
  description:
    "Key People Behind Solis Insurify | Leadership Team.",
  alternates: { canonical: "https://www.solisinsurify.com/key-people" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "https://www.solisinsurify.com/key-people",
    title: "Key People Behind Solis Insurify | Leadership Team",
    description:
      "Meet the trusted leaders at Solis Insurify, from Chairman Mr. Sachin Manchanda to CEO Mr. Rahul Koul. Their expertise in insurance, business, and community service powers our commitment to you.",
    images: [
      {
        url: "https://insurify-web-latest.d20kg0w6sctiky.amplifyapp.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finsurify.b27eb7f1.png&w=1200&q=75",
        width: 1200,
        height: 630,
        alt: "Solis Insurify",
      },
    ],
  },
};

export default function ContactPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Key People Behind Solis Insurify | Leadership Team",
    url: "https://www.solisinsurify.com/key-people",
    description:
      "Meet the trusted leaders at Solis Insurify, from Chairman Mr. Sachin Manchanda to CEO Mr. Rahul Koul. Their expertise in insurance, business, and community service powers our commitment to you.",
    mainEntity: {
      "@type": "Organization",
      name: "Solis Insurify",
      url: "https://www.solisinsurify.com/key-people",
      logo:
        "https://insurify-web-latest.d20kg0w6sctiky.amplifyapp.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finsurify.b27eb7f1.png&w=1200&q=75",
      sameAs: [
        "https://www.facebook.com/solisinsurify",
        "https://www.instagram.com/solisinsurify",
        "https://www.linkedin.com/company/solis-insurify",
         "https://www.youtube.com/@SolisInsurify"
      ],
    },
  };

  return (
    <Layout>
      {/* JSON-LD (loads in head after hydration) */}
      <Script
        id="ld-key-people"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
     <Leadership />
      <ScrollToTop />
    </Layout>
  );
}

