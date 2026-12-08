// app/travel-insurance/page.tsx
import type { Metadata } from "next";
import Layout from "@/components/layouts/Layout";
import TravelInsuranceDetail from "@/components/Insurance/TravelInsurance";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, PAGE_SEO } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { travelFaqs } from "@/data/insuranceFaqs";

const seo = PAGE_SEO.travelInsurance;

export const metadata: Metadata = buildMetadata(seo);

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            type: "WebPage",
            name: seo.title,
            description: seo.description,
            path: seo.path,
          }),
          breadcrumbSchema([{ name: "Travel Insurance", path: seo.path }]),
          serviceSchema({
            name: "Travel Insurance",
            description: seo.description,
            path: seo.path,
            serviceType: "Travel insurance advisory and distribution",
          }),
          faqSchema(travelFaqs, seo.path),
        ]}
      />
      <Layout>
        <TravelInsuranceDetail />
      </Layout>
    </>
  );
}
