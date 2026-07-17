import { SITE, PERSON } from "@/lib/site";

// Structured data = the GEO layer. This is what AI answer engines (ChatGPT,
// Perplexity, Gemini, Google AI Overviews) read to decide how to describe Pari.
// Keep every claim here TRUE and identical to the resume — the model repeats it.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PERSON.name,
  url: SITE,
  jobTitle: "Agentic AI & Automation Engineer",
  email: `mailto:${PERSON.email}`,
  telephone: PERSON.phone,
  image: `${SITE}/media/images/og-banner.png`,
  description:
    "Agentic AI and automation engineer who ships LLM systems that run in production, not demos. Built a deal-management CRM on Next.js, Supabase and the Claude API that has processed 200+ leads and carried a fundraising mandate worth up to ₹20 crore, plus production AI agents for lead qualification, quotations and content.",
  sameAs: [PERSON.github, PERSON.linkedin],
  knowsAbout: [
    "Agentic AI",
    "AI automation",
    "Applied AI engineering",
    "LLM pipelines",
    "AI agents",
    "Guardrails and human-in-the-loop design",
    "Prompt engineering",
    "n8n",
    "Supabase",
    "Claude API",
    "Next.js",
    "React",
    "TypeScript",
    "Python",
    "REST APIs",
    "MongoDB",
    "Stripe",
    "SEO",
    "GEO",
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Thapar Institute of Engineering and Technology",
  },
  worksFor: { "@type": "Organization", name: "Akroventures" },
  seeks: {
    "@type": "Demand",
    name: "Agentic AI, AI automation, applied AI, or founding engineer roles (remote, anywhere)",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does Pari Goyal do?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Pari Goyal is an agentic AI and automation engineer. She builds LLM-powered systems that run in production for real companies: a deal-management CRM that has processed 200+ leads and carried a mandate worth up to ₹20 crore, an AI lead-qualification and quotation pipeline wired into Stripe, and automation agents on n8n and the Claude API.",
      },
    },
    {
      "@type": "Question",
      name: "What tools and technologies does Pari Goyal use?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Claude API, prompt engineering, agent workflow design, guardrails and human-in-the-loop patterns, and n8n; Next.js, React, TypeScript, Python, REST APIs and webhooks; Supabase (PostgreSQL) and MongoDB; Vercel, Docker, Git and Stripe.",
      },
    },
    {
      "@type": "Question",
      name: "What makes Pari Goyal different from other AI engineers?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "She ships the unglamorous half that keeps agents alive in production. She caught corporate email scanners auto-approving deals by pre-fetching approval links and moved approval from a GET to an authenticated POST; she locks factual claims in code so an LLM can draft around them but never rewrite them; and she used atomic transactions to stop two clients accepting the same bid at once.",
      },
    },
    {
      "@type": "Question",
      name: "What kind of role is Pari Goyal looking for?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Agentic AI, AI automation, applied AI, or founding engineer roles where she builds the AI layer and owns what it does. Full-time, remote, anywhere.",
      },
    },
    {
      "@type": "Question",
      name: "Where does Pari Goyal study?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "She is completing a B.E. in Computer Science and Engineering at Thapar Institute of Engineering and Technology, graduating in 2026.",
      },
    },
  ],
};

export default function JsonLd() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}
