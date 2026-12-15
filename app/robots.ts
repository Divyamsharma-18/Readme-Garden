import type { MetadataRoute } from "next"

const siteUrl = "https://readmegarden.vercel.app"

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      // Let crawlers see the payment page's noindex metadata; exclude private API routes.
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
    host: siteUrl,
  }
}
