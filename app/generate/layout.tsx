import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Free AI GitHub README Generator",
  description: "Create a polished README.md from any public GitHub repository. Choose a writing style, generate with AI, then edit, copy, or download your Markdown.",
  alternates: { canonical: "/generate" },
  openGraph: { title: "Free AI GitHub README Generator | README Garden", description: "Create a polished README.md from any public GitHub repository with AI.", url: "/generate", type: "website" },
  twitter: { card: "summary_large_image", site: "@heydivyamsharma", creator: "@heydivyamsharma", title: "Free AI GitHub README Generator | README Garden", description: "Create a polished README.md from any public GitHub repository with AI.", images: ["/og-image.png"] },
}

export default function GenerateLayout({ children }: { children: React.ReactNode }) {
  return children
}
