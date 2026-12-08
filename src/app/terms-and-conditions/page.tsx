// app/terms-and-conditions/page.tsx
import type { Metadata } from "next";
import Layout from "@/components/layouts/Layout";
import TermsAndConditionsPage from "@/components/terms-and-conditions";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, PAGE_SEO } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

const seo = PAGE_SEO.termsAndConditions;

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
          breadcrumbSchema([{ name: "Terms and Conditions", path: seo.path }]),
        ]}
      />
      <Layout>
        <TermsAndConditionsPage />
      </Layout>
    </>
  );
}
