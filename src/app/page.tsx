// app/page.tsx
import type { Metadata } from "next";

import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, PAGE_SEO } from "@/lib/seo";
import { webPageSchema } from "@/lib/schema";
import Layout from "@/components/layouts/Layout";
import Reveal from "@/components/embrace/Reveal";
import { Hero } from "@/components/embrace/Hero";
import { ProductMenu } from "@/components/embrace/ProductMenu";
import { Insurers } from "@/components/embrace/Insurers";
import { Solutions } from "@/components/embrace/Solutions";
import { WhoWeAre } from "@/components/embrace/WhoWeAre";
import { Values } from "@/components/embrace/Values";
import { Business } from "@/components/embrace/Business";
import { Process } from "@/components/embrace/Process";
import { Testimonials } from "@/components/embrace/Testimonials";
import { Story } from "@/components/embrace/Story";
import { ContactCTA } from "@/components/embrace/ContactCTA";

export const metadata: Metadata = buildMetadata(PAGE_SEO.home);

export default function Home() {
  return (
    <>
      <JsonLd
        data={webPageSchema({
          type: "WebPage",
          name: PAGE_SEO.home.title,
          description: PAGE_SEO.home.description,
          path: "/",
        })}
      />
      <Layout>
        <main className="embrace">
          <Reveal />
          <Hero />
          <ProductMenu />
          <Insurers />
          <Solutions />
          <WhoWeAre />
          <Values />
          <Business />
          <Process />
          <Testimonials />
          <Story />
          <ContactCTA formName="Home — Talk to an advisor" />
        </main>
      </Layout>
    </>
  );
}
