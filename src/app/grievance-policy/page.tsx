// app/grievance-policy/page.tsx
import type { Metadata } from "next";
import Script from "next/script";
import Layout from "@/components/layouts/Layout";
import Grievance from "@/components/Grievance";
import ScrollToTop from "@/components/ScrollToTop";

export const metadata: Metadata = {
  title: "Customer Grievance Redressal Policy | Solis Insurify",
  description:
    "At Solis Insurify, we value your feedback. Learn how to register a grievance and our commitment to resolving concerns promptly and transparently.",
  alternates: { canonical: "https://www.solisinsurify.com/grievance-policy" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "https://www.solisinsurify.com/grievance-policy",
    title: "Customer Grievance Redressal Policy | Solis Insurify",
    description:
      "At Solis Insurify, we value your feedback. Learn how to register a grievance and our commitment to resolving concerns promptly and transparently.",
  },
};

export default function Page() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Customer Grievance Redressal Policy | Solis Insurify",
    url: "https://www.solisinsurify.com/grievance-policy",
    description:
      "At Solis Insurify, we value your feedback. Learn how to register a grievance and our commitment to resolving concerns promptly and transparently.",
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
         "https://www.youtube.com/@SolisInsurify",
      ],
    },
  };

  return (
    <Layout>
      {/* Inject JSON-LD from page.tsx */}
      <Script
        id="ld-grievance-policy"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Grievance />
      <ScrollToTop />
    </Layout>
  );
}
