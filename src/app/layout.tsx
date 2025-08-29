// app/layout.tsx
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // 🔵 Global, site-wide schemas (put here once)
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Solis Insurify",
    url: "https://www.solisinsurify.com/",
    logo: "https://www.solisinsurify.com/logo.png",
    sameAs: [
      "https://www.facebook.com/solisinsurify",
      "https://www.instagram.com/solisinsurify",
      "https://www.linkedin.com/company/solis-insurify",
      "https://www.youtube.com/@SolisInsurify",
    ],
  };

  const siteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Solis Insurify",
    url: "https://www.solisinsurify.com/",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://www.solisinsurify.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${inter.variable}`}>
      <head>
        {/* ✅ Google Site Verification */}
        <meta
          name="google-site-verification"
          content="rEcTQz4x9eA5-QysLVV0pkkkqJZ41kKHId4rBHpJN5U"
        />

        {/* ✅ Google Analytics (gtag.js) */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-9T09ZN8MYW" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-9T09ZN8MYW');
            `,
          }}
        />

        {/* ✅ Global JSON-LD (in <head>) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
