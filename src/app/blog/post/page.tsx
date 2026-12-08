import { Suspense } from 'react';
import type { Metadata } from 'next';
import BlogPostClient from '@/components/Blog/BlogPostClient';

// Every post shares this one URL (`?slug=...`), so there is nothing unique for
// Google to index here — keep it out of the index and send crawlers to /blog/.
export const metadata: Metadata = {
    title: 'Blog Post',
    description:
        'Read this article from the Solis Insurify blog. Browse every insurance guide and update at solisinsurify.com/blog.',
    robots: { index: false, follow: true },
    alternates: { canonical: 'https://www.solisinsurify.com/blog/' },
};

// Static page that renders a blog post client-side from `?slug=...`.
// Content loads live from the backend in the browser, so no server/build-time
// data is required (works on static hosting; new posts appear automatically).
export default function BlogPostPage() {
    return (
        <Suspense fallback={<div className="text-center py-20 text-gray-500">Loading…</div>}>
            <BlogPostClient />
        </Suspense>
    );
}
