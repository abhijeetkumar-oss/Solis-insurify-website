// app/group-insurance/page.tsx
import type { Metadata } from "next";
import Layout from "@/components/layouts/Layout";
import GroupInsuranceDetail from "@/components/Insurance/GroupInsurance";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, PAGE_SEO } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { groupFaqs } from "@/data/insuranceFaqs";

const seo = PAGE_SEO.groupInsurance;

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
          breadcrumbSchema([{ name: "Group Insurance", path: seo.path }]),
          serviceSchema({
            name: "Group Insurance",
            description: seo.description,
            path: seo.path,
            serviceType: "Group insurance advisory and distribution",
          }),
          faqSchema(groupFaqs, seo.path),
        ]}
      />
      <Layout>
        <GroupInsuranceDetail />
      </Layout>
    </>
  );
}
