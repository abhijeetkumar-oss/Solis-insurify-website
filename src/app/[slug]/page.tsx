import { notFound } from "next/navigation";
import Layout from "@/components/layouts/Layout";
import { nonMotorPages } from "@/data/nonMotorData";
import PlansSection from "@/components/PlansSection";

type PageProps = { params: { slug: string } };

export default function Page({ params }: PageProps) {
    const { slug } = params;

    const plan = nonMotorPages[slug as keyof typeof nonMotorPages];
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

export function generateStaticParams() {
    return Object.keys(nonMotorPages).map((slug) => ({ slug }));
}
