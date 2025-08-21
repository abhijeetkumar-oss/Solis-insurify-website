// import Script from "next/script";
// import LifeInsuranceLanding from "@/components/Insurance/LifeInsurance";
// import Layout from "@/components/layouts/Layout";
// import ScrollToTop from "@/components/ScrollToTop";

// async function getSeoData() {
//   const res = await fetch(
//     `${process.env.NEXT_PUBLIC_API_URL}/solis-seos?filters[slug][$eq]=life-insurance&populate=seo.shareImage`,
//     { cache: "no-store" }
//   );

//   if (!res.ok) return null;

//   const data = await res.json();
//   return data.data[0]?.seo?.[0] || null;
// }

// // ✅ Next.js App Router way
// export async function generateMetadata() {
//   const seo = await getSeoData();

//   return {
//     title: seo?.metaTitle || "Default Title",
//     description: seo?.metaDescription || "Default description",
//     openGraph: {
//       title: seo?.metaTitle,
//       description: seo?.metaDescription,
//       images: seo?.shareImage?.url
//         ? [
//           {
//             url: process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") + seo.shareImage.url,
//             width: 1200,
//             height: 630,
//           },
//         ]
//         : [],
//     },
//     twitter: {
//       card: "summary_large_image",
//       title: seo?.metaTitle,
//       description: seo?.metaDescription,
//       images: seo?.shareImage?.url
//         ? [process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") + seo.shareImage.url]
//         : [],
//     },
//     // ➕ Canonical URL
//     alternates: {
//       canonical: seo?.canonicalUrl || "https://www.solisinsurify.com/life-insurance",
//     },

//     // ➕ Robots Meta
//     robots: seo?.metaRobots || "index, follow",


//   };
// }

// export default async function LifePage() {
//   const seo = await getSeoData();
//   return (
//     <Layout>
//       <LifeInsuranceLanding />
//       <ScrollToTop />
//       {/* ➕ Schema Tag Injection */}


//       {seo?.schemaTag && (
//         <Script
//           id="ld-json-schema"
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{
//             __html: JSON.stringify(
//               typeof seo.schemaTag === "string"
//                 ? JSON.parse(seo.schemaTag)
//                 : seo.schemaTag
//             ),
//           }}
//         />
//       )}


//     </Layout>
//   );
// }


import LifeInsuranceLanding from '@/components/Insurance/LifeInsurance';
import Layout from '@/components/layouts/Layout';
import ScrollToTop from '@/components/ScrollToTop';
const LifePage = () => (
  <div>
    <Layout >
    <LifeInsuranceLanding />
    <ScrollToTop />
    </Layout>
  </div>
);
export default LifePage;