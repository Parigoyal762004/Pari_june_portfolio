/**
 * Every word on the site lives in this file. Components are layout only.
 *
 * The site is a series about one year, told in seasons that are also the
 * actual seasons of north India, November 2025 to now. Each season has its own
 * colour, and the player bar at the bottom of the page is the colour script.
 *
 * Voice rules. `npm run check` enforces the first two and fails the build.
 *  - No em dashes or en dashes anywhere, including date ranges. Use "to".
 *  - No middle dots joining meta strings. Use a comma or a new line.
 *  - No "not X, it's Y" and no balanced rhetorical contrast of any kind.
 *    State the thing. Move on.
 *  - Body copy is sentence case and first person. Commentary (the subtitles)
 *    is lowercase, the way Pari actually types.
 *  - Say "zero4genz" in commentary, the way she says it out loud. The company
 *    name in body copy is ZERO.
 *  - Never write a number that has not been checked. ZERO's hiring numbers come
 *    from public.zero_candidates, last queried 21 Sep 2026.
 *  - Nothing internal about ZERO: no customer counts, no killed ideas, no
 *    names from the team. zero4genz.in is the ceiling on what is public.
 */

export type Script =
  | { kind: "p"; text: string }
  | { kind: "insert"; label: string; figure: string; caption: string }
  | { kind: "dialogue"; who: string; paren?: string; text: string };

export type Episode = {
  /** Scene number, printed in both margins the way a shooting script does. */
  code: string;
  /** The screenplay scene heading. */
  slug: string;
  /** The line you'd remember. It is the heading of the scene. */
  title: string;
  when: string;
  role?: string;
  script: Script[];
  stack?: string[];
  /** A deep-dive page under /episodes, if this scene has one. */
  episode?: string;
  link?: { href: string; label: string };
  /** What the date readout in the player shows while this scene is on screen. */
  stamp: string;
  /** Pari's commentary, shown as a subtitle when the scene reaches the middle. */
  say?: string;
};

export type Season = {
  n: number;
  id: string;
  name: string;
  span: string;
  title: string;
  /** Card colour, the text on it, and a darker version for use on paper. */
  color: string;
  on: string;
  accent: string;
  /** A lighter stand-in for the reel, where a dark card colour would vanish
   *  against the dark bar. */
  reel?: string;
  tone: "light" | "dark";
  /** A caption over the card, the way a film puts a place or time on screen. */
  super?: string;
  say?: string;
  episodes: Episode[];
};

export const person = {
  name: "Pari Goyal",
  deva: "परी",
  email: "goyalpari70@gmail.com",
  zeroEmail: "founder@zero4genz.in",
  linkedin: "https://www.linkedin.com/in/pari-goyal-b9946a216/",
  github: "https://github.com/Parigoyal762004",
  zero: "https://www.zero4genz.in",
  resume: "/Pari_Goyal_Resume.pdf",
};

/**
 * Page one of the screenplay. `name` marks the action line whose first words
 * are the character's name in capitals, the way a script introduces someone.
 * On scroll, that name grows into the title card.
 */
export const coldOpen = {
  fadeIn: "FADE IN:",
  slug: "INT. PARI'S ROOM - NIGHT",
  name: "PARI GOYAL",
  intro: ", 22, runs a company called ZERO. Eight people. No office.",
  action: [
    "She builds AI systems that know what they aren't allowed to do.",
    "A year ago she hadn't had her first job.",
  ],
  character: "PARI",
  paren: "(to camera)",
  line: "One year, five seasons. Scroll.",
  cut: "CUT TO:",
};

export const titleCard = {
  line: "Five seasons so far.",
  span: "November 2025 to now",
  say: "hi. this is my year, as a show.",
};

export const seasons: Season[] = [
  {
    n: 1,
    id: "winter",
    name: "Winter",
    span: "Nov 2025 to Jan 2026",
    title: "First jobs",
    // The cold open is set now, so the series starts as a flashback.
    super: "Ten months earlier",
    color: "#D3D8D7",
    on: "#1B2023",
    accent: "#4F5D63",
    tone: "light",
    say: "final year of college. i started working before it ended.",
    episodes: [
      {
        code: "S1E1",
        slug: "INT. HALO INTERIORS, DUBAI (REMOTE) - DAY",
        title: "Agents for an interiors firm in Dubai",
        when: "Nov 2025",
        role: "Marketing and AI automation, remote",
        stamp: "Nov 2025",
        script: [
          {
            kind: "p",
            text: "My first job. The team handled video across platforms by hand: download it, pull the metadata, write the captions, log it all in a spreadsheet.",
          },
          {
            kind: "p",
            text: "I built Claude and n8n agents that ran the whole thing, then spent most of the month on the parts that broke. Rate limits. Tools that disagreed with each other. Logic that had to be split into modules before it held.",
          },
        ],
        stack: ["Claude", "n8n", "REST APIs"],
        say: "one month. lesson one: if the work stops growing you, leave.",
      },
      {
        code: "S1E2",
        slug: "INT. THAPAR INSTITUTE, PATIALA - DAY",
        title: "A breath test for your gut",
        when: "Submitted Dec 2025",
        role: "Final-year capstone, team of three",
        stamp: "Dec 2025",
        episode: "gutsense",
        script: [
          {
            kind: "p",
            text: "GutSense is a handheld breath analyser for gut conditions like SIBO and IBS. Three gas sensors for hydrogen, methane and ammonia sit on an ESP32 and stream over Bluetooth to an Android app in Kotlin.",
          },
          {
            kind: "p",
            text: "A Random Forest reads the breath. Clinical threshold rules run next to it, so a prediction on its own is never the answer.",
          },
          {
            kind: "insert",
            label: "INSERT - THE TEST SET",
            figure: "85.8%",
            caption:
              "accuracy on held-out data, from 1,200 synthetic samples. There was no patient data and no clinical validation. The report says so, and so do I.",
          },
          { kind: "p", text: "Built with Daisy and Akashdeep Singh." },
        ],
        stack: ["ESP32", "Kotlin", "Jetpack Compose", "Flask", "scikit-learn"],
        say: "team of three, synthetic data. both facts stay in every telling.",
      },
      {
        code: "S1E3",
        slug: "INT. NYOTA - DAY",
        title: "A gifting brand, from the business side",
        when: "Jan 2026",
        role: "Co-founder",
        stamp: "Jan 2026",
        script: [
          {
            kind: "p",
            text: "A premium gifting brand I co-founded. I did the sourcing, the pricing, the vendors and the curation, and worked out which products were worth stocking at all.",
          },
        ],
        say: "spreadsheets, vendors, margins. zero code.",
      },
    ],
  },
  {
    n: 2,
    id: "spring",
    name: "Spring",
    span: "Feb to Apr 2026",
    title: "The first agents",
    color: "#EDC233",
    on: "#211A08",
    accent: "#7A5E00",
    tone: "light",
    say: "two internships at the same time. one of the companies shut down.",
    episodes: [
      {
        code: "S2E1",
        slug: "INT. SCOUTNEXA - DAY",
        title: "An MVP, some users, then a shutdown",
        when: "Feb to Mar 2026",
        role: "Product intern, remote",
        stamp: "Feb 2026",
        script: [
          {
            kind: "p",
            text: "A platform connecting startups and corporates. I researched competitors across Crunchbase to sharpen the problem statement, shipped an MVP with no-code tools in a few weeks, and talked to the first users.",
          },
          { kind: "p", text: "Then the founder shut the company down." },
        ],
        say: "startups are fragile. that's the deal.",
      },
      {
        code: "S2E2",
        slug: "INT. OYELABS - DAY",
        title: "First agents with real customers on the other end",
        when: "Feb to Apr 2026",
        role: "Agentic AI intern",
        stamp: "Mar 2026",
        episode: "oyelabs-agents",
        script: [
          {
            kind: "p",
            text: "Built on n8n, Supabase and the Claude and OpenAI APIs, for live client projects. One pipeline took a lead from a form, checked it against the leads we already had, sorted it hot, warm or cold, drafted a quotation, and sent it to a manager to approve before anything reached the customer.",
          },
          {
            kind: "p",
            text: "I also built the SOP system the team ran on. A workflow moves through a set of Markdown files one stage at a time, and each stage states its risks and its pass or fail criteria before anything runs.",
          },
          {
            kind: "insert",
            label: "INSERT - WHAT THE MANAGERS GOT BACK",
            figure: "20+ hrs",
            caption: "a week they had been spending checking work by hand.",
          },
        ],
        stack: ["n8n", "Supabase", "Claude API", "OpenAI API", "Stripe"],
        say: "this is where i learned the model drafts and a person decides.",
      },
    ],
  },
  {
    n: 3,
    id: "summer",
    name: "Summer",
    span: "Apr to Jun 2026",
    title: "A firm that ran on paper",
    color: "#DD5337",
    on: "#1C0D08",
    accent: "#B03A20",
    tone: "light",
    say: "the big one.",
    episodes: [
      {
        code: "S3E1",
        slug: "INT. AKRO VENTURES - DAY",
        title: "The only engineer",
        when: "Apr to Jun 2026",
        role: "Technology and operations, first technical hire",
        stamp: "Apr 2026",
        episode: "akro-deal-platform",
        script: [
          {
            kind: "p",
            text: "A capital advisory firm with no software at all. In three months I shipped two versions of its website, and then the platform the business runs on.",
          },
          {
            kind: "p",
            text: "The deal CRM has a public intake form, CSV bulk upload that copes with whatever the columns are called, a Claude summary of every deal, and a hot, warm or cold call on each one. The model drafts. It never sends. Every outgoing email waits for a person to approve it on a single-use link, and the firm's facts live in code where the model can't reach them, so it can't invent them either.",
          },
          {
            kind: "insert",
            label: "INSERT - WHAT CAME IN ON IT",
            figure: "₹20 crore",
            caption:
              "the client fundraising mandate the firm won on the CRM that replaced its paper process. 200+ startup leads went through it.",
          },
        ],
        stack: ["Next.js", "Supabase", "PostgreSQL", "Claude API"],
        say: "they ran on paper when i got there. actual paper.",
      },
      {
        code: "S3E2",
        slug: "INT. AKRO VENTURES - LATER",
        title: "The unglamorous half",
        when: "Apr to Jun 2026",
        stamp: "Jun 2026",
        episode: "akro-deal-platform",
        script: [
          {
            kind: "p",
            text: "An n8n pipeline reads the news every morning and hands over posts that are ready to go, so daily content became a ten-minute review. I also took the firm from near-zero search visibility to being described correctly in Google and in AI answer engines.",
          },
          {
            kind: "p",
            text: "The bug I'd pick if you asked for one: corporate email scanners open every link in an email to check it for phishing. Our approve links were plain GET requests, so the scanners were approving deals by themselves. Approval moved to an authenticated POST.",
          },
          {
            kind: "insert",
            label: "INSERT - SAVED EVERY WEEK",
            figure: "~10 hrs",
            caption: "of content work, gone to a pipeline.",
          },
        ],
        stack: ["n8n", "JSON-LD", "llms.txt"],
        say: "nobody asked me to look for that one.",
      },
    ],
  },
  {
    n: 4,
    id: "monsoon",
    name: "Monsoon",
    span: "Jul to Sep 2026",
    title: "Starting from zero",
    color: "#33404D",
    on: "#E6EBEE",
    accent: "#33404D",
    reel: "#5B6B7C",
    tone: "dark",
    say: "graduated in july. by the 31st, people were applying to my company.",
    episodes: [
      {
        code: "S4E1",
        slug: "INT. PARI'S ROOM - NIGHT",
        title: "I asked my rejections what they had in common",
        when: "Jul 2026",
        role: "Personal project, live",
        stamp: "Jul 2026",
        episode: "rolefit",
        script: [
          {
            kind: "p",
            text: "I was applying to AI engineering roles and getting skill-mismatch rejections without ever being told which skill. The job descriptions were sitting in my browser history the whole time. So I put them in a database and asked them.",
          },
          {
            kind: "dialogue",
            who: "ROLEFIT",
            text: "Retrieval-augmented generation appears in 7 of the 9 rejections and 1 of the 4 that replied.",
          },
          {
            kind: "p",
            text: "Before it answers, a grader checks whether the retrieved chunks can answer the question at all. If they can't, it rewrites the query and tries again. After two misses it says the corpus doesn't cover it. That last branch is the point.",
          },
        ],
        stack: ["Python", "LangGraph", "Supabase", "Postgres full-text", "Groq"],
        link: { href: "https://rolefit-wine.vercel.app", label: "rolefit-wine.vercel.app" },
        say: "the answer was rag. the tool that told me was also rag.",
      },
      {
        code: "S4E2",
        slug: "INT. ZERO4GENZ.IN - NIGHT",
        title: "Hiring before deciding",
        when: "From 31 Jul 2026",
        role: "Founder, ZERO",
        stamp: "Aug 2026",
        episode: "zero-hiring-platform",
        script: [
          {
            kind: "p",
            text: "ZERO started with one bet: pick the team first, then pick the problem together. I hired founding builders and let them help choose what we build.",
          },
          {
            kind: "p",
            text: "I wrote the hiring platform myself in under a week, on Next.js, Supabase, Resend and Calendly. Every candidate gets a single-use link, so a forwarded URL can't take somebody else's interview slot, and row-level security lets an applicant write their own row and read nobody else's.",
          },
          {
            kind: "insert",
            label: "INSERT - WHO APPLIED",
            figure: "353",
            caption:
              "applications to a company that had no product yet. 96 assignments reviewed, 123 interviews booked, 8 people hired.",
          },
        ],
        stack: ["Next.js", "TypeScript", "Supabase", "Resend", "Calendly"],
        say: "no funding, no product. 353 people applied anyway.",
      },
    ],
  },
  {
    n: 5,
    id: "autumn",
    name: "Autumn",
    span: "Sep 2026 to now",
    title: "In the making",
    color: "#25233F",
    on: "#F2E5CC",
    accent: "#3D3A66",
    reel: "#4A4678",
    tone: "dark",
    say: "this season is still airing.",
    episodes: [
      {
        code: "S5E1",
        slug: "INT. ZERO - DAY",
        title: "The Middle Market",
        when: "Aug 2026 to now",
        role: "Founder, team of eight",
        stamp: "Now",
        script: [
          {
            kind: "p",
            text: "Eight people across India, in engineering, business and marketing. Everyone writes an update every evening, and anyone can argue with a target in the open.",
          },
          {
            kind: "p",
            text: "We're building an assistant on WhatsApp for businesses too big for pen and paper and too small for enterprise software. It answers customers from the business's own records and hands the chat to the owner when it isn't sure. It's still in the making.",
          },
        ],
        link: { href: "https://www.zero4genz.in/middle-market", label: "zero4genz.in/middle-market" },
        say: "eight people, one slack, an update from everyone every evening.",
      },
      {
        code: "S5E2",
        slug: "INT. PARI'S ROOM - LATER",
        title: "Off camera",
        when: "Most evenings",
        stamp: "Now",
        script: [{ kind: "p", text: "Piano. Guitar. Singing. Reading, on purpose now." }],
        say: "no streaks, no goals. just practice.",
      },
    ],
  },
];

/** The Hindi film interval, placed where the year turns from jobs to ZERO. */
export const interval = {
  en: "Interval",
  hi: "इंटरवल",
  stamp: "Jul 2026",
  say: "half time. the second half starts with my own company.",
};

export const specials = {
  title: "Special features",
  intro: "Things I built for myself. Nobody asked for them.",
  stamp: "Extras",
  say: "most of these started because something was annoying me.",
  items: [
    {
      name: "Doorway",
      when: "Jul 2026",
      text: "A phone app that shows me one thing to do. There's no list view anywhere, no timer and no streak. If I'm stuck, it shrinks the step until I can start it.",
    },
    {
      name: "Life Portal",
      when: "Aug 2026",
      text: "A daily check-in across five parts of my life, with voice input. No scoreboards and no streaks, on purpose.",
    },
    {
      name: "Shatavri",
      when: "Feb 2026",
      text: "Turns a huge PDF, like the Economic Survey, into study notes. Python does the splitting, combining and typesetting, and the model summarises one chapter at a time, so nothing ever overflows a context window.",
    },
    {
      name: "ContextSnap",
      when: "Jan 2026",
      text: "A small CLI that gathers the decisions scattered across my LLM chats into one Markdown file I can paste into the next one. Python standard library only.",
    },
  ],
};

export const nextSeason = {
  n: 6,
  id: "next",
  name: "Next",
  span: "Now, unscheduled",
  title: "Something I'm trying",
  body: "One thread has started. I'm building the systems I used to build inside companies for small businesses directly, the ones that run on WhatsApp with nobody technical in the building. A product catalogue that sends the order, a paper register turned into a tool, a jeweller's prices that move with the day's gold rate. It's early, and a few other things are running at the same time, so I don't know which one this season is about yet.",
  link: { href: "https://pari-builds.vercel.app", label: "the work so far" },
  invite: "If you want to be in it, write to me.",
  stamp: "Next",
  say: "started this one. casting's still open.",
};

export const credits = {
  rows: [
    { role: "A series by", names: ["Pari Goyal"] },
    { role: "GutSense, with", names: ["Daisy", "Akashdeep Singh"] },
    { role: "ZERO, with", names: ["a team of eight"] },
    { role: "Special thanks", names: ["all 353 people who applied to ZERO"] },
    { role: "Type", names: ["Anek, by Ek Type, Mumbai", "Courier Prime, by Alan Dague-Greene"] },
    { role: "Colour", names: ["the seasons of north India"] },
    { role: "Keyboard", names: ["K plays, C toggles commentary", "J and L skip a scene"] },
    { role: "Last updated", names: ["21 September 2026"] },
  ],
  stamp: "Fin",
};

/**
 * "Previously on." A visitor who comes back sees every entry dated after
 * their last visit. Add a line here whenever something real changes, newest
 * last, date as YYYY-MM-DD. Nothing else needs touching.
 */
export const previously: { date: string; text: string }[] = [
  { date: "2026-09-21", text: "This site became a series." },
];

export type DeepDive = {
  slug: string;
  code: string;
  season: number;
  title: string;
  slugLine: string;
  when: string;
  role: string;
  description: string;
  sections: { heading: string; body?: string[]; list?: string[] }[];
  quote?: { who: string; text: string };
  stack: string[];
  links?: { href: string; label: string }[];
};

/** Deep dives, in the order they happen in the series. */
export const episodes: DeepDive[] = [
  {
    slug: "gutsense",
    code: "S1E2",
    season: 1,
    title: "A breath test for your gut",
    slugLine: "INT. THAPAR INSTITUTE, PATIALA - DAY",
    when: "Submitted December 2025",
    role: "Final-year capstone, team of three",
    description:
      "GutSense, a handheld breath analyser for gastrointestinal screening: three gas sensors on an ESP32, an Android app, a Flask API and a Random Forest checked by clinical rules. Built by Pari Goyal, Daisy and Akashdeep Singh at Thapar.",
    sections: [
      {
        heading: "What it is",
        body: [
          "A handheld breath analyser for gastrointestinal screening, aimed at conditions like SIBO and IBS. It was my final-year capstone at Thapar Institute, built by a team of three: Daisy, Akashdeep Singh and me, mentored by Dr. Maninder Kaur.",
        ],
      },
      {
        heading: "How it works",
        list: [
          "Three gas sensors on an ESP32: MQ-8 for hydrogen, MQ-2 for methane and MQ-137 for ammonia, in a 3D-printed enclosure that directs breath across them.",
          "The ESP32 streams readings over Bluetooth Low Energy to an Android app written in Kotlin and Jetpack Compose, with Room over SQLite on the phone.",
          "A stateless Flask API in Python scores each reading in under 50 ms.",
          "The model is a Random Forest, 100 trees in scikit-learn, trained on 1,200 synthetic samples, 200 per diagnostic category.",
        ],
      },
      {
        heading: "The decision I'd defend",
        body: [
          "Clinical threshold rules run deterministically alongside the model, so a prediction on its own is never the output.",
        ],
      },
      {
        heading: "The honest part",
        body: [
          "The model scored 85.8% on held-out test data. That data was synthetic. There was no patient data and no clinical validation, the report says so more than once, and so does this page.",
        ],
      },
    ],
    stack: ["ESP32", "Bluetooth Low Energy", "Kotlin", "Jetpack Compose", "Room", "Python", "Flask", "scikit-learn"],
  },
  {
    slug: "oyelabs-agents",
    code: "S2E2",
    season: 2,
    title: "First agents with real customers on the other end",
    slugLine: "INT. OYELABS - DAY",
    when: "February to April 2026",
    role: "Agentic AI intern",
    description:
      "Pari Goyal's first production AI agents at Oyelabs: a lead qualification and quotation pipeline with manager approval, and an SOP system that gave managers back 20+ hours a week.",
    sections: [
      {
        heading: "The job",
        body: [
          "My first agents with real customers on the other end, built on n8n, Supabase and the Claude and OpenAI APIs, for Oyelabs' live client projects.",
        ],
      },
      {
        heading: "The lead pipeline",
        body: [
          "A form submission triggers a second form by email. The pipeline checks Supabase for a lead we already have, and an AI layer sorts each new one hot, warm or cold. From the lead data it drafts a quotation and routes it to a manager, who approves it before it ever reaches the customer. A Stripe workflow and automatic notifications close the loop.",
        ],
      },
      {
        heading: "The SOP system",
        body: [
          "Before a workflow runs, it enters a set of structured Markdown files and moves through them stage by stage. Each stage states its risks, the resources it needs, and its pass or fail criteria. Nothing executes until the stage it is in says it can.",
          "It gave managers back more than 20 hours a week that had been going into checking work by hand.",
        ],
      },
      {
        heading: "What stuck",
        body: [
          "The model drafts and a person decides. Most of what I have built since runs on that rule.",
        ],
      },
    ],
    stack: ["n8n", "Supabase", "Claude API", "OpenAI API", "Stripe", "Markdown"],
  },
  {
    slug: "akro-deal-platform",
    code: "S3E1",
    season: 3,
    title: "The only engineer",
    slugLine: "INT. AKRO VENTURES - DAY",
    when: "April to June 2026",
    role: "Technology and operations, first technical hire",
    description:
      "How Pari Goyal built the deal platform for a capital advisory firm that ran on paper: intake, Claude summaries, human approval on single-use links, and the ₹20 crore mandate that came in on it.",
    sections: [
      {
        heading: "Where it started",
        body: [
          "Akro Ventures is a capital advisory firm. When I joined in April 2026 it had no software at all, and its deal process ran on paper. I was the first technical hire, and the only engineer.",
        ],
      },
      {
        heading: "What I built in three months",
        list: [
          "Two versions of the website, then the deal platform underneath the business.",
          "A public intake form for startups, plus CSV bulk upload with column-synonym mapping, so a spreadsheet's column names never have to match mine.",
          "Claude, with structured tool calls, turning each raw submission into a deal summary and a hot, warm or cold qualification.",
          "An approval flow for outreach. The model drafts founder emails. A person approves each one on a single-use link.",
          "An n8n pipeline that reads the news every morning and hands over posts ready to go. It saved about ten hours a week.",
          "Search work: metadata per route, structured data and an llms.txt. The firm went from near-zero visibility to being described correctly in Google and in AI answer engines.",
        ],
      },
      {
        heading: "The rules the model runs under",
        list: [
          "It can't send. A wrong email to a founder costs a relationship, so sending belongs to a person.",
          "It can't invent facts. The firm's claims about itself live in application code. The model writes around them and never reaches them.",
          "Approvals can't be replayed. Every token works once.",
          "Row-level security lets an anonymous visitor submit a lead and never read one.",
        ],
      },
      {
        heading: "The bug I'd pick",
        body: [
          "Corporate email scanners open every link in an incoming email to check it for phishing. The approve links were plain GET requests. So the scanners were approving deals by themselves, and nobody had clicked anything.",
          "Approval moved to an authenticated POST. Opening the link shows the draft. Only a deliberate confirmation sends it.",
        ],
      },
      {
        heading: "What happened",
        body: [
          "More than 200 startup leads went through the CRM. The firm's ₹20 crore client fundraising mandate came in on it.",
        ],
      },
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Claude API", "n8n", "Vercel"],
    links: [{ href: "https://akroventures.com", label: "akroventures.com" }],
  },
  {
    slug: "rolefit",
    code: "S4E1",
    season: 4,
    title: "I asked my rejections what they had in common",
    slugLine: "INT. PARI'S ROOM - NIGHT",
    when: "July 2026",
    role: "Personal project, live",
    description:
      "RoleFit: corrective retrieval over the job descriptions Pari Goyal applied to. Hybrid search, a grader that rewrites thin queries, and a branch that admits when the corpus doesn't know.",
    quote: {
      who: "ROLEFIT",
      text: "Retrieval-augmented generation appears in 7 of the 9 rejections and 1 of the 4 that replied. Vector databases, usually Pinecone or pgvector, appear in 6. Both are absent from every role that reached a screen.",
    },
    sections: [
      {
        heading: "Why",
        body: [
          "I was applying to a lot of AI engineering roles and getting a lot of skill-mismatch rejections without ever being told which skill. The job descriptions were sitting in my browser history the whole time, so I put them in a database and asked them directly.",
        ],
      },
      {
        heading: "How it's built",
        list: [
          "Hybrid retrieval. Dense embeddings match meaning, Postgres full-text matches rare exact words like tool names, and the two rankings fuse with Reciprocal Rank Fusion. The whole thing is one SQL function.",
          "Corrective retrieval. A grader reads the chunks before anything is generated. If they can't answer the question, it rewrites the query and retrieves again, up to twice.",
          "An admit-gap branch. Out of attempts, it says the corpus doesn't cover the question. That branch is the point.",
          "Embeddings with no embeddings vendor: gte-small, running inside a Supabase Edge Function.",
          "No database connections from serverless. Everything goes through PostgREST and security-definer functions, rate limited in Postgres.",
        ],
      },
      {
        heading: "The eval",
        body: [
          "The eval suite gates on deterministic citation validity. That is how I found the harness bug that was feeding the LLM judge the wrong input and scoring correct answers 0 out of 4.",
        ],
      },
    ],
    stack: ["Python", "LangGraph", "Supabase", "Postgres", "gte-small", "Groq"],
    links: [
      { href: "https://rolefit-wine.vercel.app", label: "rolefit-wine.vercel.app" },
      { href: "https://github.com/Parigoyal762004/rolefit", label: "Source on GitHub" },
    ],
  },
  {
    slug: "zero-hiring-platform",
    code: "S4E2",
    season: 4,
    title: "Hiring before deciding",
    slugLine: "INT. ZERO4GENZ.IN - NIGHT",
    when: "From 31 July 2026",
    role: "Founder, ZERO",
    description:
      "How Pari Goyal hired ZERO's founding team before picking the problem: a hiring platform she wrote in under a week, 353 applications, 96 assignments, 123 interviews booked and 8 people hired.",
    sections: [
      {
        heading: "The bet",
        body: [
          "ZERO started with one bet: pick the team first, then pick the problem together. I hired founding builders, mostly students and self-taught people aged 18 to 24, and let them help choose what we build.",
        ],
      },
      {
        heading: "The platform",
        body: [
          "I wrote the hiring stack myself in under a week: Next.js, Supabase, Resend and Calendly. Applications, assignments, interview booking and offers all run through it. I wrote the positioning and every line of copy candidates read.",
        ],
      },
      {
        heading: "Decisions",
        list: [
          "Every candidate gets a single-use tokenized link, so a forwarded URL can't take somebody else's interview slot.",
          "Row-level security: an applicant can write their own row and read nobody else's.",
          "Kill conditions in writing. Every product track the team works on has one before it starts.",
        ],
      },
      {
        heading: "What happened",
        body: [
          "353 people applied to a company that had no product yet. I reviewed 96 assignments, 123 interviews were booked, and 8 people joined. The team is now building The Middle Market.",
        ],
      },
    ],
    stack: ["Next.js", "TypeScript", "Supabase", "Resend", "Calendly", "Vercel"],
    links: [
      { href: "https://www.zero4genz.in", label: "zero4genz.in" },
      { href: "https://www.zero4genz.in/middle-market", label: "The Middle Market" },
    ],
  },
];

export function getEpisode(slug: string) {
  return episodes.find((e) => e.slug === slug);
}
