import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/toaster"
import { LanguageProvider } from "@/lib/language-context"

import { Analytics } from "@vercel/analytics/next";
import SiteStructuredData from "@/components/site-structured-data"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  metadataBase: new URL("https://readmegarden.vercel.app"),
  title: {
    default: "README Garden – AI GitHub README Generator",
    template: "%s | README Garden",
  },
  description:
    "Generate polished GitHub README files with AI. Turn any public repository into clear, personality-driven Markdown documentation in seconds.",
  applicationName: "README Garden",
  keywords: ["GitHub README generator", "AI README generator", "README.md", "GitHub documentation", "Markdown generator"],
  category: "Developer tools",
  creator: "README Garden",
  publisher: "README Garden",
  alternates: { canonical: "/" },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "README Garden – AI GitHub README Generator",
    description: "Turn a public GitHub repository into polished, personality-driven README documentation with AI.",
    url: "https://readmegarden.vercel.app/",
    siteName: "README Garden",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "README Garden - AI-powered README generator",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    site: "@heydivyamsharma",
    creator: "@heydivyamsharma",
    title: "README Garden – AI GitHub README Generator",
    description: "Turn a public GitHub repository into polished, personality-driven README documentation with AI.",
    images: ["/og-image.png"],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem={true} disableTransitionOnChange={false}>
          <LanguageProvider>
            <SiteStructuredData />
            {children}
            <Toaster />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
