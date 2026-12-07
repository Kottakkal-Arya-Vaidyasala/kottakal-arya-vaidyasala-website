import { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";

export const dynamic = "force-static";

const baseUrl = "https://www.kottakkalaryavaidyasala.ae";

/** Date the static pages were last meaningfully changed. Update it when page content changes. */
const PAGES_UPDATED = new Date("2026-12-07");

/**
 * XML sitemap — lists only routes that exist in the app.
 * Blog posts are read from the blog data, so new posts are added automatically.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    {
      path: "/our-treatments",
      priority: 0.9,
      changeFrequency: "monthly" as const,
    },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/homeopathy", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/about-us", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact-us", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/blog", priority: 0.7, changeFrequency: "weekly" as const },
    {
      path: "/privacy-policy",
      priority: 0.3,
      changeFrequency: "yearly" as const,
    },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  const posts = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(`${post.date} UTC`),
    changeFrequency: "yearly" as const,
    priority: 0.6,
  }));

  return [
    ...pages.map((p) => ({
      url: `${baseUrl}${p.path}`,
      lastModified: PAGES_UPDATED,
      changeFrequency: p.changeFrequency,
      priority: p.priority,
    })),
    ...posts,
  ];
}
