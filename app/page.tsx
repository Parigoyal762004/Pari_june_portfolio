/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import CountUp from "@/components/CountUp";
import Footer from "@/components/Footer";
import HeroMedia from "@/components/HeroMedia";
import Marquee from "@/components/Marquee";
import Reveal from "@/components/Reveal";
import SectionNav, { SectionMark } from "@/components/SectionNav";
import WordReveal from "@/components/WordReveal";
import { projects } from "@/lib/projects";

const modes = [
  { n: "01", line: "I ship in code.", color: "#6B4E7A" },
  { n: "02", line: "I make it survive production.", color: "#59B292" },
  { n: "03", line: "I own what it does.", color: "#FA6781" },
];

const stats = [
  { figure: "5", label: "production AI systems shipped" },
  { figure: "200+", label: "leads through the CRM I built" },
  { figure: "~10 hrs", label: "saved every week" },
  { figure: "₹20 Cr", label: "mandate my system carried" },
];

// The unfakeable part. Nobody asked me to find these.
const catches = [
  {
    n: "01",
    color: "#FFC94D",
    bug: "Email scanners were approving deals by themselves.",
    fix: "Corporate security bots pre-fetched the approve link during phishing checks, firing the send. I moved approval off a GET onto an authenticated POST.",
  },
  {
    n: "02",
    color: "#5FC7A4",
    bug: "An LLM will happily rewrite your facts.",
    fix: "So every factual claim lives locked in code. The model drafts around it and can never reach it.",
  },
  {
    n: "03",
    color: "#8FCBE3",
    bug: "Two clients accepting the same bid at the same instant.",
    fix: "Atomic transactions on acceptance. No race, no double-award, no 2 a.m. apology.",
  },
];

const toolkit = [
  "Claude API",
  "n8n",
  "Supabase",
  "Next.js",
  "TypeScript",
  "Python",
  "Stripe",
  "Vercel",
  "Docker",
  "MongoDB",
  "Prompt engineering",
  "Guardrails",
];

const sections: SectionMark[] = [
  { id: "top", label: "Intro", accent: "#59B292" },
  { id: "proof", label: "Proof", accent: "#FFC94D" },
  { id: "approach", label: "Approach", accent: "#6B4E7A" },
  { id: "work", label: "Work", accent: "#FA6781" },
  { id: "catches", label: "Judgment", accent: "#8FCBE3" },
  { id: "experience", label: "Experience", accent: "#B9A7E0" },
  { id: "contact", label: "Contact", accent: "#FA6781" },
];

export default function Home() {
  const featured = projects[0];
  const rest = projects.slice(1);

  return (
    <>
      <SectionNav sections={sections} />
      <main id="main" className="overflow-x-hidden">
        {/* 1 — HERO · animated murmuration background, full height ── */}
        <section
          id="top"
          className="relative flex min-h-[100svh] items-center overflow-hidden"
        >
          <HeroMedia
            poster="/media/animations/01-hero-murmuration-poster.webp"
            anim="/media/animations/01-hero-murmuration.webp"
            alt="A murmuration of starlings turning together, order emerging from many small parts"
            parallax={70}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/85 to-paper/35" />
          <div className="absolute inset-0 bg-gradient-to-t from-paper/65 via-transparent to-paper/25" />

          <div className="relative z-10 mx-auto w-full max-w-content px-[clamp(20px,5vw,64px)] pt-20">
            <Reveal variant="blur">
              <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-teal/40 bg-cream/60 px-3.5 py-1.5 text-xs font-semibold text-teal backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-teal" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
                </span>
                Open to roles
              </span>
              <p className="flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.3em] text-ink-soft">
                <span>Agentic AI</span>
                <span className="h-3 w-px bg-ink/30" />
                <span>Automation</span>
                <span className="h-3 w-px bg-ink/30" />
                <span>Full-stack</span>
              </p>
            </Reveal>

            <WordReveal
              as="h1"
              text="I figure it out, then I build it."
              step={70}
              delay={120}
              className="mt-6 max-w-[16ch] font-display text-[clamp(2.4rem,9vw,7.5rem)] font-normal leading-[0.92] tracking-tight"
            />

            <Reveal delay={420} className="max-w-[46ch]">
              <p className="mt-8 text-[clamp(1.15rem,2.2vw,1.5rem)] text-ink/80">
                I build agentic AI systems that run in production, not demos.
                Five of them, shipped for real companies, still running.
              </p>
            </Reveal>

            <Reveal delay={540}>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="/work"
                  className="rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-all duration-350 ease-reveal hover:-translate-y-0.5 hover:shadow-soft"
                >
                  See the work
                </Link>
                <a
                  href="/Pari_Goyal_AI_Engineer.pdf"
                  target="_blank"
                  rel="noopener"
                  className="rounded-full border-[1.5px] border-ink px-7 py-3.5 text-sm font-semibold transition-all duration-350 ease-reveal hover:-translate-y-0.5 hover:bg-ink hover:text-paper"
                >
                  Resume
                </a>
              </div>
            </Reveal>
          </div>

          <a
            href="#proof"
            aria-label="Scroll to the numbers"
            className="absolute bottom-7 left-1/2 z-10 -translate-x-1/2 animate-nudge-down text-ink-soft transition-colors hover:text-ink"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M12 4v16m0 0l-7-7m7 7l7-7"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </section>

        {/* 2 — STATS · figures count up as the strip arrives ─────── */}
        <section
          id="proof"
          className="on-dark border-y border-ink/15 bg-ink px-[clamp(20px,5vw,64px)] py-12 text-paper"
        >
          <div className="mx-auto flex max-w-content flex-wrap gap-y-8">
            {stats.map((s, i) => (
              <Reveal
                key={s.label}
                delay={i * 110}
                variant="up"
                className={`min-w-[150px] flex-1 ${
                  i > 0 ? "md:border-l md:border-paper/20 md:pl-6" : ""
                }`}
              >
                <CountUp
                  value={s.figure}
                  className="block font-display text-[clamp(2rem,4.5vw,3rem)] leading-none"
                />
                <p className="mt-2 text-sm text-paper/65">{s.label}</p>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 3 — APPROACH · oversized manifesto ───────────── */}
        <section id="approach" className="px-[clamp(20px,5vw,64px)] py-28">
          <div className="mx-auto max-w-content">
            <Reveal>
              <p className="mb-10 text-xs font-semibold uppercase tracking-[0.3em] text-ink-soft">
                How I work
              </p>
            </Reveal>
            {modes.map((m, i) => (
              <Reveal key={m.n} delay={i * 120} variant="mask">
                <p
                  className="flex items-baseline gap-3 font-display text-[clamp(1.7rem,7.5vw,5.5rem)] font-normal leading-[1.08] tracking-tight md:gap-8"
                  style={{ color: m.color }}
                >
                  <span className="text-[0.32em] tabular-nums text-ink-soft">
                    {m.n}
                  </span>
                  {m.line}
                </p>
              </Reveal>
            ))}
            <Reveal delay={160}>
              <p className="mt-10 max-w-[52ch] text-[clamp(1.05rem,2vw,1.3rem)] text-ink-soft">
                Anyone can demo an agent. Keeping one alive when nobody is
                watching is the actual job, guardrails and approvals and the
                unglamorous parts. That is the half I build.
              </p>
            </Reveal>
          </div>
        </section>

        {/* 3b — TOOLKIT · scrolling strip ───────────────── */}
        <section className="border-y border-ink/10 py-6">
          <Marquee items={toolkit} />
        </section>

        {/* 4 — WORK · one featured + slim list ──────────── */}
        <section
          id="work"
          className="bg-paper-2 px-[clamp(20px,5vw,64px)] py-28"
        >
          <div className="mx-auto max-w-content">
            <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
              <WordReveal
                text="Muddy input in, sorted certainty out."
                className="max-w-[18ch] font-display text-[clamp(2.2rem,6vw,4rem)] font-normal leading-[1]"
              />
              <Reveal delay={200}>
                <Link
                  href="/work"
                  className="group shrink-0 text-sm font-semibold underline decoration-coral decoration-2 underline-offset-4 hover:text-coral"
                >
                  All work{" "}
                  <span className="inline-block transition-transform duration-350 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </Reveal>
            </div>

            {/* featured */}
            <Reveal variant="scale">
              <Link
                href={`/work/${featured.slug}`}
                className="group grid items-center gap-8 md:grid-cols-2"
              >
                <div className="overflow-hidden rounded-[24px] shadow-soft">
                  <img
                    src={featured.image}
                    alt={featured.title}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/11] w-full object-cover transition-transform duration-700 ease-reveal group-hover:scale-[1.04]"
                  />
                </div>
                <div>
                  <span
                    className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.22em]"
                    style={{ color: featured.accent }}
                  >
                    <span>Featured</span>
                    <span className="h-3 w-px bg-ink/25" />
                    <span>{featured.org}</span>
                  </span>
                  <h3 className="mt-3 font-display text-[clamp(1.8rem,4vw,3rem)] leading-[1.02]">
                    {featured.title}
                  </h3>
                  <p className="mt-4 max-w-[42ch] text-[clamp(1.05rem,2vw,1.2rem)] text-ink-soft">
                    {featured.tagline}
                  </p>
                  <span className="mt-6 inline-block text-sm font-semibold transition-transform duration-350 group-hover:translate-x-1.5">
                    Read the build →
                  </span>
                </div>
              </Link>
            </Reveal>

            {/* the rest, as a slim list */}
            <div className="mt-14">
              {rest.map((p, i) => (
                <Reveal key={p.slug} delay={i * 70} variant="left">
                  <Link
                    href={`/work/${p.slug}`}
                    className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-5 border-t border-ink/15 py-5 last:border-b md:grid-cols-[3rem_1.4fr_1.4fr_2rem] md:gap-8"
                  >
                    {/* Accent wipe on hover, from the left. */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 -left-4 -right-4 origin-left scale-x-0 rounded-lg opacity-0 transition-all duration-500 ease-reveal group-hover:scale-x-100 group-hover:opacity-100"
                      style={{ background: `${p.accent}18` }}
                    />
                    <span
                      className="relative font-display text-lg"
                      style={{ color: p.accent }}
                    >
                      {String(i + 2).padStart(2, "0")}
                    </span>
                    <h4 className="relative font-display text-[clamp(1.2rem,2.4vw,1.7rem)] leading-tight transition-transform duration-350 group-hover:translate-x-1">
                      {p.title}
                    </h4>
                    <p className="relative hidden text-sm text-ink-soft md:block">
                      {p.tagline}
                    </p>
                    <span className="relative hidden text-xl text-ink-soft transition-all duration-350 group-hover:translate-x-1.5 group-hover:text-ink md:block">
                      →
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5 — THE CATCHES · three-column proof of judgment ── */}
        <section id="catches" className="px-[clamp(20px,5vw,64px)] py-28">
          <div className="mx-auto max-w-content">
            <Reveal>
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-ink-soft">
                The unglamorous half
              </p>
            </Reveal>
            <WordReveal
              text="Three things I caught that nobody asked me to look for."
              className="mb-14 max-w-[24ch] font-display text-[clamp(2rem,5.5vw,3.6rem)] font-normal leading-[1.04]"
            />
            <div className="grid gap-x-10 gap-y-10 md:grid-cols-3">
              {catches.map((c, i) => (
                <Reveal
                  key={c.n}
                  delay={i * 130}
                  variant="up"
                  className={i > 0 ? "md:border-l md:border-l-ink/12 md:pl-10" : ""}
                >
                  <div
                    className="group border-t-[3px] pt-6 transition-transform duration-500 ease-reveal hover:-translate-y-1"
                    style={{ borderTopColor: c.color }}
                  >
                    <span
                      className="font-display text-2xl"
                      style={{ color: c.color }}
                    >
                      {c.n}
                    </span>
                    <p className="mt-3 font-display text-[clamp(1.25rem,2.1vw,1.6rem)] leading-[1.15]">
                      {c.bug}
                    </p>
                    <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">
                      {c.fix}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 6 — EXPERIENCE · giant pull-figure ───────────── */}
        <section
          id="experience"
          className="bg-paper-2 px-[clamp(20px,5vw,64px)] py-28"
        >
          <div className="mx-auto grid max-w-content items-center gap-x-12 gap-y-6 md:grid-cols-[auto_1fr]">
            <Reveal variant="scale">
              <p className="font-display text-[clamp(3.4rem,15vw,11rem)] leading-[0.85] tracking-tight text-coral">
                ₹20<span className="block text-[0.42em] text-ink">crore</span>
              </p>
            </Reveal>
            <Reveal variant="right" delay={140}>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink-soft">
                Experience
              </p>
              <h2 className="mt-3 max-w-[22ch] font-display text-[clamp(1.8rem,4vw,2.8rem)] font-normal leading-[1.08]">
                The deal system I built end to end carried a mandate worth up to
                ₹20 crore.
              </h2>
              <p className="mt-4 max-w-[48ch] text-ink-soft">
                First hire at Akroventures. I built the tech from zero, intake
                to AI deal analysis to tokenized approvals, and it has run 200+
                leads. Before that: agentic AI at Oyelabs, automation agents at
                Halo Interiors.
              </p>
              <Link
                href="/about"
                className="mt-7 inline-block rounded-full border-[1.5px] border-ink px-7 py-3.5 text-sm font-semibold transition-all duration-350 ease-reveal hover:-translate-y-0.5 hover:bg-ink hover:text-paper"
              >
                Read the full story
              </Link>
            </Reveal>
          </div>
        </section>

        {/* 7 — CONTACT · color-block finale ─────────────── */}
        <section
          id="contact"
          className="on-color bg-coral px-[clamp(20px,5vw,64px)] py-28 text-paper"
        >
          <div className="mx-auto max-w-content">
            <WordReveal
              text="The next thing is not here yet. I am already moving toward it."
              className="max-w-[18ch] font-display text-[clamp(2rem,7vw,5rem)] font-normal leading-[1]"
            />
            <Reveal delay={260}>
              <p className="mt-6 max-w-[46ch] text-[clamp(1.1rem,2vw,1.35rem)] text-paper/90">
                Looking for a team where I build the AI layer and own what it
                does. Agentic AI, automation, founding engineer. Remote,
                anywhere.
              </p>
              <div className="mt-9 flex flex-wrap gap-3">
                <a
                  href="mailto:goyalpari70@gmail.com"
                  className="rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-all duration-350 ease-reveal hover:-translate-y-0.5 hover:shadow-soft"
                >
                  goyalpari70@gmail.com
                </a>
                <Link
                  href="/contact"
                  className="rounded-full border-[1.5px] border-paper px-7 py-3.5 text-sm font-semibold transition-all duration-350 ease-reveal hover:-translate-y-0.5 hover:bg-paper hover:text-coral"
                >
                  Get in touch
                </Link>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
