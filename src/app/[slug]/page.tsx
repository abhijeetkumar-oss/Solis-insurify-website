import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Layout from "@/components/layouts/Layout";
import PlansSection from "@/components/PlansSection";
import { nonMotorPages } from "@/data/nonMotorData";
import ScrollToTop from "@/components/ScrollToTop";

// 0) Centralize your base/domain values (adjust to your real domain)
const BASE_URL = "https://www.solisinsurify.com";
const DEFAULT_OG = `${BASE_URL}/og-default.png`; // change to your default OG

// 1) Route params type (Promise is preserved)
interface RouteParams {
  params: Promise<{ slug: string }>;
}

// 2) Data & SEO typing
type NonMotorSeo = {
  title: string;
  subheading?: string;
  icon?: React.ReactNode;
  hero?: any;
  plans?: any;
  keyBenefits?: any;
  faq?: any;
  resources?: any;

  // SEO fields:
  metaTitle?: string;
  metaDescription?: string;
  canonical?: string;
  ogImage?: string;
};

// 3) Generate per-slug metadata (await params)
export async function generateMetadata(
  { params }: RouteParams
): Promise<Metadata> {
  const { slug } = await params; // ✅ await the promise
  const plan = nonMotorPages[slug as keyof typeof nonMotorPages] as NonMotorSeo | undefined;

  if (!plan) {
    return {
      title: "Page Not Found | Solis Insurify",
      description: "The page you are looking for does not exist.",
      robots: { index: false, follow: false },
    };
  }

  const title = plan.metaTitle || `${plan.title} | Solis Insurify`;
  const description = plan.metaDescription || plan.subheading || "";
  const canonical = plan.canonical || `${BASE_URL}/${slug}`;
  const ogImage = plan.ogImage || DEFAULT_OG;

  return {
    title,
    description,
    alternates: { canonical },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: "Solis Insurify",
      images: [{ url: ogImage, width: 1200, height: 630, alt: "Solis Insurify" }],
    },
  };
}

// 4) Page component (mark async and await params)
export default async function NonMotorPlanPage(
  { params }: RouteParams
) {
  const { slug } = await params; // ✅ await the promise
  const plan = nonMotorPages[slug as keyof typeof nonMotorPages] as NonMotorSeo | undefined;
  if (!plan) return notFound();

  const canonical = plan.canonical || `${BASE_URL}/${slug}`;
  const titleForSchema = plan.metaTitle || plan.title;
  const descriptionForSchema = plan.metaDescription || plan.subheading || "";

  return (
    <main className="mt-14">
      <Layout>
        {/* <h1 className="text-3xl font-bold text-center my-6">{plan.title}</h1> */}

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

        {/* 5) JSON-LD */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebPage",
              name: titleForSchema,
              url: canonical,
              description: descriptionForSchema,
              mainEntity: {
                "@type": "Organization",
                name: "Solis Insurify",
                url: BASE_URL,
                logo: `${BASE_URL}/logo.png`, // update path
                sameAs: [
                  "https://www.facebook.com/solisinsurify",
                  "https://www.instagram.com/solisinsurify",
                  "https://www.linkedin.com/company/solis-insurify",
                  "https://x.com/SolisInsurify",
                ],
              },
            }),
          }}
        />
        <ScrollToTop />
      </Layout>
    </main>
  );
}

// 6) Static params
export function generateStaticParams() {
  return Object.keys(nonMotorPages).map((slug) => ({ slug }));
}