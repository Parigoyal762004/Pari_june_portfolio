"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

const SID = "pg:sid";
const REF = "pg:ref";
const SEEN = "pg:seen";
const AGAIN_AFTER = 30 * 60 * 1000;

/**
 * Tells the site a page was opened, and which link brought the person here.
 *
 * Put ?ref=something on any link Pari shares (an email, a LinkedIn post, a
 * resume PDF) and that tag is recorded, then wiped from the address bar so
 * the URL stays clean. The tag sticks for the rest of the session, so an
 * episode opened later is still credited to the link that started it.
 */
export default function Visit() {
  const path = usePathname();

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const tag = params.get("ref") || params.get("utm_source");
      if (tag) {
        sessionStorage.setItem(REF, tag.slice(0, 60));
        params.delete("ref");
        params.delete("utm_source");
        const q = params.toString();
        window.history.replaceState(
          {},
          "",
          window.location.pathname + (q ? `?${q}` : "") + window.location.hash,
        );
      }

      // One count per page per session, unless half an hour has passed.
      const seen = JSON.parse(sessionStorage.getItem(SEEN) || "{}");
      const now = Date.now();
      if (seen[path] && now - seen[path] < AGAIN_AFTER) return;
      seen[path] = now;
      sessionStorage.setItem(SEEN, JSON.stringify(seen));

      let visitor = sessionStorage.getItem(SID);
      if (!visitor) {
        visitor = crypto.randomUUID();
        sessionStorage.setItem(SID, visitor);
      }

      let referrer: string | null = null;
      if (document.referrer) {
        const from = new URL(document.referrer).hostname;
        if (from !== window.location.hostname) referrer = from;
      }

      fetch("/api/visit", {
        method: "POST",
        keepalive: true,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          path,
          ref: sessionStorage.getItem(REF),
          referrer,
          visitor,
        }),
      }).catch(() => {});
    } catch {
      // Private mode, blocked storage, an ad blocker. None of it matters here.
    }
  }, [path]);

  return null;
}
