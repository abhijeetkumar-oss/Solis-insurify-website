'use client';
import Image from 'next/image';
import Link from 'next/link';

interface Blog {
  id?: string | number;
  slug: string;
  title: string;
  author?: string;
  coverImages?: string[];
  coverImageAlts?: string[];
  publishedDate?: string;
  sortContent?: string;
  content?: string;
}

interface HeroSectionProps {
  blog: Blog | null;
}

// 🔹 Utility to strip HTML
function stripHtml(html: string = ''): string {
  return html
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, '')
    .replace(/<\/?[^>]+(>|$)/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

// 🔹 Utility to truncate text
function truncate(text: string = '', max: number = 300): string {
  if (text.length <= max) return text;
  return text.slice(0, max).replace(/\s+\S*$/, '') + '…';
}

export default function HeroSection({ blog }: HeroSectionProps) {
  if (!blog) return null;

  // ✅ Use coverImages array (first image) & fallback
  const image: string = blog.coverImages?.[0] || '/fallback.jpg';
  const imageAlt: string = blog.coverImageAlts?.[0] || blog.title;

  // ✅ Create teaser text (200 chars max)
  const teaser: string = truncate(
    stripHtml(blog.sortContent || blog.content || ''),
    300
  );

  // ✅ Format published date
  const publishedDate: string = blog.publishedDate
    ? new Date(blog.publishedDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : '';

  return (
    <section className="bg-white pl-2 pt-10 pb-10 mt-30">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto mb-4 text-sm text-gray-600 pl-4 ">
        <Link href="/" className="hover:underline hover:text-yellow-400">
          Home
        </Link>
        <span className="mx-1">/</span>
        <span className="text-gray-500">Blog</span>
      </div>

      {/* Heading */}
      <div className="max-w-7xl mx-auto text-4xl md:text-5xl font-regular mb-12 pl-4 text-gray-800">
        Blogs
      </div>

      {/* Blog Highlight */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start gap-10 p-4 rounded">
        {/* Blog Image */}
        <div className="w-full md:w-[460px]">
          <Image
            src={image}
            alt={imageAlt}
            width={460}
            height={300}
            className="rounded-lg w-full h-auto object-cover"
          />
        </div>

        {/* Blog Content */}
        <div className="flex-1">
          <div className="text-sm text-gray-500 mb-2 flex items-center gap-2">
            <span className="font-medium">By {blog.author || 'Unknown'}</span>
            <span className="text-gray-400">•</span>
            <span>{publishedDate}</span>
          </div>

          {/* h2 — the listing page owns its single H1 */}
          <h2 className="text-2xl md:text-3xl font-regular mb-4 text-gray-800">
            {blog.title}
          </h2>

          {/* ✅ Plain text teaser (max 200 chars) */}
          <p className="text-gray-700 mb-6 leading-relaxed">{teaser}</p>

          <Link
            href={`/blog/post?slug=${blog.slug}`}
            className="inline-block border border-gray-800 px-5 py-2 rounded hover:bg-gray-200 transition text-gray-700"
          >
            Read More
          </Link>
        </div>
      </div>
    </section>
  );
}
