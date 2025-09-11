// app/terms-and-conditions/page.tsx
import { Metadata } from "next";
import Script from "next/script";
import Layout from "@/components/layouts/Layout";
import TermsAndConditionsPage from "@/components/terms-and-conditions";

// 🔹 Fetch SEO data from the API inside the component
async function getSeoData(slug: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}solis-seos?filters[slug][$eq]=${slug}&populate=seo.shareImage`,
    { cache: "no-store" }
  );
  if (!res.ok) {
    return null;
  }
  const data = await res.json();
  return data?.data?.[0]?.seo?.[0] || null;
}

// 🔹 Server-side SEO fetching logic in the component
export default async function TermsAndConditionsRoute() {
  const seo = await getSeoData("terms-and-conditions");

  if (!seo) {
    return <div>404 - SEO Data Not Found</div>; // Handle missing SEO data (or you can return fallback page)
  }

  // Match the @id used by your Organization JSON-LD in app/layout.tsx
  const ORG_ID = "https://www.solisinsurify.com/#organization";

  // Dynamic JSON-LD schema tag
  const jsonLd = {
    ...seo.schemaTag,
    about: { "@id": ORG_ID },
  };

  return (
    <>
      {/* ✅ Inject JSON-LD schema into <head> */}
      <Script
        id="about-schema"
        type="application/ld+json"
        strategy="beforeInteractive"  // Changed to 'afterInteractive' for correct injection
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* SEO meta tags */}
      <meta name="description" content={seo.metaDescription} />
      <meta name="robots" content={seo.metaRobots} />
      <link rel="canonical" href={seo.canonicalUrl} />
      <title>{seo.metaTitle}</title>

      <div className="mt-12">
        <Layout>
          <TermsAndConditionsPage />
        </Layout>
      </div>
    </>
  );
}