'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import Script from 'next/script';
import Layout from '@/components/layouts/Layout';
import { fetchAllBlogs, type Blog } from '@/lib/blogs';

export default function BlogPostClient() {
    const searchParams = useSearchParams();
    const slug = searchParams.get('slug');

    const [allBlogs, setAllBlogs] = useState<Blog[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;
        (async () => {
            // Remote + in-repo posts; never throws.
            const data = await fetchAllBlogs();
            if (active) {
                setAllBlogs(data);
                setLoading(false);
            }
        })();
        return () => {
            active = false;
        };
    }, []);

    if (loading) {
        return <div className="text-center py-20 text-gray-500">Loading…</div>;
    }

    const blog = allBlogs.find((b) => b.slug === slug);
    const recentBlogs = allBlogs.filter((b) => b.slug !== slug).slice(0, 3);

    if (!blog) {
        return <div className="text-center py-20 text-red-600">Blog not found</div>;
    }

    // JSON-LD schema — custom if enabled, otherwise a default BlogPosting.
    let schemaData: Record<string, unknown> | null = null;
    const isCustomSchemaEnabled =
        blog.enableCustomSchema === true || blog.enableCustomSchema === 'true';

    if (isCustomSchemaEnabled) {
        if (blog.schema) {
            try {
                schemaData =
                    typeof blog.schema === 'string' ? JSON.parse(blog.schema) : blog.schema;
            } catch (e) {
                console.error('Failed to parse blog.schema:', e);
            }
        }
        if (!schemaData && blog.customSchema) {
            try {
                schemaData =
                    typeof blog.customSchema === 'string'
                        ? JSON.parse(blog.customSchema)
                        : blog.customSchema;
            } catch (e) {
                console.error('Failed to parse customSchema:', e);
            }
        }
    }

    if (!schemaData) {
        schemaData = {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: blog.metaTitle || blog.title,
            description: blog.metaDescription || '',
            datePublished: blog.publishedDate,
            dateModified: new Date().toISOString(),
            author: { '@type': 'Person', name: blog.author || 'Unknown' },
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
                '@id': `https://www.solisinsurify.com/blog/post?slug=${blog.slug}`,
            },
            image: blog.coverImages?.[0] || '',
        };
    }

    return (
        <>
            {/* Inject Schema */}
            <Script
                id="blog-schema"
                type="application/ld+json"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
            />
            {/* Per-post title/description (client-set; the static HTML head can't be
                pre-rendered for query-param pages). */}
            <title>{blog.metaTitle || blog.title}</title>
            <meta name="description" content={blog.metaDescription || ''} />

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
                            {blog.coverImageCaption ? (
                                <p
                                    className="mt-2 text-center text-sm italic text-gray-600 [&_a]:underline [&_a]:text-blue-900"
                                    dangerouslySetInnerHTML={{ __html: blog.coverImageCaption }}
                                />
                            ) : null}
                        </div>
                    ) : null}

                    {/* Blog Layout Section */}
                    <div className="max-w-7xl mx-auto px-4 py-12 flex flex-col lg:flex-row gap-10">
                        {/* Sidebar */}
                        {recentBlogs.length > 0 && (
                        <aside className="order-2 lg:order-1 w-full lg:w-1/3 space-y-10">
                            <div>
                                <h3 className="text-lg font-regular mb-4 text-gray-900">
                                    Other recent blogs
                                </h3>
                                <ul className="space-y-6">
                                    {recentBlogs.map((b) => (
                                        <li key={b.slug} className="flex gap-4">
                                            <div className="relative w-32 aspect-video overflow-hidden rounded-lg bg-white h-[100%]">
                                                <Image
                                                    src={b.coverImages?.[0] || '/images/default-blog.png'}
                                                    alt={b.coverImageAlts?.[0] || b.title}
                                                    fill
                                                    className="rounded object-contain"
                                                />
                                            </div>

                                            <div className="flex-1 text-gray-700">
                                                <Link href={`/blog/post?slug=${b.slug}`}>
                                                    <p className="font-[18px] hover:underline leading-snug text-gray-800 line-clamp-2">
                                                        {b.title}
                                                    </p>
                                                </Link>
                                                <p className="text-sm text-gray-500 mt-1">
                                                    By {b.author || 'Unknown'}
                                                    <br />
                                                    {new Date(b.publishedDate).toLocaleDateString('en-US', {
                                                        month: 'long',
                                                        day: 'numeric',
                                                        year: 'numeric',
                                                    })}
                                                </p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </aside>
                        )}

                        {/* Main Content */}
                        <article
                            className={`order-1 lg:order-2 w-full ${recentBlogs.length > 0 ? 'lg:w-2/3 lg:max-h-[80vh] lg:overflow-y-auto' : 'lg:w-4/5 lg:mx-auto'}
             pr-4
             max-w-none
             leading-relaxed
             [&>*]:mb-4
             [&>p]:mb-4
             [&>div]:mb-4
             [&>h1]:mt-6 [&>h1]:mb-4 [&>h1]:text-3xl [&>h1]:font-semibold [&>h1]:text-gray-900
             [&>h2]:mt-8 [&>h2]:mb-4 [&>h2]:text-2xl [&>h2]:font-semibold [&>h2]:text-gray-900
             [&>h3]:mt-6 [&>h3]:mb-3 [&>h3]:text-xl [&>h3]:font-semibold [&>h3]:text-gray-900
             [&>h4]:mt-4 [&>h4]:mb-3 [&>h4]:text-lg [&>h4]:font-semibold [&>h4]:text-gray-900
             [&_blockquote]:border-l-4 [&_blockquote]:border-blue-900 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-gray-700 [&_blockquote]:my-4
             [&_a]:text-blue-900 [&_a]:underline
             [&_hr]:my-8 [&_hr]:border-gray-200
             [&>h5]:mt-4 [&>h5]:mb-2
             [&>h6]:mt-4 [&>h6]:mb-2
             [&>ul]:mb-4 [&>ul]:list-disc [&>ul]:pl-6
             [&>ol]:mb-4 [&>ol]:list-decimal [&>ol]:pl-6
             [&>li]:mb-2
             [&_img]:my-4 [&_img]:max-w-full [&_img]:h-auto
             [&_br]:block [&_br]:my-2
             [&_strong]:font-bold
             [&_em]:italic
             [&_u]:underline
             [scrollbar-width:none]
             [-ms-overflow-style:none]
             [&::-webkit-scrollbar]:hidden
             overflow-x-auto
             [&_table]:w-full
             [&_table]:table
             [&_table]:border-collapse
             [&_table]:border
             [&_table]:border-[#ED7D31]
             [&_table]:my-4
             [&_th]:border
             [&_th]:border-[#ED7D31]
             [&_th]:bg-[#ED7D31]
             [&_th]:text-white
             [&_th]:p-3
             [&_th]:text-left
             [&_th]:font-bold
             [&_td]:border
             [&_td]:border-[#F4B083]
             [&_td]:p-3
             [&_td:first-child]:font-semibold
             [&_tbody_tr:nth-child(odd)]:bg-[#FBE4D5]`}
                            dangerouslySetInnerHTML={{ __html: blog.content }}
                        />
                    </div>
                </div>
            </Layout>
        </>
    );
}
