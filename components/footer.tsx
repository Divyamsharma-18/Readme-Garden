"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowUpRight, Github, Heart, Leaf, Twitter } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const linkClass = "text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded-sm"

export default function Footer() {
  const { t } = useLanguage()

  return (
    <motion.footer
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45 }}
      className="relative w-full overflow-hidden border-t border-purple-500/15 bg-gradient-to-b from-background/80 to-purple-950/[0.06] text-foreground backdrop-blur-xl"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-purple-500/40 to-transparent" />

      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-8 gap-y-10 px-5 py-12 sm:px-8 md:grid-cols-4 md:gap-x-10 md:py-14 lg:px-10">
        <div className="col-span-2 md:col-span-1">
          <Link href="/" className="group inline-flex items-center gap-2.5 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500" aria-label="README Garden home">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-indigo-600 text-white shadow-lg shadow-purple-950/20 transition-transform group-hover:-rotate-6">
              <Leaf className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-bold tracking-tight">README Garden</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-muted-foreground">
            Grow a polished GitHub README from your repository with AI, in just a few clicks.
          </p>
          <div className="mt-5 flex items-center gap-2">
            <a
              href="https://github.com/Divyamsharma-18/Readme-Garden"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="README Garden on GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border/70 bg-background/50 text-muted-foreground transition-colors hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="https://x.com/Heydivyamsharma"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="README Garden creator on X"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border/70 bg-background/50 text-muted-foreground transition-colors hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
            >
              <Twitter className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav aria-label="Product links">
          <h2 className="text-sm font-semibold text-foreground">Product</h2>
          <ul className="mt-4 space-y-3">
            <li><Link className={linkClass} href="/generate">Generate a README</Link></li>
            <li><Link className={linkClass} href="/docs/features">Features</Link></li>
            <li><Link className={linkClass} href="/support">Support the project</Link></li>
          </ul>
        </nav>

        <nav aria-label="Documentation links">
          <h2 className="text-sm font-semibold text-foreground">Learn</h2>
          <ul className="mt-4 space-y-3">
            <li><Link className={linkClass} href="/docs">Documentation</Link></li>
            <li><Link className={linkClass} href="/docs/quick-start">Quick start</Link></li>
            <li><Link className={linkClass} href="/docs/how-it-works">How it works</Link></li>
            <li><Link className={linkClass} href="/docs/api-reference">API reference</Link></li>
          </ul>
        </nav>

        <nav aria-label="Community links">
          <h2 className="text-sm font-semibold text-foreground">Community</h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a className={`${linkClass} inline-flex items-center gap-1`} href="https://github.com/Divyamsharma-18/Readme-Garden" target="_blank" rel="noopener noreferrer">
                GitHub repository <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a className={`${linkClass} inline-flex items-center gap-1`} href="https://github.com/Divyamsharma-18/Readme-Garden/issues" target="_blank" rel="noopener noreferrer">
                Report an issue <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
            <li>
              <a className={`${linkClass} inline-flex items-center gap-1`} href="https://divyamsharma.netlify.app/" target="_blank" rel="noopener noreferrer">
                About the creator <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-border/60 px-5 py-5 text-center sm:px-8">
        <p className="flex flex-wrap items-center justify-center gap-x-1 text-sm text-muted-foreground">
          {t("footer.made_with")} {" "}
          <Heart className="relative top-px h-4 w-4 animate-pulse text-red-500" fill="currentColor" aria-label="love" />
          {" "}{t("footer.by")}{" "}
          <a
            href="https://divyamsharma.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-foreground transition-colors hover:text-purple-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-purple-500 rounded-sm"
          >
            Divyam Sharma
          </a>
        </p>
      </div>
    </motion.footer>
  )
}
