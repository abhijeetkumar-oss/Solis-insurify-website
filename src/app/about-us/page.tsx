// app/about-us/page.tsx
import type { Metadata } from "next";
import Script from "next/script";
// (No need to import Head; don't render <head> manually)

import Banner from "@/components/About/Banner";
import Layout from "@/components/layouts/Layout";
import CallToAction from "@/components/Home/CallToAction";
import OurValues from "@/components/About/ValuesGrid";
import TeamGrid from "@/components/About/TeamGrid";
import AboutSection from "@/components/About/OverviewSection";
import ScrollToTop from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: "About Us | Solis Insurify – Trusted Insurance Solutions in India",
  description:
    "Learn more about Solis Insurify, a customer-first insurance advisory platform offering health, life, term, motor, travel and business insurance plans.",
  alternates: { canonical: "https://www.solisinsurify.com/about-us" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "https://www.solisinsurify.com/about-us",
    title: "About Us | Solis Insurify – Trusted Insurance Solutions in India",
    description:
      "Learn more about Solis Insurify, a customer-first insurance advisory platform offering health, life, term, motor, travel and business insurance plans.",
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

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "About Us | Solis Insurify – Trusted Insurance Solutions in India",
    url: "https://www.solisinsurify.com/about-us",
    description:
      "Learn more about Solis Insurify, a customer-first insurance advisory platform offering health, life, term, motor, travel and business insurance plans.",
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
    <>{/* ✅ Inject JSON-LD schema into <head> */}
      <Script
        id="about-schema"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    <Layout>
      <div className="min-h-screen bg-white">
        <Banner />
        <AboutSection />
        <OurValues />
        <TeamGrid />
        <CallToAction />
      </div>
    </Layout>
    </>
  );
}