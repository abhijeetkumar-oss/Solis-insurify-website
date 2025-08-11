import { notFound } from 'next/navigation';
import PlansSection from '../../../components/PlansSection';
import { plansData } from '../../../data/lifePlansData';
import Layout from '@/components/layouts/Layout';

type Props = {
  // Next.js 15: params is a Promise
  params: Promise<{ id: string }>;
  // (optional) include this if you plan to read query strings
  // searchParams?: Promise<Record<string, string | string[] | undefined>>;
};

export default async function LifePlanPage({ params }: Props) {
  const { id } = await params; // ⬅️ await the promise

  const plan = plansData[id];
  // Safe-guard for unknown ids
  if (!plan) return notFound();

  // (Optional) server logs for debugging
  // console.log("params.id =", id);
  // console.log("plansData keys =", Object.keys(plansData));
  // console.log("Selected plan =", plan);

  return (
    <main>
      <Layout>
        <h1 className="text-3xl font-bold text-center my-6">{plan.title}</h1>
        <PlansSection
          title={plan.title}
          icon={plan.icon}
          breadcrumbs={[
            { label: 'Home', href: '/' },
            { label: 'Life Insurance', href: '/lifeinsurance' },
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
  );
}