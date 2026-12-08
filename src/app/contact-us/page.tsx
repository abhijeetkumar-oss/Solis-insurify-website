// app/contact-us/page.tsx
import type { Metadata } from "next";
import Layout from "@/components/layouts/Layout";
import ContactSection from "@/components/Contact";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, PAGE_SEO } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

const seo = PAGE_SEO.contactUs;

export const metadata: Metadata = buildMetadata(seo);

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            type: "ContactPage",
            name: seo.title,
            description: seo.description,
            path: seo.path,
          }),
          breadcrumbSchema([{ name: "Contact Us", path: seo.path }]),
        ]}
      />
      <Layout>
        <div className="mt-12">
          <ContactSection />
        </div>
      </Layout>
    </>
  );
}
