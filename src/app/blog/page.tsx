// app/blog/page.tsx
import type { Metadata } from "next";
import BlogPage from "@/components/Blog/BlogPage";
import JsonLd from "@/components/seo/JsonLd";
import { buildMetadata, PAGE_SEO } from "@/lib/seo";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";

const seo = PAGE_SEO.blog;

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
          breadcrumbSchema([{ name: "Blog", path: seo.path }]),
        ]}
      />
      <BlogPage />
    </>
  );
}
