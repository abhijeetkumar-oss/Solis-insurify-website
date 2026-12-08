'use client';
import Image from 'next/image';
import Link from 'next/link';

interface Blog {
  slug: string;
  title: string;
  author?: string;
  coverImages?: string[];
  coverImageAlts?: string[];
  excerpt?: string;
  content?: string;
  publishedDate: string;
  sortContent?: string;
}

interface BlogCardProps {
  blog: Blog;
}

export default function BlogCard({ blog }: BlogCardProps) {
  if (!blog || !blog.slug) return null;

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition overflow-hidden">
      <div className="relative w-full aspect-[9/3.2] rounded-lg">
        <Image
          src={blog.coverImages?.[0] || '/fallback.jpg'}
          alt={blog.coverImageAlts?.[0] || blog.title}
          fill
          className="object-contain"
        />
      </div>

      <div className="p-4">
        <h3 className="text-[24px] font-regular text-gray-900 mb-2 line-clamp-2">
          {blog.title}
        </h3>

        <p
          className="text-gray-600 text-sm mb-4 line-clamp-3"
          dangerouslySetInnerHTML={{
            __html:
              blog.sortContent ||
              (blog.content ? blog.content.slice(0, 150) + '...' : ''),
          }}
        />

        <div className="text-sm text-gray-500 mb-4">
          By {blog.author || 'Unknown'} &nbsp;&bull;&nbsp;{' '}
          {new Date(blog.publishedDate).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </div>

        <Link
          href={`/blog/post?slug=${blog.slug}`}
          className="inline-block text-sm border border-gray-700 px-4 py-1.5 rounded hover:bg-gray-800 hover:text-white transition text-gray-600"
        >
          Read More
        </Link>
      </div>
    </div>
  );
}