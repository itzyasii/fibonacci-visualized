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
    { url: siteUrl + "/equations", changeFrequency: "monthly", priority: 0.8 },
    { url: siteUrl + "/tools", changeFrequency: "monthly", priority: 0.9 },
    ...toolSlugs.map((slug) => ({
      url: siteUrl + "/tools/" + slug,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
