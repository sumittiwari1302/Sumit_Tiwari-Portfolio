export interface PolaroidPhoto {
  id: string;
  caption: string;
  rotation: number;
  variant: "workspace" | "portrait" | "surat" | "hills";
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
  visualKind: "nirogi" | "swastik" | "upradio" | "planora" | "ecsoc" | "sarvottam";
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
    | "planora-ui"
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
    variant: "portrait",
    tag: "B.Tech CS & AI · Sumit Tiwari",
  },
  {
    id: "polaroid-2",
    caption: "roots: surat, gujarat.",
    rotation: 3,
    variant: "surat",
    tag: "Surat, Gujarat · Roots",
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
    id: "sarvottam-restaurant",
    title: "Sarvottam Restaurant",
    meta: "Restaurant · Pure Veg · Surat",
    org: "Sarvottam Restaurant",
    headlineLead: "Pure veg Punjabi & Chinese family dining",
    headlineItalic: "in Godadara, Surat",
    headlineTail: "with live menu, gallery & table booking",
    subcopy:
      "Restaurant website for The Sarvottam Restaurant featuring a 163-dish menu card, Fix Lunch thali service, guest reviews, gallery, and online table booking for Godadara, Surat.",
    stack: ["Next.js", "Tailwind CSS", "Vercel", "SEO", "Responsive"],
    accentBg: "#1a1918",
    visualKind: "sarvottam",
    coverImage: "/images/work-sarvottam.jpg",
    repoUrl: "https://github.com/shahkhushi0307/Sarvottam_Restaurant",
    liveUrl: "https://sarvottam-restaurant-five.vercel.app/",
    href: "https://sarvottam-restaurant-five.vercel.app/",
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
      "Built with Next.js, TypeScript, Cloudflare Workers, PostgreSQL, Drizzle ORM, and Google Gemini for rapid clinical handover.",
    stack: ["Next.js", "Cloudflare Workers", "TypeScript", "Drizzle ORM", "Gemini"],
    accentBg: "#1a1918",
    visualKind: "nirogi",
    coverImage: "/images/work-nirogi.png",
    repoUrl: "https://github.com/shahkhushi0307/Nirogi-G-One",
    liveUrl: "https://nirogi-g-one-ai.nirogi-ai.workers.dev/",
    href: "https://nirogi-g-one-ai.nirogi-ai.workers.dev/",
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
    coverImage: "/images/work-swastik.png",
    repoUrl: "https://github.com/shahkhushi0307/Swastik_cab",
    liveUrl: "https://swastik-cab.vercel.app/",
    href: "https://swastik-cab.vercel.app/",
    hrefLabel: "Visit live site",
  },
  {
    id: "up-radio",
    title: "UP Radio",
    meta: "Web Audio · Cloudflare Workers · Streaming",
    org: "54 Live Stations",
    headlineLead: "Zero-friction live radio streaming for",
    headlineItalic: "54 Uttar Pradesh stations",
    headlineTail: "with real-time console tuner",
    subcopy:
      "Live radio directory built with React, Cloudflare Workers, Durable Objects, and real-time frequency tuning.",
    stack: ["React", "Cloudflare Workers", "Durable Objects", "Web Audio", "Tailwind CSS"],
    accentBg: "#141413",
    visualKind: "upradio",
    coverImage: "/images/work-upradio.png",
    repoUrl: "https://github.com/sumittiwari1302/up_radio",
    liveUrl: "https://upradio.pages.dev/",
    href: "https://upradio.pages.dev/",
    hrefLabel: "Visit live site",
  },
  {
    id: "planora",
    title: "Planora",
    meta: "Productivity · Next.js · React",
    org: "Planora",
    headlineLead: "Fast task planning companion to",
    headlineItalic: "capture, prioritize & ship",
    headlineTail: "daily workflows seamlessly",
    subcopy:
      "Clean task management application built with Next.js and React featuring instant state persistence and responsive workflows.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    accentBg: "#f4f3ee",
    visualKind: "planora",
    coverImage: "/images/work-planora.png",
    repoUrl: "https://github.com/sumittiwari1302/Planora",
    liveUrl: "https://planora-sigma-inky.vercel.app/",
    href: "https://planora-sigma-inky.vercel.app/",
    hrefLabel: "Visit live site",
  },
  {
    id: "ecsoc-26",
    title: "ECSoC'26 Elite Coder",
    meta: "Open Source · 98 PRs Merged · 14 Repos",
    org: "Rank #47 · Tier Elite",
    headlineLead: "Shipping 98 merged pull requests across",
    headlineItalic: "14 open-source repositories",
    headlineTail: "reaching Tier-1 Elite Rank #47",
    subcopy:
      "Elite Coder Summer of Code leaderboard score 3,097 across 14 repositories and 40+ active sprint days.",
    stack: ["Rank #47", "98 PRs Merged", "14 Repos", "Score 3,097"],
    accentBg: "#f7f3eb",
    visualKind: "ecsoc",
    coverImage: "/images/work-ecsoc.jpg",
    repoUrl: "https://github.com/sumittiwari1302",
    liveUrl: "https://ecsoc-beta.vercel.app/projects",
    href: "https://ecsoc-beta.vercel.app/projects",
    hrefLabel: "Visit live site",
  },
];

export const MORE_WORK: MoreWorkItem[] = [
  {
    title: "Sumit Tiwari — Portfolio Home",
    meta: "Personal Portfolio · Next.js · GSAP",
    repoUrl: "https://github.com/sumittiwari1302",
    liveUrl: "https://sumittiwari1302.vercel.app",
    href: "/",
  },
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
    liveUrl: "https://nirogi-g-one-ai.nirogi-ai.workers.dev/",
    repoUrl: "https://github.com/shahkhushi0307/Nirogi-G-One",
  },
  {
    id: "snip-urgency",
    title: "Symptom Urgency Classifier",
    category: "AI Systems",
    label: "NIROGI G-ONE · GEMINI",
    description:
      "Structured JSON classification mapping reported red-flag vitals into clear triage urgency tiers.",
    kind: "urgency-triage",
    liveUrl: "https://nirogi-g-one-ai.nirogi-ai.workers.dev/",
    repoUrl: "https://github.com/shahkhushi0307/Nirogi-G-One",
  },
  {
    id: "snip-vitals",
    title: "Multimodal Vitals Intake",
    category: "AI Systems",
    label: "NIROGI G-ONE · SCHEMA",
    description:
      "Real-time validation pipeline parsing spoken symptoms, blood pressure readings, and risk flags into Drizzle tables.",
    kind: "vitals-stream",
    liveUrl: "https://nirogi-g-one-ai.nirogi-ai.workers.dev/",
    repoUrl: "https://github.com/shahkhushi0307/Nirogi-G-One",
  },
  {
    id: "snip-fare",
    title: "Dynamic Route Fare Matrix",
    category: "Full-Stack",
    label: "SWASTIK CABS · MAPS API",
    description:
      "Instant city and outstation cab fare calculator powered by Google Places Autocomplete.",
    kind: "swastik-fare",
    liveUrl: "https://swastik-cab.vercel.app/",
    repoUrl: "https://github.com/shahkhushi0307/Swastik_cab",
  },
  {
    id: "snip-invoice",
    title: "Admin GST Billing Sheet",
    category: "Full-Stack",
    label: "SWASTIK CABS · ADMIN",
    description:
      "Automated dispatch billing table exporting itemized GST-compliant PDF receipts.",
    kind: "invoice-pdf",
    liveUrl: "https://swastik-cab.vercel.app/",
    repoUrl: "https://github.com/shahkhushi0307/Swastik_cab",
  },
  {
    id: "snip-ecsoc",
    title: "98-PR Streak Matrix",
    category: "Open Source",
    label: "ECSOC'26 · RANK #47",
    description:
      "Contribution activity across 14 repositories and 3,097 points on the Elite Coder leaderboard.",
    kind: "ecsoc-prs",
    liveUrl: "https://ecsoc-beta.vercel.app/projects",
    repoUrl: "https://github.com/sumittiwari1302",
  },
  {
    id: "snip-planora",
    title: "Planora Task Flow Matrix",
    category: "Full-Stack",
    label: "PLANORA · NEXT.JS",
    description:
      "Interactive productivity dashboard with instant priority filters and persistent local state sync.",
    kind: "planora-ui",
    liveUrl: "https://planora-sigma-inky.vercel.app/",
    repoUrl: "https://github.com/sumittiwari1302/Planora",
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
    id: "tab-planora",
    label: "Planora Tasks UI",
    note: "Next.js task companion with responsive priority workflows.",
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
    org: "ECSoC'26 Elite Coder",
    role: "Top Contributor — Global Rank #47 · Tier Elite",
    badge: "98 PRs",
    summary:
      "Merged 98 pull requests across 14 repositories, reaching 3,097 leaderboard points and Tier-1 Elite status.",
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
  linkedin: "https://www.linkedin.com/in/sumit-tiwari-b18701380/",
  email: "mailto:sumittiwari5258@gmail.com",
  swastik: "https://swastik-cab.vercel.app",
};
