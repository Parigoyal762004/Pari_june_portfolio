# Pari Goyal, five seasons so far

Pari's personal site, live at **https://founder.zero4genz.in**. The old addresses
(`parigoyal.vercel.app`, `pari-june-portfolio.vercel.app`) redirect there with the path
kept, from `next.config.js`.

The site is a series about one year, November 2025 to now. It opens on a screenplay
page, the character's name grows into the title card, and then five seasons follow.
Each season is also a real season of north India (fog, mustard, gulmohar, monsoon,
night), and each has its own colour. Season six is an empty frame.

## Editing it

**Every word lives in `lib/content.ts`.** Components are layout only. To add a job, a
project or a line of commentary, edit that file and nothing else.

- A new scene: add an `Episode` to a season's `episodes`.
- A new deep-dive page: add a `DeepDive` to `episodes` and point a scene's `episode` at
  its slug. It appears at `/episodes/<slug>` and in the sitemap.
- "Previously on": when something real changes, add a dated line to `previously`.
  Anyone who comes back sees every line dated after their last visit.
- Numbers about ZERO come from `public.zero_candidates`. Re-query before changing them.

Voice rules are at the top of `lib/content.ts`. `npm run check` fails the build on em
dashes, en dashes and middle-dot meta strings, and warns on "not X, it's Y" phrasing.

Not on this site, by Pari's call: CAT, and anything internal to ZERO beyond what
zero4genz.in already says.

## How it works

- `components/ColdOpen.tsx`: the pinned first screen. The only animation that plays
  without being asked for.
- `components/Season.tsx`: a sticky title card, a dwell (the `margin-top` on `.pages`),
  then paper that slides over it. The numeral arrives wide and tightens on Anek's
  width axis.
- `components/Player.tsx`: the deck (play, date stamp, current scene, CC), the reel
  along the bottom edge (the colour script, one segment per season), commentary
  subtitles, and the recap. It reads the page from `data-scene`, `data-stamp`,
  `data-say` and `data-name` attributes. Keys follow YouTube: K plays, C toggles
  captions, J and L skip a scene.
- `components/TopTone.tsx`: gives the top bar the colours of whatever is beneath it.
- Without JavaScript, or with reduced motion on, nothing pins or grows and the controls
  are hidden. The page reads top to bottom.

Type: Anek Latin (Ek Type, Mumbai) and Courier Prime, self-hosted by `next/font`.
`app/fonts/anek-devanagari-subset.woff2` holds only the glyphs for परी and इंटरवल; if
a new Devanagari word is added, cut a new subset from Google Fonts with `&text=`.

## Traffic

Every page view writes one row to `public.portfolio_visits` in the shared Supabase
project: path, the `?ref=` tag, the referring site's hostname, country, device class
and a random per-session id. No IP address, no user agent, no cookie. The key in
`SUPABASE_URL` / `SUPABASE_PUBLISHABLE_KEY` is publishable, and row-level security
lets it insert and nothing else.

Tag any link you share and the tag is recorded, then wiped from the address bar:

    https://founder.zero4genz.in/?ref=linkedin-bio
    https://founder.zero4genz.in/?ref=email-sarthak

`?utm_source=` works the same way. The tag lasts the whole session, so an episode
opened later is still credited to the link that started it. Ask Claude for the
numbers, or read them with any Supabase client:

```sql
select ref, count(*) visits, count(distinct visitor) sessions
from portfolio_visits group by ref order by visits desc;
```

Counting is skipped unless `VERCEL_ENV` is `production`, so previews and local runs
stay out of the numbers.

## Run and ship

```bash
npm install
npm run dev
npm run build
npx vercel deploy --prod --yes
```

Deploys go out from the CLI. The GitHub remote does not trigger Vercel. Stop the dev
server before `npm run build`; both write to `.next`.

`public/og.png` is rendered from an HTML card with headless Chrome. The resumes in
`public/` are copied from `~/Downloads/Pari_Resumes` after its `verify.py` passes.
