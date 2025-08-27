// app/insurance-literacy/page.tsx
import type { Metadata } from "next";
import Script from "next/script";
import Layout from "@/components/layouts/Layout";
import InsuranceLiteracy from "@/components/Pages/InsuranceLiteracy/Main";
import ScrollToTop from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: "Insurance Awareness Programs in India | Solis Insurify",
  description:
    "Stay informed with Solis Insurify’s insurance awareness programs in India. Learn how different policies work and choose the best coverage for your needs.",
  alternates: { canonical: "https://www.solisinsurify.com/insurance-awareness" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "https://www.solisinsurify.com/insurance-awareness",
    title: "Insurance Awareness Programs in India | Solis Insurify",
    description:
      "Stay informed with Solis Insurify’s insurance awareness programs in India. Learn how different policies work and choose the best coverage for your needs.",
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
    name: "Insurance Awareness Programs in India | Solis Insurify",
    url: "https://www.solisinsurify.com/insurance-awareness",
    description:
      "Stay informed with Solis Insurify’s insurance awareness programs in India. Learn how different policies work and choose the best coverage for your needs.",
    mainEntity: {
      "@type": "Organization",
      name: "Solis Insurify",
      url: "https://www.solisinsurify.com/",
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
        id="ld-insurance-awareness"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <InsuranceLiteracy />
      <ScrollToTop />
    </Layout>
  );
}
