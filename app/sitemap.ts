import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://portfolio-blue-pearl-tau.vercel.app/",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
