import Script from 'next/script';
import { notFound } from "next/navigation";
import Layout from "@/components/layouts/Layout";
import PlansSection from "@/components/PlansSection";
import { nonMotorPages } from "@/data/nonMotorData";

// 1) Route params type (Promise is preserved)
interface RouteParams {
  params: Promise<{ slug: string }>;
}

async function getSeoData(slug: string) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}solis-seos?filters[slug][$eq]=${slug}&populate=seo.shareImage`,
    { cache: "no-store" }
  );
  if (!res.ok) return null;
  const data = await res.json();
  return data.data[0]?.seo?.[0] || null;
}

// 🔹 Next.js Metadata for SEO
export async function generateMetadata({ params }: RouteParams) {
  const { slug } = await params;
  const seo = await getSeoData(slug);

  return {
    title: seo?.metaTitle,
    description: seo?.metaDescription,
    openGraph: {
      title: seo?.metaTitle,
      description: seo?.metaDescription,
    },
    alternates: {
      canonical:
        seo?.canonicalUrl,
    },
    robots: seo?.metaRobots || "index, follow",
  };
}
// 4) Page component (mark async and await params)
export default async function NonMotorPlanPage({ params }: RouteParams) {
  const { slug } = await params;

  // ✅ No NonMotorSeo type used here
  const plan = nonMotorPages[slug as keyof typeof nonMotorPages];
  if (!plan) return notFound();
  const seo = await getSeoData(slug);
  return (
    <>
      {seo?.schemaTag && (
        <Script
          id={`schema-${slug}`}
          type="application/ld+json"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(seo.schemaTag),
          }}
        />
      )}
      <main className="mt-14">
        <Layout>
          <PlansSection
            title={plan.title}
            icon={plan.icon}
            breadcrumbs={[
              { label: "Home", href: "/" },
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
      </main>
    </>
  );
}

// 6) Static params
export function generateStaticParams() {
  return Object.keys(nonMotorPages).map((slug) => ({ slug }));
}