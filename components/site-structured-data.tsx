const siteUrl = "https://readmegarden.vercel.app"

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "README Garden",
    url: siteUrl,
    logo: `${siteUrl}/icon.png`,
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "README Garden",
    url: siteUrl,
    description: "An AI-powered tool for generating polished GitHub README files from public repositories.",
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "README Garden",
    url: siteUrl,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    description: "Generate personality-driven GitHub README documentation from a public repository using AI.",
  },
]

export default function SiteStructuredData() {
  return (
    <>
      {structuredData.map((item) => (
        <script
          key={item["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  )
}
