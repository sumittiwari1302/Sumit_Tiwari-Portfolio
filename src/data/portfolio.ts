export interface PolaroidPhoto {
  id: string;
  caption: string;
  rotation: number;
  variant: "workspace" | "portrait" | "hills";
  tag: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  meta: string;
  org: string;
  headlineLead: string;
  headlineItalic: string;
  headlineTail: string;
  subcopy: string;
  stack: string[];
  accentBg: string;
  visualKind: "agentwatch" | "swastik" | "mediflow" | "nirogi" | "leapx" | "ecsoc";
  coverImage: string;
  repoUrl: string;
  liveUrl?: string;
  href: string;
  hrefLabel: string;
}

export interface MoreWorkItem {
  title: string;
  meta: string;
  repoUrl: string;
  liveUrl?: string;
  href: string;
}

export type SnippetCategory = "All" | "AI Systems" | "Full-Stack" | "Open Source";

export interface UiSnippet {
  id: string;
  title: string;
  category: Exclude<SnippetCategory, "All">;
  label: string;
  description: string;
  kind:
    | "nirogi-card"
    | "urgency-triage"
    | "vitals-stream"
    | "swastik-fare"
    | "invoice-pdf"
    | "ecsoc-prs"
    | "leapx-ui"
    | "rift-ctf";
  liveUrl?: string;
  repoUrl?: string;
}

export interface ContextTab {
  id: string;
  label: string;
  note: string;
}

export interface PlaylistTrack {
  title: string;
  artist: string;
  duration: string;
  freq: number;
}

export const HERO_POLAROIDS: PolaroidPhoto[] = [
  {
    id: "polaroid-1",
    caption: "usually thinking about an interaction.",
    rotation: -7,
    variant: "workspace",
    tag: "Systems · Next.js + PostgreSQL",
  },
  {
    id: "polaroid-2",
    caption: "roots: pune, india.",
    rotation: 3,
    variant: "portrait",
    tag: "B.Tech CS & AI",
  },
  {
    id: "polaroid-3",
    caption: "happiest a little higher up.",
    rotation: -4.5,
    variant: "hills",
    tag: "98 PRs · ECSoC'26",
  },
];

export const HERO_EXPERIENCES = [
  {
    name: "1M1B × IBM SkillsBuild",
    badge: "AI for Sustainability Virtual Intern · AICTE · Virtual",
  },
  { name: "PW LeapX", badge: "Frontend Intern" },
];

export const FEATURED_WORK: FeaturedProject[] = [
  {
    id: "agent-watch",
    title: "AgentWatch",
    meta: "AI Observability · Agent Auditing · SaaS",
    org: "AgentWatch",
    headlineLead: "Real-time reasoning auditor catching",
    headlineItalic: "silent agent failures",
    headlineTail: "before execution breaks production",
    subcopy:
      "End-to-end observability and trace telemetry for AI agent reasoning chains and tool pipelines.",
    stack: ["Next.js", "TypeScript", "AI Agents", "Observability", "Vercel"],
    accentBg: "#181716",
    visualKind: "agentwatch",
    coverImage: "/images/work-agentwatch.jpg",
    repoUrl: "https://github.com/sumittiwari1302/AgentWatch",
    liveUrl: "https://agent-watch-mu.vercel.app/",
    href: "https://agent-watch-mu.vercel.app/",
    hrefLabel: "Visit live site",
  },
  {
    id: "swastik-cabs",
    title: "Swastik Cabs Platform",
    meta: "Web · Production · Mobility",
    org: "Swastik Cabs",
    headlineLead: "Shipping instant route quotes with",
    headlineItalic: "live Places autocomplete",
    headlineTail: "and automated GST billing",
    subcopy:
      "Production booking platform featuring dynamic fare generation, admin dispatch invoicing, and localized technical SEO.",
    stack: ["Next.js", "Tailwind CSS", "Google Maps API", "SEO", "Billing"],
    accentBg: "#f4f3ee",
    visualKind: "swastik",
    coverImage: "/images/work-swastik.jpg",
    repoUrl: "https://github.com/sumittiwari1302",
    liveUrl: "https://swastik-cab.vercel.app/",
    href: "https://swastik-cab.vercel.app/",
    hrefLabel: "Visit live site",
  },
  {
    id: "mediflow",
    title: "MediFlow AI",
    meta: "Healthcare Logistics · Forecasting · AI",
    org: "MediFlow",
    headlineLead: "Proactive medical resource allocation via",
    headlineItalic: "predictive stock forecasting",
    headlineTail: "and real-time redistribution plans",
    subcopy:
      "AI-powered healthcare supply chain platform minimizing wastage and stockouts through smart alerts.",
    stack: ["Next.js", "TypeScript", "Forecasting", "Firebase", "Healthcare"],
    accentBg: "#ece9e0",
    visualKind: "mediflow",
    coverImage: "/images/work-mediflow.jpg",
    repoUrl: "https://github.com/sumittiwari1302/MediFlow",
    liveUrl: "https://mediflow-92e6f.web.app",
    href: "https://mediflow-92e6f.web.app",
    hrefLabel: "Visit live site",
  },
  {
    id: "nirogi-g-one",
    title: "Nirogi G-One AI",
    meta: "Full-Stack · Clinical AI · Product",
    org: "Nirogi G-One",
    headlineLead: "Structuring multimodal symptoms into",
    headlineItalic: "deterministic clinical urgency",
    headlineTail: "and printable doctor cards",
    subcopy:
      "Built with Next.js 16, TypeScript, Express, PostgreSQL, Drizzle ORM, and Google Gemini for rapid clinical handover.",
    stack: ["Next.js 16", "TypeScript", "PostgreSQL", "Drizzle ORM", "Gemini"],
    accentBg: "#1a1918",
    visualKind: "nirogi",
    coverImage: "/images/work-nirogi.jpg",
    repoUrl: "https://github.com/sumittiwari1302",
    href: "https://github.com/sumittiwari1302",
    hrefLabel: "View GitHub",
  },
  {
    id: "pw-leapx",
    title: "PW LeapX Member Dashboard",
    meta: "Frontend Architecture · Production UI",
    org: "PW LeapX",
    headlineLead: "Crafting responsive member workflows and",
    headlineItalic: "high-throughput UI architecture",
    headlineTail: "with clean state synchronization",
    subcopy:
      "Engineered accessible interactive views, reusable UI primitives, and reliable data-fetching pipelines.",
    stack: ["React", "TypeScript", "Next.js", "Tailwind CSS", "REST"],
    accentBg: "#ebe8df",
    visualKind: "leapx",
    coverImage: "/images/work-leapx.jpg",
    repoUrl: "https://github.com/sumittiwari1302/member-dashboard",
    liveUrl: "https://leapx-pune.github.io/member-dashboard/",
    href: "https://leapx-pune.github.io/member-dashboard/",
    hrefLabel: "Visit live site",
  },
  {
    id: "ecsoc-26",
    title: "ECSoC'26 × CampusConnect",
    meta: "Open Source · Systems Engineering",
    org: "Rank 46 / ~13,000",
    headlineLead: "Shipping 98 merged pull requests across",
    headlineItalic: "14 open-source repositories",
    headlineTail: "in a 35-day streak",
    subcopy:
      "Sustained engineering sprint spanning TypeScript tooling, CampusConnect Next.js modules, issue triage, and production fixes.",
    stack: ["TypeScript", "Next.js", "Git", "Code Review", "Testing"],
    accentBg: "#1a1918",
    visualKind: "ecsoc",
    coverImage: "/images/work-ecsoc.jpg",
    repoUrl: "https://github.com/sumittiwari1302/CampusConnect",
    liveUrl: "https://campus-connect-ecsoc.vercel.app",
    href: "https://campus-connect-ecsoc.vercel.app",
    hrefLabel: "Visit live site",
  },
];

export const MORE_WORK: MoreWorkItem[] = [
  {
    title: "DevTrack — AI Developer Roadmap SaaS",
    meta: "AI Career Roadmap · dev-track.app",
    repoUrl: "https://github.com/sumittiwari1302/DevTrack",
    liveUrl: "https://dev-track.app",
    href: "https://dev-track.app",
  },
  {
    title: "MeetOnMemory — AI Meeting Intelligence",
    meta: "Semantic Search & Policy Versioning",
    repoUrl: "https://github.com/sumittiwari1302/MeetOnMemory",
    liveUrl: "https://meetonmemory.vercel.app",
    href: "https://meetonmemory.vercel.app",
  },
  {
    title: "HerCycle AI — PCOD Risk Prediction Platform",
    meta: "Next.js · Supabase · XGBoost · Gemini AI",
    repoUrl: "https://github.com/sumittiwari1302/hercycle-ai",
    liveUrl: "https://hercycle-ai.vercel.app",
    href: "https://hercycle-ai.vercel.app",
  },
  {
    title: "Contribo — Open Source Readiness Hub",
    meta: "Project Matching & PR Onboarding",
    repoUrl: "https://github.com/sumittiwari1302/Contribo",
    liveUrl: "https://contribo-one.vercel.app",
    href: "https://contribo-one.vercel.app",
  },
  {
    title: "Kepler — Autonomous Space Traffic AI",
    meta: "Orbital Trajectory & Collision Telemetry",
    repoUrl: "https://github.com/sumittiwari1302/Kepler",
    liveUrl: "https://keplerai.vercel.app",
    href: "https://keplerai.vercel.app",
  },
  {
    title: "RIFT'26 Hackathon & Campus CTF Arena",
    meta: "Tech Club & E-Cell · 2026",
    repoUrl: "https://github.com/sumittiwari1302/rift",
    href: "https://github.com/sumittiwari1302/rift",
  },
];

export const SNIPPET_CATEGORIES: SnippetCategory[] = [
  "All",
  "AI Systems",
  "Full-Stack",
  "Open Source",
];

export const UI_SNIPPETS: UiSnippet[] = [
  {
    id: "snip-nirogi-card",
    title: "Printable Doctor Summary",
    category: "Full-Stack",
    label: "NIROGI G-ONE · HANDOVER",
    description:
      "High-clarity clinical visit card generated from multimodal triage intake and PostgreSQL history.",
    kind: "nirogi-card",
  },
  {
    id: "snip-urgency",
    title: "Symptom Urgency Classifier",
    category: "AI Systems",
    label: "NIROGI G-ONE · GEMINI",
    description:
      "Structured JSON classification mapping reported red-flag vitals into clear triage urgency tiers.",
    kind: "urgency-triage",
  },
  {
    id: "snip-vitals",
    title: "Multimodal Vitals Intake",
    category: "AI Systems",
    label: "NIROGI G-ONE · SCHEMA",
    description:
      "Real-time validation pipeline parsing spoken symptoms, blood pressure readings, and risk flags into Drizzle tables.",
    kind: "vitals-stream",
  },
  {
    id: "snip-fare",
    title: "Dynamic Route Fare Matrix",
    category: "Full-Stack",
    label: "SWASTIK CABS · MAPS API",
    description:
      "Instant city and outstation cab fare calculator powered by Google Places Autocomplete.",
    kind: "swastik-fare",
    liveUrl: "https://swastik-cab.vercel.app",
  },
  {
    id: "snip-invoice",
    title: "Admin GST Billing Sheet",
    category: "Full-Stack",
    label: "SWASTIK CABS · ADMIN",
    description:
      "Automated dispatch billing table exporting itemized GST-compliant PDF receipts.",
    kind: "invoice-pdf",
    liveUrl: "https://swastik-cab.vercel.app",
  },
  {
    id: "snip-ecsoc",
    title: "98-PR Streak Matrix",
    category: "Open Source",
    label: "ECSOC'26 · RANK 46",
    description:
      "Contribution activity across 14 repositories maintained over a continuous 35-day open-source sprint.",
    kind: "ecsoc-prs",
    liveUrl: "https://campus-connect-ecsoc.vercel.app",
    repoUrl: "https://github.com/sumittiwari1302/CampusConnect",
  },
  {
    id: "snip-leapx",
    title: "Cohort Dashboard Grid",
    category: "Full-Stack",
    label: "PW LEAPX · FRONTEND",
    description:
      "Responsive learner dashboard shell built with modular React state synchronization and keyboard navigation.",
    kind: "leapx-ui",
    liveUrl: "https://leapx-pune.github.io/member-dashboard/",
    repoUrl: "https://github.com/sumittiwari1302/member-dashboard",
  },
  {
    id: "snip-ctf",
    title: "RIFT'26 CTF Scoreboard",
    category: "Open Source",
    label: "RIFT'26 · ARENA",
    description:
      "Live challenge verification board and team ranking telemetry built for campus security nights.",
    kind: "rift-ctf",
    repoUrl: "https://github.com/sumittiwari1302/rift",
  },
];

export const DECORATIVE_BROWSER_TABS: ContextTab[] = [
  {
    id: "tab-nirogi",
    label: "Nirogi Triage Schema",
    note: "Drizzle ORM + PostgreSQL intake tables and printable visit summary spec.",
  },
  {
    id: "tab-swastik",
    label: "Swastik Billing",
    note: "Google Places route matrix and automated GST invoice builder.",
  },
  {
    id: "tab-ecsoc",
    label: "ECSoC'26 PRs",
    note: "98 merged pull requests across 14 repositories.",
  },
  {
    id: "tab-leapx",
    label: "PW LeapX UI",
    note: "Modular frontend state flows and production API integrations.",
  },
];

export const WORK_LOG_ENTRIES = [
  {
    num: "01",
    org: "1M1B × IBM SkillsBuild × AICTE · Virtual",
    role: "Internship · AI for Sustainability Virtual Intern",
    badge: "INTERN",
    summary:
      "Completed virtual internship applying AI workflows to sustainability challenges through the 1M1B, IBM SkillsBuild, and AICTE program.",
  },
  {
    num: "02",
    org: "Nirogi G-One AI",
    role: "Full-Stack & Clinical AI Builder",
    badge: "2026",
    summary:
      "Architected multimodal symptom intake, Gemini structured urgency classification, PostgreSQL/Drizzle persistence, and printable clinical summary sheets.",
  },
  {
    num: "03",
    org: "PW LeapX",
    role: "Frontend Engineering Intern",
    badge: "2026",
    summary:
      "Shipped production web UIs, modular React state flows, high-throughput API integrations, and Core Web Vitals optimizations.",
  },
  {
    num: "04",
    org: "ECSoC'26 Open Source",
    role: "Top Contributor — Rank 46 / ~13,000",
    badge: "98 PRs",
    summary:
      "Merged 98 pull requests across 14 repositories during an unbroken 35-day engineering contribution sprint.",
  },
  {
    num: "05",
    org: "Swastik Cabs Platform",
    role: "Lead Web Engineer",
    badge: "LIVE",
    summary:
      "Launched end-to-end route booking with Google Places Autocomplete, dynamic fare computation, and GST PDF invoicing.",
  },
];

export const JOURNEYS_DATA = [
  {
    id: "ecsoc",
    year: "2026",
    title: "ECSoC'26 35-Day Open Source Sprint",
    subtitle: "98 merged PRs across 14 repositories",
    caption: "Late-night code reviews, triage, and shipping rank #46 nationally.",
  },
  {
    id: "rift",
    year: "2026",
    title: "RIFT'26 Hackathon & Campus Nights",
    subtitle: "Coordinating builders, hackathons & CTFs",
    caption: "Running campus engineering nights and full-stack product builds in Pune.",
  },
  {
    id: "sahyadri",
    year: "2025",
    title: "Pune & Sahyadri Monsoon Resets",
    subtitle: "Stepping away from the screen to reset",
    caption: "Early morning climbs in the Western Ghats before Monday sprints.",
  },
];

export const PLAYLIST_TRACKS: PlaylistTrack[] = [
  { title: "Midnight Build", artist: "Late Night Focus", duration: "3:42", freq: 330 },
  { title: "Monsoon in Pune", artist: "Lo-Fi Study Tape", duration: "2:58", freq: 392 },
  { title: "Typecheck Green", artist: "Ambient Synth", duration: "4:15", freq: 440 },
  { title: "Clean Commit", artist: "Deep Work Beats", duration: "3:04", freq: 523 },
];

export const GALLERY_MOMENTS = [
  { id: "g1", title: "System architecture notes at 2 AM", tag: "PUNE" },
  { id: "g2", title: "98th PR merged on day 35", tag: "ECSOC'26" },
  { id: "g3", title: "RIFT'26 hackathon kickoff stage", tag: "STAGE" },
  { id: "g4", title: "Nirogi G-One print summary test", tag: "SHIPPED" },
  { id: "g5", title: "First Swastik Cabs live booking", tag: "LIVE" },
  { id: "g6", title: "Sahyadri fog before Monday sprint", tag: "RESET" },
];

export const SOCIAL_LINKS = {
  github: "https://github.com/sumittiwari1302",
  linkedin: "https://www.linkedin.com/in/sumittiwari1302/",
  email: "mailto:sumittiwari1302@gmail.com",
  swastik: "https://swastik-cab.vercel.app",
};
