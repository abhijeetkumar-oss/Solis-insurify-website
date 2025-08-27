import { notFound } from 'next/navigation';
import PlansSection from '../../../components/PlansSection';
import { travelPlansData } from '@/data/travelPlanData';
import Layout from '@/components/layouts/Layout';
import ScrollToTop from '@/components/ScrollToTop';

// Explicitly define params as a Promise
interface Props {
  params: Promise<{ id: string }>;
}

export default async function TravelPlanPage({ params }: Props) {
  const { id } = await params;

  const plan = travelPlansData[id];
  if (!plan) return notFound();

  // (Optional) server logs for debugging
  // console.log("params.id =", id);
  // console.log("plansData keys =", Object.keys(plansData));
  // console.log("Selected plan =", plan);

  return (
    <main className="mt-14">
      <Layout>
        {/* <h1 className="text-3xl font-bold text-center my-6">{plan.title}</h1> */}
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
         <ScrollToTop/>
      </Layout>
    </main>
  );
}