// app/terms-and-conditions/page.tsx
import type { Metadata } from "next";
import Layout from "@/components/layouts/Layout";
import ScrollToTop from "@/components/ScrollToTop";
import TermsAndConditionsPage from "@/components/terms-and-conditions";

export const metadata: Metadata = {
  title: "Terms and Conditions | Solis Insurify – Your Trusted Insurance Partner",
  description:
    "Review the Terms and Conditions of Solis Insurify IMF Pvt. Ltd. for our insurance advisory services. Understand our role as an IRDAI-licensed broker, user obligations, data privacy practices, and more.",
  alternates: { canonical: "https://www.solisinsurify.com/terms-and-conditions" },
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    url: "https://www.solisinsurify.com/terms-and-conditions",
    title: "Terms and Conditions | Solis Insurify – Your Trusted Insurance Partner",
    description:
      "Review the Terms and Conditions of Solis Insurify IMF Pvt. Ltd. for our insurance advisory services. Understand our role as an IRDAI-licensed broker, user obligations, data privacy practices, and more.",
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

export default function TermsAndConditionsRoute() {
  // Match the @id used by your Organization JSON-LD in app/layout.tsx
  const ORG_ID = "https://www.solisinsurify.com/#organization";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://www.solisinsurify.com/terms-and-conditions#webpage",
    url: "https://www.solisinsurify.com/terms-and-conditions",
    name: "Terms and Conditions | Solis Insurify – Your Trusted Insurance Partner",
    description:
      "Review the Terms and Conditions of Solis Insurify IMF Pvt. Ltd. for our insurance advisory services. Understand our role as an IRDAI-licensed broker, user obligations, data privacy practices, and more.",
    about: { "@id": ORG_ID },
  };

  return (
    <div className="mt-12">
      <Layout>
        {/* SSR JSON-LD so it appears in View Source and isn’t duplicated */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <TermsAndConditionsPage />
        <ScrollToTop />
      </Layout>
    </div>
  );
}
