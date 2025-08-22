// app/about-us/page.tsx
import type { Metadata } from "next";
import Banner from "@/components/About/Banner";
import Layout from "@/components/layouts/Layout";
import CallToAction from "@/components/Home/CallToAction";
import OurValues from "@/components/About/ValuesGrid";
import TeamGrid from "@/components/About/TeamGrid";
import AboutSection from "@/components/About/OverviewSection";
import ScrollToTop from "@/components/ScrollToTop";

// ✅ SEO Metadata
export const metadata: Metadata = {
  title: "About Us | Solis Insurify – Trusted Insurance Solutions in India",
  description:
    "Learn more about Solis Insurify, a customer-first insurance advisory platform offering health, life, term, motor, travel and business insurance plans.",
  alternates: {
    canonical: "https://www.solisinsurify.com/about-us",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: "https://www.solisinsurify.com/about-us",
    title: "About Us | Solis Insurify – Trusted Insurance Solutions in India",
    description:
      "Learn more about Solis Insurify, a customer-first insurance advisory platform offering health, life, term, motor, travel and business insurance plans.",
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

// ✅ Page Component
export default function AboutPage() {
  return (
    <Layout>
      <div className="min-h-screen bg-white">
        {/* JSON-LD Schema in <head> */}
        <head>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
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
                  logo: "https://insurify-web-latest.d20kg0w6sctiky.amplifyapp.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finsurify.b27eb7f1.png&w=1200&q=75",
                  sameAs: [
                    "https://www.facebook.com/solisinsurify",
                    "https://www.instagram.com/solisinsurify",
                    "https://www.linkedin.com/company/solis-insurify",
                    "https://x.com/SolisInsurify",
                  ],
                },
              }),
            }}
          />
        </head>

        {/* Page Content */}
        <Banner />
        <AboutSection />
        <OurValues />
        <TeamGrid />
        <CallToAction />
      </div>
      <ScrollToTop />
    </Layout>
  );
}
