import React from "react";
import BlogPage from "@/components/Blog/BlogPage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Insights & Thought Leadership | Aurum CoNexus Blog",
  description:
    "Explore expert insights, networking strategies, and leadership stories from the Aurum CoNexus community.",
  keywords: ["Aurum Blog", "Leadership Insights", "Networking Strategies", "Business Growth"],
  authors: [{ name: "Aurum Conexus Team" }],
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.aurumconexus.com/blog",
  },
  verification: {
    google: "DBRwVm-LE4bMtqRXMPp8vZzkXXCzbldTmbd4P99_kyI",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "Aurum CoNexus Blog",
  url: "https://www.aurumconexus.com/blog",
  logo: "https://www.aurumconexus.com/images/logo.png",
  description:
    "Explore expert insights, networking strategies, and leadership stories from the Aurum CoNexus community.",
  publisher: {
    "@type": "Organization",
    name: "Aurum CoNexus",
    logo: {
      "@type": "ImageObject",
      url: "https://www.aurumconexus.com/images/logo.png",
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