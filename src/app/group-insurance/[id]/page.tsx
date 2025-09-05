import Script from 'next/script';
import { notFound } from 'next/navigation';
import Layout from '@/components/layouts/Layout';
import PlansSection from '../../../components/PlansSection';
import groupPlansData from '@/data/groupPlanData';
import ScrollToTop from '@/components/ScrollToTop';

interface Props {
    params: Promise<{ id: string }>;
}

// 🔹 Fetch SEO data for a given slug
async function getSeoData(slug: string) {
    const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}solis-seos?filters[slug][$eq]=${slug}&populate=seo.shareImage`,
        { cache: "no-store" }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.data[0]?.seo?.[0] || null;
}

// 🔹 Next.js Metadata for SEO
export async function generateMetadata({ params }: Props) {
    const { id } = await params;
    const seo = await getSeoData(id);

    return {
        title: seo?.metaTitle,
        description: seo?.metaDescription,
        openGraph: {
            title: seo?.metaTitle,
            description: seo?.metaDescription,
        },
        alternates: {
            canonical:
                seo?.canonicalUrl,
        },
        robots: seo?.metaRobots || "index, follow",
    };
}

export default async function GroupPlanPage({ params }: Props) {
    const { id } = await params;
    const plan = groupPlansData[id];
    if (!plan) return notFound();
    const seo = await getSeoData(id);

    return (
        <>
            {seo?.schemaTag && (
                <Script
                    id={`schema-${id}`}
                    type="application/ld+json"
                    strategy="beforeInteractive"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(seo.schemaTag),
                    }}
                />
            )}
            <main className='mt-14'>
                <Layout>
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
            </main>
        </>
    );
}

export async function generateStaticParams() {
    return Object.keys(groupPlansData).map(slug => ({ slug }));
}