import { notFound } from 'next/navigation';
import PlansSection from '../../../components/PlansSection';
import { plansData } from '../../../data/lifePlansData';
import Layout from '@/components/layouts/Layout';

type Props = { params: { id: string } };

export default function LifePlanPage({ params }: Props) {
  const { id } = params;         // Will be 'term-plan', 'ulip', etc.
  const plan = plansData[id];
  console.log("params.id =", params.id);
  console.log("plansData keys =", Object.keys(plansData));
  console.log("Selected plan =", plansData[params.id]);


  if (!plan) return notFound();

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