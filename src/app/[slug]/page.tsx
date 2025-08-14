import { notFound } from 'next/navigation';
import Layout from '@/components/layouts/Layout';
import PlansSection from '@/components/PlansSection';
import{nonMotorPages} from '@/data/nonMotorData';

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function NonMotorPlanPage({ params }: Props) {
  const { slug } = await params;
  const plan = nonMotorPages[slug as keyof typeof nonMotorPages];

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
            // { label: 'Non-Motor Insurance', href: '/non-motor' },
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

export async function generateStaticParams() {
  return Object.keys(nonMotorPages).map((slug) => ({ slug }));
}