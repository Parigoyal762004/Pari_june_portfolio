import type { Metadata, Viewport } from "next";
import { Anek_Latin, Courier_Prime } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import JsonLd from "@/components/JsonLd";
import TopTone from "@/components/TopTone";
import Visit from "@/components/Visit";
import { SITE } from "@/lib/site";

// Anek: Ek Type, Mumbai. Variable in weight and width; the width axis is what
// the season numerals animate. latin-ext carries the rupee sign.
const anek = Anek_Latin({
  subsets: ["latin", "latin-ext"],
  axes: ["wdth"],
  display: "swap",
  variable: "--font-anek",
});

// Courier Prime was drawn for screenplays, which is what the script parts are.
const courier = Courier_Prime({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
  variable: "--font-courier",
});

// Only the glyphs for परी and इंटरवल, cut from Anek Devanagari. 12 KB instead
// of the whole script.
const deva = localFont({
  src: "./fonts/anek-devanagari-subset.woff2",
  weight: "500 800",
  display: "swap",
  variable: "--font-deva",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

const description =
  "Pari Goyal is an AI engineer looking for a forward deployed or applied AI role. She builds AI systems that know what they aren't allowed to do: she was the only engineer at a capital advisory firm, where a ₹20 crore mandate came in through the CRM she built. Her year, told as a series in five seasons.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "Pari Goyal",
    template: "%s | Pari Goyal",
  },
  description,
  authors: [{ name: "Pari Goyal", url: SITE }],
  creator: "Pari Goyal",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Pari Goyal",
    description,
    url: SITE,
    siteName: "Pari Goyal",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Pari Goyal, five seasons so far" }],
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pari Goyal",
    description,
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#121212",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${anek.variable} ${courier.variable} ${deva.variable}`}
      // The script below adds classes to <html> before React hydrates.
      suppressHydrationWarning
    >
      <head>
        {/*
          "js" turns on the pinned cold open; without it the script page and
          the title card are simply two screens, one after the other. "rm"
          means the viewer asked for reduced motion: nothing pins or grows.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(d){d.classList.add("js");if(matchMedia("(prefers-reduced-motion: reduce)").matches)d.classList.add("rm")})(document.documentElement)`,
          }}
        />
      </head>
      <body>
        <JsonLd />
        <TopTone />
        <Visit />
        {children}
      </body>
    </html>
  );
}
