import { notFound } from 'next/navigation';
import Layout from '@/components/layouts/Layout';
import PlansSection from '../../../components/PlansSection';
import groupPlansData from '@/data/groupPlanData';
import ScrollToTop from '@/components/ScrollToTop';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function GroupPlanPage({ params }: Props) {
    const { id } = await params;
    const plan = groupPlansData[id];
    if (!plan) return notFound();

    return (
        <main className='mt-14'>
            <Layout>
                {/* <h1 className="text-3xl font-bold text-center my-6">{plan.title}</h1> */}
                <PlansSection
                    title={plan.title}
                    icon={plan.icon}
                    breadcrumbs={[
                        { label: 'Home', href: '/' },
                        { label: 'Group Insurance', href: '/group-insurance' },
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
            <ScrollToTop/>
        </main>
    );
}

export async function generateStaticParams() {
    return Object.keys(groupPlansData).map(slug => ({ slug }));
}