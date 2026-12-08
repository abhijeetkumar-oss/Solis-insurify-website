// app/key-people/page.tsx
import type { Metadata } from "next";
import Layout from "@/components/layouts/Layout";
// import Leadership from "@/components/KeyPeople/Leadership";

import { buildMetadata, PAGE_SEO } from "@/lib/seo";

const seo = PAGE_SEO.keyPeople;

// The leadership content is intentionally hidden (see commit d0bd969), so this
// route currently renders nothing. Keep it out of the index — an empty
// indexable page is a negative quality signal — and out of the sitemap.
// Remove `noindex` here and the exclusion in scripts/generate-sitemaps.mjs
// when <Leadership /> is restored.
export const metadata: Metadata = buildMetadata({ ...seo, noindex: true });

export default function Page() {
  return (
    <Layout>
      <div>{/* <Leadership /> */}</div>
    </Layout>
  );
}
