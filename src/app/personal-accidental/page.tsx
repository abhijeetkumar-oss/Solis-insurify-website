// app/personal-accidental/page.tsx
import type { Metadata } from "next";
import Layout from "@/components/layouts/Layout";
import PersonalAccidentalInsurance from "@/components/Insurance/PersonalAccidentalInsurance";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, PAGE_SEO } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { personalAccidentFaqs } from "@/data/insuranceFaqs";

const seo = PAGE_SEO.personalAccidental;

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
          breadcrumbSchema([{ name: "Personal Accident Insurance", path: seo.path }]),
          serviceSchema({
            name: "Personal Accident Insurance",
            description: seo.description,
            path: seo.path,
            serviceType: "Personal accident insurance advisory and distribution",
          }),
          faqSchema(personalAccidentFaqs, seo.path),
        ]}
      />
      <Layout>
        <PersonalAccidentalInsurance />
      </Layout>
    </>
  );
}
