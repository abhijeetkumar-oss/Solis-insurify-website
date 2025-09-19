import { MetadataRoute } from "next";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Fetch all blogs
  const res = await fetch("https://agent-backend.solisinsurify.com/website/blogs", {
    cache: "no-store",
  });
  const blogs: {
    slug: string;
    publishedDate: string;
    metaRobots?: string;
  }[] = await res.json();

  // Base domain
  const baseUrl = "https://www.solisinsurify.com";

  // Generate dynamic blog URLs
  const blogUrls = blogs.map((blog) => ({
    url: `${baseUrl}/blog/${blog.slug}`,
    lastModified: blog.publishedDate || new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  // Add static blog listing page as well
  return [
    {
      url: `${baseUrl}/blog`,
      lastModified: new Date().toISOString(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    ...blogUrls,
  ];
}
