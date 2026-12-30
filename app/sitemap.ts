import type { MetadataRoute } from "next";

const siteUrl = "https://fibonacci-visualized.netlify.app";

const toolSlugs = [
  "fibonacci",
  "sequences",
  "golden-ratio",
  "recurrence",
  "number-theory",
  "derivative",
  "integral",
  "multivariable",
  "unit-converter",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl + "/", changeFrequency: "weekly", priority: 1 },
    { url: siteUrl + "/learn/fibonacci", changeFrequency: "monthly", priority: 0.8 },
    { url: siteUrl + "/equations", changeFrequency: "monthly", priority: 0.8 },
    { url: siteUrl + "/tools", changeFrequency: "monthly", priority: 0.9 },
    { url: siteUrl + "/about", changeFrequency: "yearly", priority: 0.4 },
    { url: siteUrl + "/contact", changeFrequency: "yearly", priority: 0.3 },
    { url: siteUrl + "/privacy", changeFrequency: "yearly", priority: 0.3 },
    ...toolSlugs.map((slug) => ({
      url: siteUrl + "/tools/" + slug,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
