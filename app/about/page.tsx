/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import HeroMedia from "@/components/HeroMedia";
import Reveal from "@/components/Reveal";
import WordReveal from "@/components/WordReveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Pari Goyal is an agentic AI and automation engineer. Built a deal-management CRM on Next.js, Supabase and the Claude API that processed 200+ leads and carried a mandate worth up to ₹20 crore, plus production AI agents at Oyelabs and Halo Interiors.",
};

const roles = [
  {
    title: "First hire · Akroventures",
    dates: "Apr 2026 — Present",
    lead: "Built the firm's entire digital infrastructure from nothing in three months.",
    points: [
      "Built a deal-management CRM on Next.js, Supabase and the Claude API: public intake, CSV bulk upload, AI-assisted deal analysis, hot/warm/cold classification, and a tokenized human-in-the-loop approval workflow. It has processed 200+ startup leads and carried outreach behind a fundraising mandate worth up to ₹20 crore.",
      "Caught corporate email scanners auto-triggering approval links by pre-fetching them during phishing checks, and fixed it by moving approval from a GET request to an authenticated POST confirmation.",
      "Built an n8n content pipeline that turned a daily scramble into a ten-minute review and saved close to 10 hours a week, then fixed the site's search visibility with per-route metadata, JSON-LD and an llms.txt.",
    ],
    color: "#FA6781",
  },
  {
    title: "Agentic AI Intern · Oyelabs",
    dates: "Mar 2026 — May 2026",
    lead: "Built agents other people ended up depending on.",
    points: [
      "Built AI agents for live client projects on n8n, Supabase, and large language model APIs.",
      "Designed a global prompt framework that cross-checked SOPs before any workflow ran, saving the manager a full day every week.",
      "Owned prompt engineering across several client projects and kept handoffs clean enough to work the first time.",
    ],
    color: "#59B292",
  },
  {
    title: "Marketing & AI Automation · Halo Interiors",
    dates: "Nov 2025",
    lead: "Took the manual work out of video, then wrote it all down.",
    points: [
      "Automated cross-platform video processing with AI workflows and cut out most of the manual steps.",
      "Stress-tested Convex, Supabase, and Firebase to find what would actually hold at scale.",
      "Documented what broke and what worked, so the next person did not start from zero.",
    ],
    color: "#6B4E7A",
  },
  {
    title: "Product Intern · ScoutNexa",
    dates: "Feb 2026 — Mar 2026",
    lead: "Shipped fast, talked to users, learned how early stage really moves.",
    points: [
      "Researched competitors across Crunchbase to sharpen the product problem statement.",
      "Shipped an MVP in a few weeks with no-code tools, talked to early users, and iterated quickly.",
      "The founder shut the company down, which taught me more about focus and speed than a clean win would have.",
    ],
    color: "#8FCBE3",
  },
];

const wants = [
  { label: "The role", value: "Agentic AI, AI automation, or founding engineer" },
  { label: "The company", value: "Small, AI-forward, moving fast. Remote, anywhere" },
  { label: "The bar", value: "Where I build the AI layer and own what it does" },
];

const lessons = [
  {
    title: "Speed is a feature",
    body: "A rough MVP in front of real users beats a polished idea nobody has touched. The feedback is the product.",
  },
  {
    title: "Documentation is a gift",
    body: "Writing down what broke and what worked is a gift to the next person, including the version of me six weeks from now.",
  },
  {
    title: "A shutdown is not a stain",
    body: "When the founder closed ScoutNexa, I learned more about focus and pace than a clean win would have taught me.",
  },
];

export default function About() {
  return (
    <>
      <main id="main" className="overflow-x-hidden">
        {/* HERO · full-height prism ──────────────────────── */}
        <section className="relative flex min-h-[100svh] items-center overflow-hidden">
          <HeroMedia
            poster="/media/animations/06-contact-wave-poster.webp"
            anim="/media/animations/06-contact-wave.webp"
            alt="An ocean wave drawn up and held at the moment just before it breaks"
            parallax={70}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/88 to-paper/45" />
          <div className="absolute inset-0 bg-gradient-to-t from-paper/70 via-transparent to-paper/25" />
          <div className="relative z-10 mx-auto w-full max-w-content px-[clamp(20px,5vw,64px)] pt-20">
            <Reveal variant="blur">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink-soft">
                About
              </p>
            </Reveal>
            <WordReveal
              as="h1"
              text="I figure things out, move fast, and close what I start."
              step={65}
              delay={110}
              className="mt-6 max-w-[16ch] font-display text-[clamp(2.2rem,7.5vw,6rem)] font-normal leading-[0.95] tracking-tight"
            />
            <Reveal delay={420}>
            <p className="mt-8 max-w-[50ch] text-[clamp(1.15rem,2.2vw,1.45rem)] text-ink/80">
              I build agentic AI systems that run in production for real
              companies. Five of them so far, across deal flow, lead
              qualification, outreach and content, and they are all still
              running.
            </p>
            <a
              href="/Pari_Goyal_AI_Engineer.pdf"
              target="_blank"
              rel="noopener"
              className="mt-9 inline-block rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-all duration-350 ease-reveal hover:-translate-y-0.5 hover:shadow-soft"
            >
              Resume
            </a>
            </Reveal>
          </div>
        </section>

        {/* PORTRAIT + statement ──────────────────────────── */}
        <section className="px-[clamp(20px,5vw,64px)] py-24">
          <div className="mx-auto grid max-w-content items-center gap-[clamp(28px,5vw,72px)] md:grid-cols-[0.9fr_1.1fr]">
            <Reveal variant="left">
              <div className="group overflow-hidden rounded-[24px] shadow-soft">
                <img
                  src="/media/images/about-portrait.webp"
                  alt="Illustrated portrait of Pari Goyal with a root system spreading outward behind her"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-reveal group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>
            <Reveal variant="right" delay={140}>
              <p className="font-display text-[clamp(1.6rem,3.5vw,2.6rem)] font-normal leading-[1.2]">
                I think in conversations, move in decisions, and execute in
                code. I&apos;d rather ask the dumb question in the room than
                ship the wrong thing.
              </p>
            </Reveal>
          </div>
        </section>

        {/* EXPERIENCE · editorial timeline rows ──────────── */}
        <section className="bg-paper-2 px-[clamp(20px,5vw,64px)] py-24">
          <div className="mx-auto max-w-content">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink-soft">
                Experience
              </p>
            </Reveal>
            <WordReveal
              text="Four rooms, four problems, the same instinct."
              className="mb-12 mt-3 max-w-[20ch] font-display text-[clamp(2rem,5vw,3.4rem)] font-normal leading-[1.04]"
            />
            {roles.map((r, i) => (
              <Reveal key={r.title} delay={i * 90} variant="left">
                <article className="grid gap-4 border-t-2 py-9 transition-transform duration-500 ease-reveal last:border-b-2 hover:translate-x-1 md:grid-cols-[1fr_2fr] md:gap-12"
                  style={{ borderTopColor: r.color }}
                >
                  <div>
                    <h3 className="font-display text-[clamp(1.4rem,2.6vw,2rem)] leading-tight">
                      {r.title}
                    </h3>
                    <p className="mt-2 text-xs uppercase tracking-wide text-ink-soft">
                      {r.dates}
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-[clamp(1.15rem,2vw,1.5rem)] leading-snug">
                      {r.lead}
                    </p>
                    <ul className="mt-4 grid gap-2 text-ink-soft">
                      {r.points.map((pt, j) => (
                        <li key={j} className="flex gap-3">
                          <span
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                            style={{ background: r.color }}
                          />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* WHAT I'M LOOKING FOR · lavender color block ────── */}
        <section className="bg-lavender px-[clamp(20px,5vw,64px)] py-24 text-ink">
          <div className="mx-auto max-w-content">
            <WordReveal
              text="A seat where thinking and execution both count."
              className="max-w-[22ch] font-display text-[clamp(2rem,5vw,3.4rem)] font-normal leading-[1.04]"
            />
            <div className="mt-12 grid gap-10 md:grid-cols-3">
              {wants.map((w, i) => (
                <Reveal key={w.label} delay={i * 120}>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ink/60">
                    {w.label}
                  </p>
                  <p className="mt-2 font-display text-[clamp(1.4rem,2.6vw,1.9rem)] leading-tight">
                    {w.value}
                  </p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={240}>
              <p className="mt-10 text-sm text-ink/70">
                Targeting ₹14–20 LPA. If the work is real, I am flexible on the
                rest.
              </p>
            </Reveal>
          </div>
        </section>

        {/* KINTSUGI quote band ───────────────────────────── */}
        <section className="relative h-[44svh] overflow-hidden">
          <HeroMedia
            poster="/media/animations/02-about-kintsugi-poster.webp"
            anim="/media/animations/02-about-kintsugi.webp"
            alt="Broken ceramic pieces rejoining with the cracks filled in gold, in the style of kintsugi"
            parallax={60}
          />
          <div className="absolute inset-0 bg-paper/55" />
          <div className="relative z-10 mx-auto flex h-full max-w-content items-center px-[clamp(20px,5vw,64px)]">
            <WordReveal
              as="p"
              text="Like kintsugi, the things I have broken and rebuilt are the parts I am proudest of."
              className="max-w-[24ch] font-display text-[clamp(1.6rem,4vw,3rem)] leading-tight"
            />
          </div>
        </section>

        {/* LESSONS ───────────────────────────────────────── */}
        <section className="px-[clamp(20px,5vw,64px)] py-24">
          <div className="mx-auto grid max-w-content items-center gap-[clamp(28px,5vw,72px)] md:grid-cols-2">
            <Reveal variant="scale">
              <div className="group overflow-hidden rounded-[24px] shadow-soft">
                <img
                  src="/media/images/project-scoutnexa-boat.webp"
                  alt="A small paper boat at the tideline, partly dissolving into the sand with ripples trailing behind it"
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-700 ease-reveal group-hover:scale-[1.03]"
                />
              </div>
            </Reveal>
            <Reveal variant="right" delay={140}>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink-soft">
                What early stage taught me
              </p>
              <h2 className="my-3 font-display text-[clamp(2rem,5vw,3.2rem)] font-normal leading-[1.04]">
                The boat still left ripples.
              </h2>
              <div className="mt-6 grid gap-6">
                {lessons.map((l) => (
                  <div key={l.title} className="border-t border-ink/15 pt-4">
                    <h3 className="font-display text-xl">{l.title}</h3>
                    <p className="mt-1.5 text-ink-soft">{l.body}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
