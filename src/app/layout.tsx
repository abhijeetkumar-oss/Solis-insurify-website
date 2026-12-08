// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Roboto } from "next/font/google";
import "./globals.css";
import JsonLd from "@/components/seo/JsonLd";
import { siteGraph } from "@/lib/schema";
import {
  BRAND,
  DEFAULT_DESCRIPTION,
  LEGAL_NAME,
  OG_IMAGE,
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  SITE_URL,
} from "@/lib/site";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND} | Health, Life, Motor & Travel Insurance Advisory`,
    template: `%s | ${BRAND}`,
  },
  description: DEFAULT_DESCRIPTION,
  applicationName: BRAND,
  authors: [{ name: LEGAL_NAME, url: `${SITE_URL}/` }],
  publisher: LEGAL_NAME,
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    siteName: BRAND,
    locale: "en_IN",
    url: `${SITE_URL}/`,
    title: `${BRAND} | Health, Life, Motor & Travel Insurance Advisory`,
    description: DEFAULT_DESCRIPTION,
    images: [
      {
        url: OG_IMAGE,
        width: OG_IMAGE_WIDTH,
        height: OG_IMAGE_HEIGHT,
        alt: `${BRAND} — insurance advisory in Gurugram`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND} | Health, Life, Motor & Travel Insurance Advisory`,
    description: DEFAULT_DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // No `icons` here — src/app/favicon.ico is picked up by the file convention.
  verification: { google: "rEcTQz4x9eA5-QysLVV0pkkkqJZ41kKHId4rBHpJN5U" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${inter.variable} ${roboto.variable}`}>
      <head>
        {/* Google Tag Manager — container GTM-KCNC4RVK.
            Kept first in the JSX so it renders as early as React allows. React
            hoists its own <script src> and metadata tags above inline scripts,
            so this lands mid-<head> rather than literally first; that is fine —
            the snippet only injects an async gtm.js, so nothing is blocked.
            (next/script beforeInteractive was measured and placed it no higher.)
            Coexists with the GA4 gtag.js below; the container must NOT contain a
            GA4 config tag for G-RJ4PF93B16 or pageviews are counted twice. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-KCNC4RVK');`,
          }}
        />

        {/* Organization + WebSite entity graph, sitewide and declared exactly once.
            Page-level schema references these nodes by @id. */}
        <JsonLd data={siteGraph()} />

        {/* Google Analytics (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-RJ4PF93B16"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-RJ4PF93B16');
            `,
          }}
        />
      </head>
      <body className="antialiased">
        {/* Google Tag Manager (noscript) */}
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KCNC4RVK"
height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
          }}
        />
        {children}
      </body>
    </html>
  );
}
