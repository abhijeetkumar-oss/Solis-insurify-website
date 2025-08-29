// app/layout.tsx
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // 🔵 Global JSON-LD objects (unchanged)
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
        {/* ✅ Site verification */}
        <meta
          name="google-site-verification"
          content="rEcTQz4x9eA5-QysLVV0pkkkqJZ41kKHId4rBHpJN5U"
        />

        {/* ✅ GA loader ONCE */}
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-9T09ZN8MYW" />
       

        {/* ✅ Global JSON-LD in <head> */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd).replace(/</g, "\\u003c") }}
        />
      </head>
      <body className="antialiased">
        {/* one page_view per navigation */}
      
        {children}
      </body>
    </html>
  );
}

// Put this import AFTER the component definition up top to avoid hoist issues

