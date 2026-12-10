import type { MetadataRoute } from "next";
import { locales, routes, type RouteKey } from "@/i18n/config";
import { absoluteUrl } from "@/lib/seo";

const priority: Record<RouteKey, number> = {
  home: 1,
  concerts: 0.9,
  contact: 0.8,
  about: 0.7,
  members: 0.6,
  gallery: 0.6,
  pressKit: 0.4,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return (Object.keys(routes) as RouteKey[]).flatMap((route) =>
    locales.map((locale) => ({
      url: absoluteUrl(`/${locale}${routes[route]}`),
      lastModified: now,
      changeFrequency: route === "concerts" || route === "home" ? "weekly" : "monthly",
      priority: priority[route],
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, absoluteUrl(`/${l}${routes[route]}`)])),
      },
    })),
  );
}
