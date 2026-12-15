import type { Metadata } from "next"

export function pageMetadata(title: string, description: string, pathname: string): Metadata {
  const socialTitle = `${title} | README Garden`
  return {
    title,
    description,
    alternates: { canonical: pathname },
    openGraph: { title: socialTitle, description, url: pathname, type: "article" },
    twitter: { card: "summary_large_image", site: "@heydivyamsharma", creator: "@heydivyamsharma", title: socialTitle, description, images: ["/og-image.png"] },
  }
}
