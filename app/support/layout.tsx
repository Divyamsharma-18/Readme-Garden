import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Support README Garden",
  description: "Support the continued development of README Garden and learn about the available contribution options.",
  alternates: { canonical: "/support" },
  openGraph: { title: "Support README Garden", description: "Support the continued development of README Garden.", url: "/support", type: "website" },
  twitter: { card: "summary_large_image", site: "@heydivyamsharma", creator: "@heydivyamsharma", title: "Support README Garden", description: "Support the continued development of README Garden.", images: ["/og-image.png"] },
}

export default function SupportLayout({ children }: { children: React.ReactNode }) {
  return children
}
