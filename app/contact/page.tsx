/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Accordion from "@/components/Accordion";
import Footer from "@/components/Footer";
import HeroMedia from "@/components/HeroMedia";
import Reveal from "@/components/Reveal";
import WordReveal from "@/components/WordReveal";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Pari Goyal, agentic AI and automation engineer. Open to agentic AI, AI automation, and founding engineer roles. Remote, anywhere. Email goyalpari70@gmail.com.",
};

const faqs = [
  {
    q: "What does Pari actually do?",
    a: "I build agentic AI systems that run in production, not demos. A deal-management CRM on Next.js, Supabase and the Claude API that has processed 200+ leads and carried a mandate worth up to ₹20 crore. An AI lead-qualification and quotation pipeline wired into Stripe. Automation agents that quietly delete the work nobody should be doing by hand.",
  },
  {
    q: "What kind of role are you looking for?",
    a: "Agentic AI, AI automation, applied AI, or founding engineer, where I build the AI layer and own what it does. Full-time, remote, anywhere. I work best where I own an outcome end to end, not where I am handed tickets.",
  },
  {
    q: "What makes you different from every other AI engineer right now?",
    a: "Anyone can demo an agent. I ship the half that keeps it alive: I caught email scanners auto-approving deals by pre-fetching the approve link and moved approval onto an authenticated POST; I lock factual claims in code so the model can draft around them but never rewrite them; I used atomic transactions to stop two clients accepting the same bid at once. Guardrails, approvals, the boring parts.",
  },
  {
    q: "What tools and technologies do you use?",
    a: "Claude API, prompt engineering, agent workflow design, guardrails and human-in-the-loop patterns, and n8n. Next.js, React, TypeScript, Python, REST APIs and webhooks. Supabase and MongoDB. Vercel, Docker, Stripe.",
  },
  {
    q: "Where are you studying?",
    a: "I am completing a B.E. in Computer Science and Engineering at Thapar Institute of Engineering and Technology, graduating in 2026.",
  },
];

export default function Contact() {
  return (
    <>
      <main id="main" className="overflow-x-hidden">
        {/* HERO · full-height kintsugi ───────────────────── */}
        <section className="relative flex min-h-[100svh] items-center overflow-hidden py-28">
          <HeroMedia
            poster="/media/animations/02-about-kintsugi-poster.webp"
            anim="/media/animations/02-about-kintsugi.webp"
            alt="Broken ceramic pieces rejoining with the cracks filled in gold, in the style of kintsugi"
            parallax={70}
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-paper via-paper/90 to-paper/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-paper/75 via-transparent to-paper/30" />
          <div className="relative z-10 mx-auto w-full max-w-content px-[clamp(20px,5vw,64px)]">
            <Reveal variant="blur">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink-soft">
                Contact
              </p>
            </Reveal>
            <WordReveal
              as="h1"
              text="The next thing is not here yet. I am already moving toward it."
              step={60}
              delay={110}
              className="mt-5 max-w-[18ch] font-display text-[clamp(2rem,6.5vw,4.6rem)] font-normal leading-[1] tracking-tight"
            />
            <Reveal delay={480}>
            <p className="mt-6 max-w-[48ch] text-[clamp(1.05rem,2vw,1.35rem)] text-ink/80">
              B.E. Computer Science, Thapar Institute, graduating 2026. Looking
              for a team where I build the AI layer and own what it does.
              Remote, anywhere.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="mailto:goyalpari70@gmail.com"
                className="rounded-full bg-ink px-7 py-3.5 text-sm font-semibold text-paper transition-transform hover:-translate-y-0.5"
              >
                goyalpari70@gmail.com
              </a>
              <a
                href="tel:+916284013296"
                className="rounded-full border-[1.5px] border-ink px-7 py-3.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
              >
                +91 62840 13296
              </a>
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
        </section>

        {/* FAQ · accordion ───────────────────────────────── */}
        <section className="bg-paper-2 px-[clamp(20px,5vw,64px)] py-24">
          <div className="mx-auto max-w-content">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-ink-soft">
                FAQ
              </p>
            </Reveal>
            <WordReveal
              text="The short answers."
              className="mb-10 mt-3 font-display text-[clamp(2rem,5vw,3.4rem)] font-normal leading-[1.04]"
            />
            <Reveal delay={140}>
              <Accordion items={faqs.map((f) => ({ q: f.q, a: f.a }))} />
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
