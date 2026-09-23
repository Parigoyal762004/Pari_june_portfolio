import type { NextRequest } from "next/server";

/**
 * Counts a visit. One row per page view, in public.portfolio_visits.
 *
 * What it stores: the path, the ?ref= tag on the link Pari shared, the
 * referring site's hostname, the country Vercel already tells us, a device
 * class, and a random per-session id. No IP address, no user agent string,
 * no cookie. The key used here is the publishable one, and the table's
 * row-level security lets it insert and nothing else.
 */

export const dynamic = "force-dynamic";

const trim = (v: unknown, max: number) =>
  typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null;

function deviceClass(ua: string | null) {
  if (!ua) return null;
  if (/iPad|Tablet|PlayBook|Silk/i.test(ua)) return "tablet";
  if (/Mobi|Android|iPhone|iPod/i.test(ua)) return "mobile";
  return "desktop";
}

export async function POST(req: NextRequest) {
  // Previews and local runs would otherwise pollute the real numbers. To test
  // locally, put VERCEL_ENV=production in .env.local for the run.
  if (process.env.VERCEL_ENV !== "production") {
    return new Response(null, { status: 204 });
  }

  // Only this site may post here.
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) {
    return new Response(null, { status: 204 });
  }

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return new Response(null, { status: 204 });

  let body: Record<string, unknown> = {};
  try {
    body = await req.json();
  } catch {
    return new Response(null, { status: 204 });
  }

  const row = {
    path: trim(body.path, 120) ?? "/",
    ref: trim(body.ref, 60),
    referrer: trim(body.referrer, 80),
    country: req.headers.get("x-vercel-ip-country"),
    device: deviceClass(req.headers.get("user-agent")),
    visitor: trim(body.visitor, 40) ?? "unknown",
  };

  try {
    await fetch(`${url}/rest/v1/portfolio_visits`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify(row),
    });
  } catch {
    // Counting a visit is never worth an error in front of a visitor.
  }

  return new Response(null, { status: 204 });
}
