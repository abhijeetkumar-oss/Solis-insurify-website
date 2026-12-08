import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Layout from '@/components/layouts/Layout';
import PlansSection from '@/components/PlansSection';
import JsonLd from '@/components/seo/JsonLd';
import { buildMetadata, planDescription } from '@/lib/seo';
import { breadcrumbSchema, serviceSchema, faqSchema, webPageSchema } from '@/lib/schema';
import motorPlansData from '@/data/motorPlansData';

interface Props {
  params: Promise<{ id: string }>;
}

// Pre-render every plan page for the static export.
export function generateStaticParams() {
  return Object.keys(motorPlansData).map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const plan = motorPlansData[id];
  if (!plan) return {};

  return buildMetadata({
    title: `${plan.title} | Motor Insurance`,
    description: planDescription(plan.title, plan.hero?.subtitle, plan.subheading),
    path: `/motor-insurance/${id}`,
  });
}

export default async function MotorPlanPage({ params }: Props) {
  const { id } = await params;
  const plan = motorPlansData[id];
  if (!plan) return notFound();

  const path = `/motor-insurance/${id}`;
  const description = planDescription(plan.title, plan.hero?.subtitle, plan.subheading);

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ type: 'WebPage', name: plan.title, description, path }),
          breadcrumbSchema([
            { name: "Motor Insurance", path: "/motor-insurance" },
            { name: plan.title, path: `/motor-insurance/${id}` },
          ]),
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
              { label: 'Motor Insurance', href: '/motor-insurance' },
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
