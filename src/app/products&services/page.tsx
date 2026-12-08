// app/products&services/page.tsx
import type { Metadata } from "next";
import Layout from "@/components/layouts/Layout";
import ProductsAndServices from "@/components/Pages/Products&Services/ProductsServices";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, PAGE_SEO } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

const seo = PAGE_SEO.productsServices;

export const metadata: Metadata = buildMetadata(seo);

export default function Page() {
  return (
    <>
      <JsonLd
        data={[
          webPageSchema({
            type: "CollectionPage",
            name: seo.title,
            description: seo.description,
            path: seo.path,
          }),
          breadcrumbSchema([{ name: "Products & Services", path: seo.path }]),
        ]}
      />
      <Layout>
        <ProductsAndServices />
      </Layout>
    </>
  );
}
