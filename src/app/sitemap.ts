import type { MetadataRoute } from "next";


export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.vcubeinfraprojects.com";
  const routes = [
    "",
    "/about",
    "/services/construction",
    "/services/interiors",
    "/services/branding",
    "/services/branding/glass-films",
    "/services/branding/wall-graphics",
    "/services/branding/wallpapers",
    "/services/branding/internal-signages",
    "/services/branding/external-signages",
    "/projects",
    "/clients",
    "/queries",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: (route === "" ? "weekly" : "monthly") as
      | "weekly"
      | "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/services") ? 0.8 : 0.7,
  }));
}
