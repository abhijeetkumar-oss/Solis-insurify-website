import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Solis Insurify – Insurance for Life, Health, Motor, Travel & Business",
  description:
    "Solis Insurify offers life, health, motor, travel, business and group insurance plans at the best rates. Get quick quotes, expert advice and hassle-free claims support.",
  alternates: {
    canonical: "https://www.solisinsurify.com/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: "https://www.solisinsurify.com/",
    title: "Solis Insurify – Insurance for Life, Health, Motor, Travel & Business",
    description:
      "Solis Insurify offers life, health, motor, travel, business and group insurance plans at the best rates. Get quick quotes, expert advice and hassle-free claims support.",
    images: [
      {
        url: "https://insurify-web-latest.d20kg0w6sctiky.amplifyapp.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finsurify.b27eb7f1.png&w=1200&q=75",
        width: 1200,
        height: 630,
        alt: "Solis Insurify",
      },
    ],
  },
};

// ✅ JSON-LD schema must be injected manually in <head>
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${inter.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Solis Insurify",
              alternateName: "SolisInsurify",
              url: "https://www.solisinsurify.com/",
              logo: "https://insurify-web-latest.d20kg0w6sctiky.amplifyapp.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Finsurify.b27eb7f1.png&w=1200&q=75",
              description:
                "Solis Insurify offers life, health, motor, travel, business and group insurance plans at the best rates. Get quick quotes, expert advice and hassle-free claims support.",
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: "+91-9899476000",
                  contactType: "customer service",
                  areaServed: "IN",
                  availableLanguage: ["English", "Hindi"],
                },
              ],
              address: {
                "@type": "PostalAddress",
                streetAddress: "Plot No 127, Sector 44 Rd, Sector 44",
                addressLocality: "Gurugram",
                addressRegion: "Haryana",
                postalCode: "122003",
                addressCountry: "IN",
              },
              sameAs: [
                "https://www.facebook.com/solisinsurify",
                "https://www.instagram.com/solisinsurify",
                "https://www.linkedin.com/company/solis-insurify",
                 "https://www.youtube.com/@SolisInsurify"
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
