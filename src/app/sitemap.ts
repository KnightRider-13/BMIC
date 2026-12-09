import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "", priority: 1, changeFrequency: "weekly" },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" },
    { path: "/events", priority: 0.9, changeFrequency: "weekly" },
    { path: "/classes", priority: 0.8, changeFrequency: "monthly" },
    { path: "/salaah-times", priority: 0.9, changeFrequency: "daily" },
    { path: "/islamic-calendar", priority: 0.7, changeFrequency: "monthly" },
    { path: "/zakaat", priority: 0.6, changeFrequency: "yearly" },
  ] as const;

  return pages.map((p) => ({
    url: `${siteUrl}${p.path}`,
    lastModified: new Date(),
    changeFrequency: p.changeFrequency,
    priority: p.priority,
  }));
}
