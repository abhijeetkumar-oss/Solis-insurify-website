import { NextResponse } from "next/server";

export async function GET() {
  const baseUrl = "https://www.solisinsurify.com";
  const today = new Date().toISOString().split("T")[0];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
  <sitemapindex xmlns="https://www.sitemaps.org/schemas/sitemap/0.9">
    <sitemap>
      <loc>${baseUrl}/sitemap-products.xml</loc>
      <lastmod>${today}</lastmod>
    </sitemap>
    <sitemap>
      <loc>${baseUrl}/sitemap-blogs.xml</loc>
      <lastmod>${today}</lastmod>
    </sitemap>
    <sitemap>
      <loc>${baseUrl}/sitemap-others.xml</loc>
      <lastmod>${today}</lastmod>
    </sitemap>
  </sitemapindex>`;

  return new NextResponse(xml, {
    headers: { "Content-Type": "application/xml" },
  });
}
