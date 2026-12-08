// Generates sitemap.xml (index) + sitemap-products.xml + sitemap-others.xml into public/,
// where the Node server serves them at /sitemap.xml.
// Runs as `postbuild`, so URLs are derived from the pages `next build` actually
// prerendered and can never drift from the routes.
import { readdirSync, writeFileSync, existsSync } from "node:fs";
import { join } from "node:path";

// Prerender output. `next build` writes one <route>.html per prerendered page
// here (the app is no longer a static export, so there is no out/).
const PRERENDER_DIR = join(".next", "server", "app");
const WRITE_DIR = "public";
const BASE_URL = "https://www.solisinsurify.com";
const NS = "http://www.sitemaps.org/schemas/sitemap/0.9";

// Emitted, but must not be indexed: the error page, and the client-side blog shell
// (every post shares it via /blog/post?slug=...).
// /key-people/ renders no content while <Leadership /> is commented out, and
// carries a noindex tag — drop it from the sitemap until the content returns.
const EXCLUDE = new Set(["/_not-found/", "/blog/post/", "/key-people/"]);

// Everything not listed here lands in sitemap-products.xml, so a new insurance
// page is picked up automatically.
const OTHERS = new Set([
  "/",
  "/about-us/",
  "/advisory-services/",
  "/blog/",
  "/contact-us/",
  "/cookie-policy/",
  "/grievance-policy/",
  "/insurance-awareness/",
  "/privacy-policy/",
  "/products&services/",
  "/terms-and-conditions/",
]);

// `.next/server/app/travel-insurance/single-trip.html` -> `/travel-insurance/single-trip/`
// `.next/server/app/index.html`                        -> `/`
function collectUrlPaths(dir, prefix = "/") {
  const paths = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      paths.push(...collectUrlPaths(join(dir, entry.name), `${prefix}${entry.name}/`));
    } else if (entry.name.endsWith(".html")) {
      const name = entry.name.slice(0, -".html".length);
      paths.push(name === "index" ? prefix : `${prefix}${name}/`);
    }
  }
  return paths;
}

const escapeXml = (s) =>
  s.replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const urlset = (paths, lastmod) =>
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="${NS}">
${paths
  .map(
    (p) =>
      `  <url>\n    <loc>${escapeXml(BASE_URL + p)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`
  )
  .join("\n")}
</urlset>
`;

const sitemapIndex = (files, lastmod) =>
  `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="${NS}">
${files
  .map((f) => `  <sitemap>\n    <loc>${BASE_URL}/${f}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>`)
  .join("\n")}
</sitemapindex>
`;

if (!existsSync(PRERENDER_DIR)) {
  console.error(`sitemap: ${PRERENDER_DIR}/ not found — run \`next build\` first.`);
  process.exit(1);
}

const all = collectUrlPaths(PRERENDER_DIR)
  .filter((p) => !EXCLUDE.has(p))
  .sort();

if (all.length === 0) {
  console.error(
    `sitemap: no pages found in ${PRERENDER_DIR}/ — refusing to write an empty sitemap.`
  );
  process.exit(1);
}

const others = all.filter((p) => OTHERS.has(p));
const products = all.filter((p) => !OTHERS.has(p));
const lastmod = new Date().toISOString().slice(0, 10);

writeFileSync(join(WRITE_DIR, "sitemap-products.xml"), urlset(products, lastmod));
writeFileSync(join(WRITE_DIR, "sitemap-others.xml"), urlset(others, lastmod));
writeFileSync(
  join(WRITE_DIR, "sitemap.xml"),
  sitemapIndex(["sitemap-products.xml", "sitemap-others.xml"], lastmod)
);

console.log(
  `sitemap: ${products.length} products + ${others.length} others = ${all.length} urls`
);
