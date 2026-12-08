// app/advisory-services/page.tsx
import type { Metadata } from "next";
import Layout from "@/components/layouts/Layout";
import AdvisoryServices from "@/components/Pages/AdvisoryServices";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, PAGE_SEO } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

const seo = PAGE_SEO.advisoryServices;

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
          breadcrumbSchema([{ name: "Advisory Services", path: seo.path }]),
        ]}
      />
      <Layout>
        <AdvisoryServices />
      </Layout>
    </>
  );
}
