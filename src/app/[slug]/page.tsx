import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Layout from "@/components/layouts/Layout";
import PlansSection from "@/components/PlansSection";
import { nonMotorPages } from "@/data/nonMotorData";

// 1) Route params type (NOT a Promise)
interface RouteParams {
  params: { slug: string };
}

// 2) Optionally define the shape of SEO fields on your data
type NonMotorSeo = {
  title: string;
  subheading?: string;
  icon?: React.ReactNode;
  hero?: any; // replace with your actual type
  plans?: any;
  keyBenefits?: any;
  faq?: any;
  resources?: any;

  // SEO fields:
  metaTitle?: string;
  metaDescription?: string;
  canonical?: string;
  ogImage?: string; // optional override for OG image
};

// 3) Generate per-slug metadata
export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const plan = nonMotorPages[params.slug as keyof typeof nonMotorPages] as NonMotorSeo | undefined;

  if (!plan) {
    return {
      title: "Page Not Found | Solis Insurify",
      description: "The page you are looking for does not exist.",
      robots: { index: false, follow: false },
    };
  }

  const title = plan.metaTitle || `${plan.title} | Solis Insurify`;
  const description = plan.metaDescription || plan.subheading || "";
  const canonical = plan.canonical || `https://www.ourdomain.com/${params.slug}`;
  const ogImage = plan.ogImage || "https://www.domain.com/path-to-logo.png"; // replace with your default OG image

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

// 4) The page component (no need for async/await here)
export default function NonMotorPlanPage({ params }: RouteParams) {
  const plan = nonMotorPages[params.slug as keyof typeof nonMotorPages] as NonMotorSeo | undefined;
  if (!plan) return notFound();

  const canonical = plan.canonical || `https://www.solisinsurify.com/${params.slug}`;
  const titleForSchema = plan.metaTitle || plan.title;
  const descriptionForSchema = plan.metaDescription || plan.subheading || "";

  return (
    <main>
      <Layout>
        <h1 className="text-3xl font-bold text-center my-6">{plan.title}</h1>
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

        {/* 5) JSON-LD (typed correctly in TSX) */}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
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
                url: "https://www.ourdomain.com",
                logo: "https://www.domain.com/path-to-logo.png",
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
      </Layout>
    </main>
  );
}

// 6) Static params
export function generateStaticParams() {
  return Object.keys(nonMotorPages).map((slug) => ({ slug }));
}