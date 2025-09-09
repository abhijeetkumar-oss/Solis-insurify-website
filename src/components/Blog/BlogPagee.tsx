'use client';
import { useState, useEffect } from 'react';
import BlogCard from '@/components/Blog/BlogCard';
import HeroSection from '../Blog/HeroSection';

interface Blog {
  id?: string;
  slug: string;
  title: string;
  author?: string;
  category?: string;
  coverImages?: string[];
  coverImageAlts?: string[];
  publishedDate: string;
  sortContent?: string;
  content?: string;
}

export default function BlogPagee() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'Latest' | 'Oldest'>('Latest');
  const [visibleCount, setVisibleCount] = useState<number>(6);

  useEffect(() => {
    fetch('https://agent-backend.solisinsurify.com/website/blogs')
      .then(res => res.json())
      .then((data: any[]) => {
        // 🔹 Normalize response into Blog[]
        const mapped: Blog[] = data.map(blog => ({
          id: blog.id,
          slug: blog.slug,
          title: blog.title,
          author: blog.author,
          category: blog.category,
          coverImages: blog.coverImages,
          coverImageAlts: blog.coverImageAlts,
          publishedDate: blog.publishedDate,
          sortContent: blog.sortContent,
          content: blog.content,
        }));

        // 🔹 Sort latest first by default
        const sorted = mapped.sort(
          (a, b) =>
            new Date(b.publishedDate).getTime() -
            new Date(a.publishedDate).getTime()
        );
        setBlogs(sorted);
      })
      .catch(err => console.error('Blog fetch error:', err));
  }, []);

  // 🔹 Build category list
  const allCategories: string[] = [
    'All',
    ...new Set(blogs.map(b => b.category).filter((c): c is string => Boolean(c))),
  ];

  // 🔹 Apply filter & sort
  const filteredBlogs = blogs
    .filter(blog => (activeFilter === 'All' ? true : blog.category === activeFilter))
    .sort((a, b) => {
      if (sortBy === 'Latest')
        return new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime();
      if (sortBy === 'Oldest')
        return new Date(a.publishedDate).getTime() - new Date(b.publishedDate).getTime();
      return 0;
    });

  const displayedBlogs = filteredBlogs.slice(0, visibleCount);
  const latestBlog = blogs[0];

  return (
    <>
      {/* 👉 Hero Section with Latest Blog */}
      {latestBlog && <HeroSection blog={latestBlog} />}

      {/* 👉 Blog Filter, Sort, and Grid */}
      <section className="max-w-7xl mx-auto px-4 py-20 pt-5">
        {/* Filter and Sort */}
        <div className="flex flex-wrap items-center justify-between mb-12 gap-4">
          <div className="flex flex-wrap gap-2">
            {allCategories.map(filter => (
              <button
                key={filter}
                onClick={() => {
                  setActiveFilter(filter);
                  setVisibleCount(6); // reset count on filter
                }}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition ${
                  activeFilter === filter
                    ? 'bg-blue-900 text-white'
                    : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div>
            <label className="text-sm text-gray-600 mr-2">Sort by:</label>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as 'Latest' | 'Oldest')}
              className="border rounded px-3 py-1.5 text-sm text-gray-700"
            >
              <option value="Latest">Latest</option>
              <option value="Oldest">Oldest</option>
            </select>
          </div>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedBlogs.map(blog => (
            <BlogCard key={blog.id || blog.slug} blog={blog} />
          ))}
        </div>

        {/* Load More Button */}
        {visibleCount < filteredBlogs.length && (
          <div className="flex justify-center mt-12">
            <button
              onClick={() => setVisibleCount(prev => prev + 6)}
              className="inline-block text-gray-600 hover:text-gray-800 px-6 py-2 rounded border border-gray-300 hover:border-gray-400 transition"
            >
              Load More
            </button>
          </div>
        )}
      </section>
    </>
  );
}