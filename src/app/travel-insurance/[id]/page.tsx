import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Layout from '@/components/layouts/Layout';
import PlansSection from '@/components/PlansSection';
import JsonLd from '@/components/seo/JsonLd';
import { buildMetadata, planDescription } from '@/lib/seo';
import { breadcrumbSchema, serviceSchema, faqSchema, webPageSchema } from '@/lib/schema';
import { travelPlansData } from '@/data/travelPlanData';

interface Props {
  params: Promise<{ id: string }>;
}

// Pre-render every plan page for the static export.
export function generateStaticParams() {
  return Object.keys(travelPlansData).map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const plan = travelPlansData[id];
  if (!plan) return {};

  return buildMetadata({
    title: `${plan.title} | Travel Insurance`,
    description: planDescription(plan.title, plan.hero?.subtitle, plan.subheading),
    path: `/travel-insurance/${id}`,
  });
}

export default async function TravelPlanPage({ params }: Props) {
  const { id } = await params;
  const plan = travelPlansData[id];
  if (!plan) return notFound();

  const path = `/travel-insurance/${id}`;
  const description = planDescription(plan.title, plan.hero?.subtitle, plan.subheading);

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ type: 'WebPage', name: plan.title, description, path }),
          breadcrumbSchema([
            { name: "Travel Insurance", path: "/travel-insurance" },
            { name: plan.title, path: `/travel-insurance/${id}` },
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
              { label: 'Travel Insurance', href: '/travel-insurance' },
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
