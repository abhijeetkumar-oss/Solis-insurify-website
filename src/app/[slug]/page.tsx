import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Layout from '@/components/layouts/Layout';
import PlansSection from '@/components/PlansSection';
import JsonLd from '@/components/seo/JsonLd';
import { buildMetadata, planDescription } from '@/lib/seo';
import { breadcrumbSchema, serviceSchema, faqSchema, webPageSchema } from '@/lib/schema';
import { nonMotorPages } from '@/data/nonMotorData';

interface Props {
  params: Promise<{ slug: string }>;
}

// Pre-render every plan page for the static export.
export function generateStaticParams() {
  return Object.keys(nonMotorPages).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const plan = nonMotorPages[slug as keyof typeof nonMotorPages];
  if (!plan) return {};

  return buildMetadata({
    title: `${plan.title}`,
    description: planDescription(plan.title, plan.hero?.subtitle, plan.subheading),
    path: `/${slug}`,
  });
}

export default async function NonMotorPlanPage({ params }: Props) {
  const { slug } = await params;
  const plan = nonMotorPages[slug as keyof typeof nonMotorPages];
  if (!plan) return notFound();

  const path = `/${slug}`;
  const description = planDescription(plan.title, plan.hero?.subtitle, plan.subheading);

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ type: 'WebPage', name: plan.title, description, path }),
          breadcrumbSchema([{ name: plan.title, path: `/${slug}` }]),
          serviceSchema({
            name: plan.title,
            description,
            path,
            serviceType: plan.title,
          }),
          faqSchema(plan.faq ?? [], path),
        ]}
      />
      <main className="mt-14">
        <Layout>
          <PlansSection
            title={plan.title}
            icon={plan.icon}
            breadcrumbs={[
              { label: 'Home', href: '/' },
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
