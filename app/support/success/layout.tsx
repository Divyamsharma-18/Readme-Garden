import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Payment Status",
  description: "Your README Garden payment status.",
  alternates: { canonical: "/support/success" },
  robots: { index: false, follow: false, googleBot: { index: false, follow: false, noimageindex: true } },
  twitter: { card: "summary", site: "@heydivyamsharma", creator: "@heydivyamsharma", title: "Payment Status | README Garden", description: "Check the status of your README Garden payment." },
}

export default function PaymentSuccessLayout({ children }: { children: React.ReactNode }) {
  return children
}
