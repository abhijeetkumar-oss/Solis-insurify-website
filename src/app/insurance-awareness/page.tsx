// app/insurance-awareness/page.tsx
import type { Metadata } from "next";
import Layout from "@/components/layouts/Layout";
import InsuranceLiteracy from "@/components/Pages/InsuranceLiteracy/Main";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, PAGE_SEO } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

const seo = PAGE_SEO.insuranceAwareness;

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
          breadcrumbSchema([{ name: "Insurance Awareness", path: seo.path }]),
        ]}
      />
      <Layout>
        <InsuranceLiteracy />
      </Layout>
    </>
  );
}
