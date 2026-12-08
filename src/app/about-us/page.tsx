// app/about-us/page.tsx
import type { Metadata } from "next";
import Layout from "@/components/layouts/Layout";
import Banner from "@/components/About/Banner";
import AboutSection from "@/components/About/OverviewSection";
import OurValues from "@/components/About/ValuesGrid";
import CallToAction from "@/components/Home/CallToAction";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, PAGE_SEO } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

const seo = PAGE_SEO.aboutUs;

export const metadata: Metadata = buildMetadata(seo);

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            type: "AboutPage",
            name: seo.title,
            description: seo.description,
            path: seo.path,
          }),
          breadcrumbSchema([{ name: "About Us", path: seo.path }]),
        ]}
      />
      <Layout>
        <div className="min-h-screen bg-white">
          <Banner />
          <AboutSection />
          <OurValues />
          <CallToAction />
        </div>
      </Layout>
    </>
  );
}
