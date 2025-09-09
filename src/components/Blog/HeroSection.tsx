'use client';
import Image from 'next/image';
import Link from 'next/link';

interface Blog {
  id?: string | number;
  slug: string;
  title: string;
  author?: string; // 🔹 make optional
  coverImages?: string[];
  coverImageAlts?: string[];
  publishedDate: string;
  sortContent?: string;
}

interface HeroSectionProps {
  blog: Blog | null;
}

export default function HeroSection({ blog }: HeroSectionProps) {
  if (!blog) return null;

  const image = blog.coverImages?.[0] || '/fallback.jpg';
  const imageAlt = blog.coverImageAlts?.[0] || blog.title;
  const publishedDate = blog.publishedDate
    ? new Date(blog.publishedDate).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
    : '';

  return (
    <section className="bg-white pl-2 pt-10 pb-10 mt-30">
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto mb-4 text-sm text-gray-600 pl-4 lg:pl-0">
        <Link href="/" className="hover:underline hover:text-yellow-400">
          Home
        </Link>
        <span className="mx-1">/</span>
        <span className="text-gray-500">Blog</span>
      </div>

      {/* Heading */}
      <div className="max-w-7xl mx-auto text-4xl md:text-5xl font-regular mb-12 pl-4 lg:pl-0 text-gray-800">
        Blogs
      </div>

      {/* Blog Highlight */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start gap-10 p-4 rounded">
        {/* Blog Image */}
        <div className="w-full md:w-[460px] text-gray-700">
          <div className="relative w-full md:w-[460px] h-[300px]">
            <Image
              src={image}
              alt={imageAlt}
              fill
              className="rounded-lg object-cover"
            />
          </div>

        </div>

        {/* Blog Content */}
        <div className="flex-1">
          <div className="text-sm text-gray-500 mb-2 flex items-center gap-2">
            <span className="font-medium">By {blog.author || 'Unknown'}</span>
            <span className="text-gray-400">•</span>
            <span>{publishedDate}</span>
          </div>

          <h1 className="text-2xl md:text-3xl font-regular mb-4 text-gray-800">
            {blog.title}
          </h1>

          {blog.sortContent && (
            <p
              className="text-gray-700 mb-6 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: blog.sortContent }}
            />
          )}

          <Link
            href={`/blog/${blog.slug}`}
            className="inline-block border border-gray-800 px-5 py-2 rounded hover:bg-gray-200 transition text-gray-700"
          >
            Read More
          </Link>
        </div>
      </div>
    </section>
  );
}