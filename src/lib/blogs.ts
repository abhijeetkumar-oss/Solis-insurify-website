import { localBlogs, type Blog } from '@/data/blogs';

export type { Blog };

const BLOGS_URL = 'https://agent-backend.solisinsurify.com/website/blogs';

/**
 * Fetches posts from the blog backend and merges in the posts kept in the repo
 * (`src/data/blogs.ts`). Local posts win on slug collision. The backend being
 * unreachable is not an error — local posts are still returned.
 */
export async function fetchAllBlogs(): Promise<Blog[]> {
  let remote: Blog[] = [];
  try {
    const res = await fetch(BLOGS_URL, { cache: 'no-store' });
    if (res.ok) {
      const data = await res.json();
      if (Array.isArray(data)) remote = data as Blog[];
    }
  } catch {
    // Backend down or DNS unresolved — fall through to local posts only.
  }

  const localSlugs = new Set(localBlogs.map((b) => b.slug));
  const merged = [...localBlogs, ...remote.filter((b) => b?.slug && !localSlugs.has(b.slug))];

  return merged.sort(
    (a, b) => new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
  );
}
