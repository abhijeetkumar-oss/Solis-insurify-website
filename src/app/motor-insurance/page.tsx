// app/motor-insurance/page.tsx
import type { Metadata } from "next";
import Layout from "@/components/layouts/Layout";
import MotorInsuranceDetail from "@/components/Insurance/MotorInsurance";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, PAGE_SEO } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { motorFaqs } from "@/data/insuranceFaqs";

const seo = PAGE_SEO.motorInsurance;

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
          breadcrumbSchema([{ name: "Motor Insurance", path: seo.path }]),
          serviceSchema({
            name: "Motor Insurance",
            description: seo.description,
            path: seo.path,
            serviceType: "Motor insurance advisory and distribution",
          }),
          faqSchema(motorFaqs, seo.path),
        ]}
      />
      <Layout>
        <MotorInsuranceDetail />
      </Layout>
    </>
  );
}
