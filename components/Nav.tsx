"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useScrollDirection } from "@/lib/motion";

const links = [
  ["Work", "/work"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export default function Nav() {
  const path = usePathname();
  const { y, dir } = useScrollDirection();

  // Give the content the full screen on the way down, and put the nav back
  // the instant the reader reaches for it by scrolling up.
  const hidden = dir === "down" && y > 220;
  const lifted = y > 24;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] transition-transform duration-500 ease-reveal ${
        hidden ? "-translate-y-[130%]" : "translate-y-0"
      }`}
    >
      {/* Sits above the nav in the DOM so it's the first thing a keyboard
          user reaches, but only becomes visible once focused. */}
      <a
        href="#main"
        className="sr-only focus-visible:not-sr-only focus-visible:absolute focus-visible:left-4 focus-visible:top-4 focus-visible:z-[130] focus-visible:rounded-full focus-visible:bg-ink focus-visible:px-5 focus-visible:py-2.5 focus-visible:text-sm focus-visible:font-semibold focus-visible:text-paper"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary"
        className={`flex items-center justify-between gap-2 px-4 py-3 transition-colors duration-500 md:px-12 md:py-5 ${
          lifted ? "bg-paper/70 backdrop-blur-xl" : ""
        }`}
      >
        <Link
          href="/"
          aria-label="Pari Goyal, home"
          className="rounded-full border border-ink/15 bg-cream/80 px-3.5 py-1.5 font-display text-lg tracking-tight text-ink backdrop-blur-md transition-colors hover:border-ink/40 md:text-xl"
        >
          PARI
        </Link>

        <div className="flex items-center gap-0.5 rounded-full border border-ink/15 bg-cream/80 px-1.5 py-1.5 text-xs backdrop-blur-md md:gap-1 md:px-2 md:text-sm">
          {links.map(([label, href]) => {
            const active = path === href || path.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-2.5 py-1 transition-colors md:px-3.5 ${
                  active
                    ? "bg-ink font-semibold text-paper"
                    : "text-ink-soft hover:text-ink"
                }`}
              >
                {label}
              </Link>
            );
          })}
          {/* The single most-wanted link on a portfolio shouldn't be buried
              in the footer. */}
          <a
            href="/Pari_Goyal_AI_Engineer.pdf"
            target="_blank"
            rel="noopener"
            className="ml-0.5 flex items-center gap-1 rounded-full border border-ink/20 px-2.5 py-1 text-ink-soft transition-colors hover:border-ink/50 hover:text-ink md:px-3"
          >
            Resume
            <svg
              width="9"
              height="9"
              viewBox="0 0 10 10"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d="M2 8L8 2M8 2H3.5M8 2V6.5"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
