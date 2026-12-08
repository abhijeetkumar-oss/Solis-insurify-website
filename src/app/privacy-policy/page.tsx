// app/privacy-policy/page.tsx
import type { Metadata } from "next";
import Layout from "@/components/layouts/Layout";
import PrivacyPolicyPage from "@/components/privacy-policy";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, PAGE_SEO } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

const seo = PAGE_SEO.privacyPolicy;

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
          breadcrumbSchema([{ name: "Privacy Policy", path: seo.path }]),
        ]}
      />
      <Layout>
        <div className="mt-12">
          <PrivacyPolicyPage />
        </div>
      </Layout>
    </>
  );
}
