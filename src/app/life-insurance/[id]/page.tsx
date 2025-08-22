// import { notFound } from "next/navigation";
// import PlansSection from "../../../components/PlansSection";
// import { lifePlansData } from "../../../data/lifePlansData";
// import Layout from "@/components/layouts/Layout";
// import ScrollToTop from "@/components/ScrollToTop";

// // Explicitly define params as a Promise
// interface Props {
//   params: Promise<{ id: string }>;
// }

// // 🔹 Fetch SEO data for a given slug
// async function getSeoData(slug: string) {
//   const res = await fetch(
//     `${process.env.NEXT_PUBLIC_API_URL}/solis-seos?filters[slug][$eq]=${slug}&populate=seo.shareImage`,
//     { cache: "no-store" }
//   );
//   if (!res.ok) return null;
//   const data = await res.json();
//   return data.data[0]?.seo?.[0] || null;
// }

// // 🔹 Next.js Metadata for SEO
// export async function generateMetadata({ params }: Props) {
//   const { id } = await params;
//   const seo = await getSeoData(id);

//   return {
//     title: seo?.metaTitle ,
//     description: seo?.metaDescription,
//     openGraph: {
//       title: seo?.metaTitle,
//       description: seo?.metaDescription,
//       images: seo?.shareImage?.url
//         ? [
//             {
//               url:
//                 process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") +
//                 seo.shareImage.url,
//               width: 1200,
//               height: 630,
//             },
//           ]
//         : [],
//     },
//     twitter: {
//       card: "summary_large_image",
//       title: seo?.metaTitle,
//       description: seo?.metaDescription,
//       images: seo?.shareImage?.url
//         ? [
//             process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") +
//               seo.shareImage.url,
//           ]
//         : [],
//     },
//   };
// }

// // 🔹 Page Component
// export default async function LifePlanPage({ params }: Props) {
//   const { id } = await params;
//   const plan = lifePlansData[id];
//   if (!plan) return notFound();

//   return (
//     <main className="my-14">
//       <Layout>
//         <PlansSection
//           title={plan.title}
//           icon={plan.icon}
//           breadcrumbs={[
//             { label: "Home", href: "/" },
//             { label: "Life Insurance", href: "/life-insurance" },
//             { label: plan.title },
//           ]}
//           hero={plan.hero}
//           subheading={plan.subheading}
//           plans={plan.plans}
//           keyBenefits={plan.keyBenefits}
//           faq={plan.faq}
//           resources={plan.resources}
//         />
//       </Layout>
//       <ScrollToTop />
//     </main>
//   );
// }

import { notFound } from 'next/navigation';
import PlansSection from '../../../components/PlansSection';
import { lifePlansData } from '../../../data/lifePlansData';
import Layout from '@/components/layouts/Layout';
import ScrollToTop from '@/components/ScrollToTop';
// Explicitly define params as a Promise
interface Props {
  params: Promise<{ id: string }>;
}
export default async function LifePlanPage({ params }: Props) {
  const { id } = await params;
  const plan = lifePlansData[id];
  if (!plan) return notFound();
  // (Optional) server logs for debugging
  // console.log("params.id =", id);
  // console.log("plansData keys =", Object.keys(plansData));
  // console.log("Selected plan =", plan);
  return (
    <main className='mt-14'>
      <Layout>
        <PlansSection
          title={plan.title}
          icon={plan.icon}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Life Insurance', href: '/life-insurance' },
            { label: plan.title },
          ]}
          hero={plan.hero}
          subheading={plan.subheading}
          plans={plan.plans}
          keyBenefits={plan.keyBenefits}
          faq={plan.faq}
          resources={plan.resources}
        />
      </Layout>
      <ScrollToTop />
    </main>
  );
}