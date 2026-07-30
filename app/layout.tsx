import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import BackToTop from "@/components/BackToTop";
import JsonLd from "@/components/JsonLd";
import Nav from "@/components/Nav";
import ScrollProgress from "@/components/ScrollProgress";
import { SITE } from "@/lib/site";

// Self-hosted from the build output instead of two render-blocking round
// trips to fonts.googleapis.com and fonts.gstatic.com on every page load.
const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const description =
  "Pari Goyal builds agentic AI systems that run in production, not demos. Five shipped for real companies: deal-flow engines, lead-qualification and quotation pipelines, automation agents, on n8n, Supabase, and the Claude API. One of them carried a mandate worth up to ₹20 crore. Open to agentic AI, AI automation, and founding engineer roles, remote.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Pari Goyal | Agentic AI & Automation Engineer",
    template: "%s | Pari Goyal",
  },
  description,
  keywords: [
    "Pari Goyal",
    "agentic AI engineer",
    "AI automation engineer",
    "applied AI engineer",
    "founding engineer",
    "AI agents",
    "LLM pipelines",
    "agentic workflows",
    "n8n",
    "Supabase",
    "Claude API",
    "prompt engineering",
    "guardrails",
    "human in the loop",
    "Next.js",
    "TypeScript",
    "Python",
    "Thapar Institute",
  ],
  authors: [{ name: "Pari Goyal" }],
  creator: "Pari Goyal",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Pari Goyal | Agentic AI & Automation Engineer",
    description,
    url: SITE,
    siteName: "Pari Goyal",
    images: [
      {
        url: "/media/images/og-banner.png",
        width: 1200,
        height: 630,
        alt: "Pari Goyal, AI automation and agentic workflow builder",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pari Goyal | Agentic AI & Automation Engineer",
    description,
    images: ["/media/images/og-banner.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable}`}
      // The inline script below stamps an attribute on <html> before React
      // hydrates, which React would otherwise report as a server/client
      // mismatch. Suppression applies to this element only.
      suppressHydrationWarning
    >
      <head>
        {/*
          Marks the document as able to run the reveal animations, before the
          first paint. globals.css only hides a [data-reveal] element inside
          .reveal-ready, so if this script never runs — JS disabled, a bundle
          that fails to load — nothing is hidden and the page reads normally
          instead of being a wall of invisible text.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.setAttribute("data-reveal-ready","")`,
          }}
        />
      </head>
      <body className="relative min-h-screen overflow-x-hidden bg-paper font-body leading-relaxed text-ink">
        <ScrollProgress />
        <div className="relative z-10">
          <JsonLd />
          <Nav />
          {children}
        </div>
        <BackToTop />
      </body>
    </html>
  );
}
