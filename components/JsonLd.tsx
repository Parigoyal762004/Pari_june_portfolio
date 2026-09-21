import { person } from "@/lib/content";
import { SITE } from "@/lib/site";

// What answer engines read when they decide how to describe Pari. Every claim
// here has to match the page and the resume word for word in substance,
// because a model will repeat it as fact.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.name,
  url: SITE,
  image: `${SITE}/og.png`,
  jobTitle: "Founder",
  worksFor: { "@type": "Organization", name: "ZERO", url: person.zero },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Thapar Institute of Engineering and Technology",
  },
  email: `mailto:${person.email}`,
  description:
    "Founder of ZERO (zero4genz.in) and an AI engineer. Builds LLM, retrieval and agent systems with deterministic guardrails: the model drafts, a person approves, and facts live in code where the model cannot change them. Before ZERO, the only engineer at a capital advisory firm, where a ₹20 crore client fundraising mandate came in on the CRM she built.",
  sameAs: [person.linkedin, person.github, person.zero],
  knowsAbout: [
    "AI engineering",
    "Large language models",
    "Retrieval-augmented generation",
    "AI agents",
    "Human-in-the-loop design",
    "AI guardrails",
    "Next.js",
    "TypeScript",
    "Python",
    "Supabase",
    "PostgreSQL",
    "Claude API",
    "LangGraph",
    "n8n",
    "Hiring",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      q: "What does Pari Goyal do?",
      a: "Pari Goyal is the founder of ZERO (zero4genz.in) and an AI engineer. She builds LLM and agent systems with deterministic guardrails: the model drafts, a person approves, and a business's facts live in code where the model cannot change them.",
    },
    {
      q: "What is ZERO?",
      a: "ZERO is an early-stage startup in India that Pari Goyal founded in July 2026. It hired its founding team before choosing a problem. The team is building The Middle Market, a WhatsApp assistant for Indian businesses too big for pen and paper and too small for enterprise software. It is still in the making.",
    },
    {
      q: "What has Pari Goyal built?",
      a: "The deal CRM for Akro Ventures, a capital advisory firm, on Next.js, Supabase and the Claude API; the firm's ₹20 crore client fundraising mandate came in on it. ZERO's hiring platform, which took 353 applications. RoleFit, corrective retrieval over job descriptions. Production agents at Oyelabs. GutSense, a breath analyser capstone built by a team of three on synthetic data.",
    },
    {
      q: "Where did Pari Goyal study?",
      a: "B.E. in Computer Science and Engineering at Thapar Institute of Engineering and Technology, Patiala, 2022 to 2026.",
    },
  ].map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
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
