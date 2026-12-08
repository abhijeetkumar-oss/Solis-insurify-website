// app/health-insurance/page.tsx
import type { Metadata } from "next";
import Layout from "@/components/layouts/Layout";
import Reveal from "@/components/embrace/Reveal";
import { HealthInsurancePage } from "@/components/embrace/HealthInsurancePage";
import { ContactCTA } from "@/components/embrace/ContactCTA";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, PAGE_SEO } from "@/lib/seo";
import { breadcrumbSchema, faqSchema, serviceSchema, webPageSchema } from "@/lib/schema";
import { healthFaqs } from "@/data/insuranceFaqs";

const seo = PAGE_SEO.healthInsurance;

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
          breadcrumbSchema([{ name: "Health Insurance", path: seo.path }]),
          serviceSchema({
            name: "Health Insurance",
            description: seo.description,
            path: seo.path,
            serviceType: "Health insurance advisory and distribution",
          }),
          faqSchema(healthFaqs, seo.path),
        ]}
      />
      <Layout>
        <main className="embrace">
          <Reveal />
          <HealthInsurancePage />
          <ContactCTA formName="Health Insurance — Contact section" quoteHref="#quote-form" />
        </main>
      </Layout>
    </>
  );
}
