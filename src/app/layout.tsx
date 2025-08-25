

// app/layout.tsx
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

// ❌ Remove the `export const metadata` block entirely
// export const metadata: Metadata = { ... }  <-- delete this

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${inter.variable}`}>
      <head>
        {/* ❌ Remove the JSON-LD <script> you added here */}
        {/* (leave empty, or keep only essentials like favicon/viewport if needed) */}
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}

