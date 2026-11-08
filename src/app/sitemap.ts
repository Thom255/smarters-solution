import type { MetadataRoute } from "next";

import { siteConfig } from "@/config/site";

/** Only public, finished routes belong here. Expand as the site grows. */
const routes: Array<{ path: string; priority: number }> = [
  { path: "", priority: 1 },
  { path: "/contact", priority: 0.9 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${siteConfig.url}${route.path}`,
    lastModified,
    changeFrequency: route.path === "/" ? "daily" : "monthly",
    priority: route.priority,
  }));
}
