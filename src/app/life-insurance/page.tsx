// app/life-insurance/page.tsx
import type { Metadata } from "next";
import Layout from "@/components/layouts/Layout";
import Reveal from "@/components/embrace/Reveal";
import { LifeInsurancePage } from "@/components/embrace/LifeInsurancePage";
import { ContactCTA } from "@/components/embrace/ContactCTA";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, PAGE_SEO } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { lifeFaqs } from "@/data/insuranceFaqs";

const seo = PAGE_SEO.lifeInsurance;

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
          breadcrumbSchema([{ name: "Life Insurance", path: seo.path }]),
          serviceSchema({
            name: "Life Insurance",
            description: seo.description,
            path: seo.path,
            serviceType: "Life insurance advisory and distribution",
          }),
          faqSchema(lifeFaqs, seo.path),
        ]}
      />
      <Layout>
        <main className="embrace">
          <Reveal />
          <LifeInsurancePage />
          <ContactCTA formName="Life Insurance — Contact section" quoteHref="#quote-form" />
        </main>
      </Layout>
    </>
  );
}
