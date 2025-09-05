// app/advisory-services/page.tsx
import type { Metadata } from "next";
import Script from "next/script";
import Layout from "@/components/layouts/Layout";
import AdvisoryServices from "@/components/Pages/AdvisoryServices";
import ScrollToTop from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: { absolute: "Advisory Services | Solis Insurify—Guidance You Can Trust" },
  description:
    "Let Solis Insurify’s expert advisory team help you make confident insurance choices. We offer personalized guidance across various areas, including health, life, business, risk management, and more.",
  robots: { index: true, follow: true },
  alternates: { canonical: "https://www.solisinsurify.com/advisory-services" },
  openGraph: {
    type: "website",
    url: "https://www.solisinsurify.com/advisory-services",
    title: "Advisory Services | Solis Insurify—Guidance You Can Trust",
    description:
      "Let Solis Insurify’s expert advisory team help you make confident insurance choices. We offer personalized guidance across various areas, including health, life, business, risk management, and more.",
    images: [
      {
        url: "https://www.solisinsurify.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finsurify.b27eb7f1.png&w=1200&q=75",
        width: 1200,
        height: 630,
        alt: "Solis Insurify",
      },
    ],
  },
};

export default function AdvisoryPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Advisory Services | Solis Insurify—Guidance You Can Trust",
    url: "https://www.solisinsurify.com/advisory-services",
    description:
      "Let Solis Insurify’s expert advisory team help you make confident insurance choices. We offer personalized guidance across various areas, including health, life, business, risk management, and more.",
    mainEntity: {
      "@type": "Organization",
      name: "Solis Insurify",
      url: "https://www.solisinsurify.com/",
      logo:
        "https://www.solisinsurify.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finsurify.b27eb7f1.png&w=1200&q=75",
      sameAs: [
        "https://www.facebook.com/solisinsurify",
        "https://www.instagram.com/solisinsurify",
        "https://www.linkedin.com/company/solis-insurify",
        "https://www.youtube.com/@SolisInsurify",
      ],
    },
  };

  return (
    <>
    {/* JSON-LD: render as a plain script so it’s present in the server HTML */}
       {/* ✅ Inject JSON-LD schema into <head> */}
       <Script
        id="about-schema"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    <Layout>
      <AdvisoryServices />
    </Layout>
    </>
  );
}
