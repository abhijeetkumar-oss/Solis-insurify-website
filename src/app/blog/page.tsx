import React from "react";
import BlogPage from "@/components/Blog/BlogPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "",
  description:
    "",
  keywords: [""],
  authors: [{ name: "" }],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "",
  },
  verification: {
    google: "",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "",
  url: "",
  logo: "",
  description:
    "",
  publisher: {
    "@type": "Organization",
    name: "",
    logo: {
      "@type": "ImageObject",
      url: "",
    },
  },
};

export default function Blog(){
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <BlogPage />
    </>
  );
}