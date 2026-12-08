// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // `npm run export` sets STATIC_EXPORT=1 to produce a plain `out/` folder for
  // static hosting. In that build there is no /api/enquiry: the browser detects
  // the 404 and sends the enquiry straight to EmailJS (src/utils/emailjs.ts).
  ...(process.env.STATIC_EXPORT ? { output: "export" } : {}),
  // Served by a Node process (see ecosystem.config.js), NOT a static export —
  // `src/app/api/enquiry` needs a server runtime to hold the CRM ingest token
  // and the EmailJS private key, neither of which may reach the browser.
  // Keep the trailing slash so every canonical, sitemap and schema URL that
  // shipped under the old static export still resolves to the same address.
  trailingSlash: true,
  // A stray package-lock.json in the home folder makes Next warn about
  // "multiple lockfiles" on every build — pin the tracing root to this project.
  outputFileTracingRoot: __dirname,
  images: {
    // `sharp` is not installed on the host — serve images as-is.
    unoptimized: true,
  },
};

module.exports = nextConfig;
