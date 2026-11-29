import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://lesson-red-chi.vercel.app",
      lastModified: new Date(),
    },
  ];
}