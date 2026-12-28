import type { MetadataRoute } from "next";
import { siteConfig } from "@/constants/site";
import { projects } from "@/constants/projects";
import { blogPosts } from "@/constants/blog";
import { apps } from "@/constants/apps";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.url;
  // Real change dates, not the build time: a sitemap whose every lastmod is
  // "now" teaches crawlers to ignore the field.
  const siteUpdated = new Date(siteConfig.updatedAt);
  const latestPost = new Date(
    Math.max(...blogPosts.map((p) => new Date(p.updatedAt ?? p.publishedAt).getTime()))
  );

  const routes: MetadataRoute.Sitemap = [
    { url: base, lastModified: siteUpdated, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/services`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/portfolio`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/about`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/contact`, lastModified: siteUpdated, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/blog`, lastModified: latestPost, changeFrequency: "weekly", priority: 0.8 },
    { url: `${base}/privacy`, lastModified: new Date("2026-12-28"), changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, lastModified: new Date("2026-12-28"), changeFrequency: "yearly", priority: 0.3 },
  ];

  // Hue Sort: the game's own page plus the policy pages Google Play links to.
  const hueSortRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/hue-sort`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/hue-sort/privacy`, lastModified: siteUpdated, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/hue-sort/terms`, lastModified: siteUpdated, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/hue-sort/support`, lastModified: siteUpdated, changeFrequency: "yearly", priority: 0.4 },
  ];

  // The other mobile apps: the same four pages each, from the registry.
  const appRoutes: MetadataRoute.Sitemap = apps.flatMap((app) => [
    { url: `${base}/${app.slug}`, lastModified: siteUpdated, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/${app.slug}/privacy`, lastModified: siteUpdated, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/${app.slug}/terms`, lastModified: siteUpdated, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/${app.slug}/support`, lastModified: siteUpdated, changeFrequency: "yearly", priority: 0.4 },
  ]);

  const projectRoutes: MetadataRoute.Sitemap = projects.map((p) => ({
    url: `${base}/portfolio/${p.slug}`,
    lastModified: siteUpdated,
    changeFrequency: "monthly",
    priority: 0.7,
    images: p.screenshots?.map((shot) => `${base}${shot.src}`),
  }));

  const blogRoutes: MetadataRoute.Sitemap = blogPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.updatedAt ?? p.publishedAt),
    changeFrequency: "yearly",
    priority: 0.6,
  }));

  return [...routes, ...hueSortRoutes, ...appRoutes, ...projectRoutes, ...blogRoutes];
}
