import Layout from '@/components/layouts/Layout';
import Image from 'next/image';
import Link from 'next/link';
import type { Metadata } from 'next';
import Script from 'next/script';

interface Blog {
    id: string;
    slug: string;
    title: string;
    author?: string;
    category?: string;
    coverImages?: string[];
    coverImageAlts?: string[];
    publishedDate: string;
    content: string;
    metaTitle?: string;
    metaDescription?: string;
    canonicalUrl?: string;
    metaRobots?: string;
}

interface BlogDetailPageProps {
    params: Promise<{ slug: string }>;
}

// ✅ Dynamic SEO meta tags
export async function generateMetadata(
    { params }: BlogDetailPageProps
): Promise<Metadata> {
    const { slug } = await params; // ✅ await the promise

    const allBlogsRes = await fetch(
        'https://agent-backend.solisinsurify.com/website/blogs',
        { cache: 'no-store' }
    );

    const allBlogs: Blog[] = await allBlogsRes.json();
    const blog = allBlogs.find((b) => b.slug === slug);

    if (!blog) {
        return {
            title: 'Blog not found | Solis Insurify',
            description: 'The blog you are looking for does not exist.',
            robots: { index: false, follow: false },
        };
    }

    return {
        title: blog.metaTitle || blog.title,
        description: blog.metaDescription || '',
        alternates: {
            canonical:
                blog.canonicalUrl?.replace(/<[^>]+>/g, '') ||
                `https://www.solisinsurify.com/blog/${blog.slug}`,
        },
        robots: blog.metaRobots
            ? {
                index: blog.metaRobots.includes('index'),
                follow: blog.metaRobots.includes('follow'),
            }
            : { index: true, follow: true },
        openGraph: {
            title: blog.metaTitle || blog.title,
            description: blog.metaDescription || '',
            url: `https://www.solisinsurify.com/blog/${blog.slug}`,
            type: 'article',
            images: blog.coverImages?.map((img) => ({
                url: img,
                alt: blog.coverImageAlts?.[0] || blog.title,
            })),
        },
    };
}

export default async function BlogDetailPage({ params }: BlogDetailPageProps) {
    const { slug } = await params; // ✅ await the promise

    const allBlogsRes = await fetch(
        'https://agent-backend.solisinsurify.com/website/blogs',
        { cache: 'no-store' }
    );

    const allBlogs: Blog[] = await allBlogsRes.json();
    const blog = allBlogs.find((b) => b.slug === slug);
    const recentBlogs = allBlogs.filter((b) => b.slug !== slug).slice(0, 3);

    if (!blog) {
        return (
            <div className="text-center py-20 text-red-600">Blog not found</div>
        );
    }

    // ✅ JSON-LD schema for BlogPosting
    const schemaData = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: blog.metaTitle || blog.title,
        description: blog.metaDescription || '',
        datePublished: blog.publishedDate,
        dateModified: new Date().toISOString(),
        author: {
            '@type': 'Person',
            name: blog.author || 'Unknown',
        },
        publisher: {
            '@type': 'Organization',
            name: 'Solis Insurify',
            logo: {
                '@type': 'ImageObject',
                url: 'https://www.solisinsurify.com/logo.png',
            },
        },
        mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `https://www.solisinsurify.com/blog/${blog.slug}`,
        },
        image: blog.coverImages?.[0] || '',
    };

    return (
        <>
            {/* Inject Schema in head */}
            <Script
                id="blog-schema"
                type="application/ld+json"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
            />
            <Layout>
                <div className="bg-white mt-30 text-gray-800">
                    {/* Breadcrumb, Title, Meta Info */}
                    <div className="max-w-7xl mx-auto px-10 pt-10 pb-6">
                        <div className="text-sm text-gray-600 mb-2">
                            <Link href="/" className="hover:underline hover:text-gray-800">
                                Home
                            </Link>
                            <span className="mx-1">/</span>
                            <Link href="/blog" className="hover:underline hover:text-gray-800">
                                All Blogs
                            </Link>
                            <span className="mx-1">/</span>
                            <span className="text-gray-500">{blog.category || 'General'}</span>
                        </div>

                        <h1 className="text-4xl md:text-4xl font-regular mb-4 text-gray-900">
                            {blog.title}
                        </h1>

                        <div className="flex items-center gap-2 text-sm text-gray-600">
                            <span className="font-regular">{blog.author || 'Unknown'}</span>
                            <span>•</span>
                            <span>
                                {new Date(blog.publishedDate).toLocaleDateString('en-US', {
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric',
                                })}
                            </span>
                        </div>
                    </div>

                    {/* Full-width banner image */}
                    {blog.coverImages?.length ? (
                        <div className="lg:w-[80%] md:w-[80%] w-full lg:p-0 p-4 mx-auto h-auto">
                            <Image
                                src={blog.coverImages[0]}
                                alt={blog.coverImageAlts?.[0] || blog.title}
                                width={500}
                                height={414}
                                className="w-full object-cover max-h-[400px] rounded-lg"
                                priority
                            />
                        </div>
                    ) : null}

                    {/* Blog Layout Section */}
                    <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col lg:flex-row gap-10">
                        {/* Sidebar */}
                        <aside className="order-2 lg:order-1 w-full lg:w-1/3 space-y-10">
                            <div>
                                <h3 className="text-lg font-regular mb-4 text-gray-900">
                                    Other recent blogs
                                </h3>
                                <ul className="space-y-6">
                                    {recentBlogs.map((b) => (
                                        <li key={b.slug} className="flex gap-4">
                                            <div className="w-20 h-20 relative flex-shrink-0">
                                                <Image
                                                    src={b.coverImages?.[0] || '/images/default-blog.png'}
                                                    alt={b.coverImageAlts?.[0] || b.title}
                                                    fill
                                                    className="rounded object-cover"
                                                />
                                            </div>
                                            <div className="flex-1 text-gray-700">
                                                <Link href={`/blog/${b.slug}`}>
                                                    <p className="font-[18px] hover:underline leading-snug text-gray-800 line-clamp-2">
                                                        {b.title}
                                                    </p>
                                                </Link>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    By {b.author || 'Unknown'}
                                                    <br />
                                                    {new Date(b.publishedDate).toLocaleDateString(
                                                        'en-US',
                                                        {
                                                            month: 'long',
                                                            day: 'numeric',
                                                            year: 'numeric',
                                                        }
                                                    )}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </aside>

                        {/* Main Content */}
                        <article
                            className="order-1 lg:order-2 w-full lg:w-2/3 
             max-h-[80vh] overflow-y-auto pr-4
             prose prose-gray max-w-none text-gray-700
             leading-relaxed
             prose-headings:font-bold prose-headings:text-gray-900
             prose-strong:font-bold prose-strong:text-gray-900
             [&>p]:mb-4
             [&>ul]:mb-4 [&>ul]:list-disc [&>ul]:pl-6
             [&>ol]:mb-4 [&>ol]:list-decimal [&>ol]:pl-6
             [&>li]:mb-2
             [scrollbar-width:none]             /* Firefox */
             [-ms-overflow-style:none]          /* IE/Edge */
             [&::-webkit-scrollbar]:hidden"     /* Chrome/Safari */
                            dangerouslySetInnerHTML={{ __html: blog.content }}
                        />


                    </div>
                </div>
            </Layout>
        </>
    );
}