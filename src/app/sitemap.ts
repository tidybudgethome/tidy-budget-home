import type { MetadataRoute } from "next";
import { getAllPosts, getPostsByCategory } from "@/lib/posts";
import { absoluteUrl, categories } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts().filter((p) => !p.draft && !p.scheduled);
  const newest = posts[0]?.date;

  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), lastModified: newest, changeFrequency: "daily", priority: 1 },
    { url: absoluteUrl("/blog"), lastModified: newest, changeFrequency: "daily", priority: 0.9 },
    ...["/about", "/contact", "/privacy", "/terms", "/disclaimer", "/disclosure"].map((p) => ({
      url: absoluteUrl(p),
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];

  const cats: MetadataRoute.Sitemap = categories
    .filter((c) => getPostsByCategory(c.slug).some((p) => !p.draft && !p.scheduled))
    .map((c) => ({ url: absoluteUrl(`/category/${c.slug}`), lastModified: newest, changeFrequency: "weekly", priority: 0.7 }));

  const articles: MetadataRoute.Sitemap = posts.map((p) => ({
    url: absoluteUrl(`/blog/${p.slug}`),
    lastModified: p.updated ?? p.date,
    changeFrequency: "monthly",
    priority: 0.8,
    ...(p.coverImage ? { images: [absoluteUrl(p.coverImage)] } : {}),
  }));

  return [...pages, ...cats, ...articles];
}
