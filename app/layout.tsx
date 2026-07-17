import type { Metadata } from "next";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import Nav from "@/components/Nav";

const description =
  "Pari Goyal builds agentic AI systems that run in production, not demos. Five shipped for real companies: deal-flow engines, lead-qualification and quotation pipelines, automation agents, on n8n, Supabase, and the Claude API. One of them carried a mandate worth up to ₹20 crore. Open to agentic AI, AI automation, and founding engineer roles, remote.";

export const metadata: Metadata = {
  metadataBase: new URL("https://parigoyal.com"),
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
    url: "https://parigoyal.com",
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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body leading-relaxed bg-paper text-ink relative min-h-screen overflow-x-hidden">
        <div className="relative z-10">
          <JsonLd />
          <Nav />
          {children}
        </div>
      </body>
    </html>
  );
}
