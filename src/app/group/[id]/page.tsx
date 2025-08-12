import { notFound } from 'next/navigation';
import Layout from '@/components/layouts/Layout';
import PlansSection from '../../../components/PlansSection';
import groupPlansData from '@/data/groupPlanData';

interface Props {
  params: Promise<{ id: string }>;
}

export default async function GroupPlanPage({ params }: Props) {
    const { id } = await params;
    const plan = groupPlansData[id];
    if (!plan) return notFound();

    return (
        <main>
            <Layout>
                <PlansSection
                    title={plan.title}
                    icon={plan.icon}
                    breadcrumbs={[
                        { label: 'Home', href: '/' },
                        { label: 'Group Insurance', href: '/group' },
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
    return Object.keys(groupPlansData).map(slug => ({ slug }));
}