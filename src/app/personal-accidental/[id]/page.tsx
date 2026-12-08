import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Layout from '@/components/layouts/Layout';
import PlansSection from '@/components/PlansSection';
import JsonLd from '@/components/seo/JsonLd';
import { buildMetadata, planDescription } from '@/lib/seo';
import { breadcrumbSchema, serviceSchema, faqSchema, webPageSchema } from '@/lib/schema';
import { personalAccidentialPlan } from '@/data/personalAccidentialData';

interface Props {
  params: Promise<{ id: string }>;
}

// Pre-render every plan page for the static export.
export function generateStaticParams() {
  return Object.keys(personalAccidentialPlan).map((id) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const plan = personalAccidentialPlan[id];
  if (!plan) return {};

  return buildMetadata({
    title: `${plan.title} | Personal Accident Insurance`,
    description: planDescription(plan.title, plan.hero?.subtitle, plan.subheading),
    path: `/personal-accidental/${id}`,
  });
}

export default async function PersonalAccidentPlanPage({ params }: Props) {
  const { id } = await params;
  const plan = personalAccidentialPlan[id];
  if (!plan) return notFound();

  const path = `/personal-accidental/${id}`;
  const description = planDescription(plan.title, plan.hero?.subtitle, plan.subheading);

  return (
    <>
      <JsonLd
        data={[
          webPageSchema({ type: 'WebPage', name: plan.title, description, path }),
          breadcrumbSchema([
            { name: "Personal Accident Insurance", path: "/personal-accidental" },
            { name: plan.title, path: `/personal-accidental/${id}` },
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
              { label: 'Personal Accident Insurance', href: '/personal-accidental' },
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
