import type { MetadataRoute } from "next";

const BASE_URL = "https://smosip.example.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/menu", "/privacy", "/terms"];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/menu" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
