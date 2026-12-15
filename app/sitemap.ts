import type { MetadataRoute } from "next"

const siteUrl = "https://readmegarden.vercel.app"
const docsRoutes = [
  "docs",
  "docs/quick-start",
  "docs/how-it-works",
  "docs/features",
  "docs/authentication",
  "docs/usage-and-quotas",
  "docs/pro-and-payments",
  "docs/api-reference",
  "docs/architecture",
  "docs/configuration",
  "docs/local-development",
  "docs/project-structure",
  "docs/troubleshooting",
  "docs/contributing",
]

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/generate`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/support`, changeFrequency: "monthly", priority: 0.4 },
    ...docsRoutes.map((route) => ({
      url: `${siteUrl}/${route}`,
      changeFrequency: "monthly" as const,
      priority: route === "docs" || route === "docs/quick-start" ? 0.7 : 0.5,
    })),
  ]
}
