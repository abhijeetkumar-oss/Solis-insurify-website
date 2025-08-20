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
    <main>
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