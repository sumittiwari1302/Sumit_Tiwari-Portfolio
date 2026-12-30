import {
  DECORATIVE_BROWSER_TABS,
  FEATURED_WORK,
  GALLERY_MOMENTS,
  HERO_EXPERIENCES,
  HERO_POLAROIDS,
  JOURNEYS_DATA,
  MORE_WORK,
  PLAYLIST_TRACKS,
  SOCIAL_LINKS,
  UI_SNIPPETS,
  WORK_LOG_ENTRIES,
  type ContextTab,
  type FeaturedProject,
  type MoreWorkItem,
  type PlaylistTrack,
  type PolaroidPhoto,
  type SnippetCategory,
  type UiSnippet,
} from "@/data/portfolio";

export interface AdminSite {
  eyebrow: string;
  nameLead: string;
  name: string;
  statement: string;
  statementWork: string;
  heroBgImage: string;
  profileImage: string;
  resumeUrl: string;
  resumeLabel: string;
}

export interface AdminNavLink {
  label: string;
  href: string;
  visible: boolean;
}

export interface AdminNavigation {
  brandText: string;
  navLinks: AdminNavLink[];
  showThemeToggle: boolean;
  showSoundToggle: boolean;
}

export interface AdminTheme {
  accentColor: string;
  backgroundColor: string;
  surfaceColor: string;
  textColor: string;
  fontSans: string;
  fontSerif: string;
  fontHand: string;
  borderRadius: string;
}

export interface AdminExperience {
  name: string;
  badge: string;
}

export interface AdminSkillGroup {
  id: string;
  category: string;
  items: string[];
}

export interface AdminEducation {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  description: string;
}

export interface AdminService {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface AdminTestimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar: string;
}

export interface AdminCertification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  image: string;
}

export interface AdminFooter {
  outroText: string;
  italicWord: string;
  aboutText: string;
  legal: string;
  emailText: string;
  ctaText: string;
  ctaLink: string;
}

export interface AdminData {
  site: AdminSite;
  navigation: AdminNavigation;
  theme: AdminTheme;
  polaroids: PolaroidPhoto[];
  experiences: AdminExperience[];
  skills: AdminSkillGroup[];
  education: AdminEducation[];
  services: AdminService[];
  testimonials: AdminTestimonial[];
  certifications: AdminCertification[];
  socialLinks: {
    github: string;
    linkedin: string;
    email: string;
    swastik: string;
    phone?: string;
    location?: string;
    twitter?: string;
    website?: string;
  };
  featuredWork: FeaturedProject[];
  moreWork: MoreWorkItem[];
  snippets: UiSnippet[];
  snippetCategories: SnippetCategory[];
  journeys: {
    id: string;
    year: string;
    title: string;
    subtitle: string;
    caption: string;
  }[];
  playlist: PlaylistTrack[];
  gallery: {
    id: string;
    title: string;
    tag: string;
  }[];
  workLog: {
    num: string;
    org: string;
    role: string;
    badge: string;
    summary: string;
  }[];
  contextTabs: ContextTab[];
  footer: AdminFooter;
}

const DEFAULT_SITE: AdminSite = {
  eyebrow: "AI Systems & Full-Stack Engineer",
  nameLead: "hey, I'm",
  name: "sumit",
  statement: "I build AI products.",
  statementWork: "work",
  heroBgImage: "/images/hero-mountains.jpg",
  profileImage: "/images/sumit-portrait.jpg",
  resumeUrl: "",
  resumeLabel: "Download Resume",
};

const DEFAULT_NAVIGATION: AdminNavigation = {
  brandText: "sumit",
  navLinks: [
    { label: "work", href: "#work", visible: true },
    { label: "snippets", href: "#snippets", visible: true },
    { label: "about", href: "#about", visible: true },
    { label: "contact", href: "#contact", visible: true },
  ],
  showThemeToggle: true,
  showSoundToggle: true,
};

const DEFAULT_THEME: AdminTheme = {
  accentColor: "#ff5a36",
  backgroundColor: "#f7f5f0",
  surfaceColor: "#ffffff",
  textColor: "#141413",
  fontSans: "DM Sans",
  fontSerif: "Instrument Serif",
  fontHand: "Caveat",
  borderRadius: "16px",
};

const DEFAULT_SKILLS: AdminSkillGroup[] = [
  {
    id: "ai-ml",
    category: "AI & ML Systems",
    items: ["LLMs & RAG", "LangGraph", "PyTorch", "Clinical AI", "Prompt Engineering"],
  },
  {
    id: "fullstack",
    category: "Full-Stack Engineering",
    items: ["Next.js", "TypeScript", "React", "Node.js", "PostgreSQL", "SQLite"],
  },
  {
    id: "design-3d",
    category: "Interactive & 3D",
    items: ["Three.js", "GSAP", "Tailwind CSS", "Framer Motion"],
  },
];

const DEFAULT_EDUCATION: AdminEducation[] = [
  {
    id: "edu-1",
    institution: "Pune University",
    degree: "B.E. in Computer Engineering",
    period: "2022 – 2026",
    location: "Pune, India",
    description: "Focused on Artificial Intelligence, Distributed Systems, and Full-Stack Software Engineering.",
  },
];

const DEFAULT_SERVICES: AdminService[] = [
  {
    id: "srv-1",
    title: "AI Product Engineering",
    description: "End-to-end LLM applications, RAG pipelines, and domain-specific AI agents.",
    icon: "cpu",
  },
  {
    id: "srv-2",
    title: "Full-Stack Web Apps",
    description: "High-performance Next.js & TypeScript web platforms with clean architecture.",
    icon: "code",
  },
  {
    id: "srv-3",
    title: "Interactive UI & 3D",
    description: "Bespoke motion-rich interfaces with GSAP, Three.js, and modern CSS.",
    icon: "sparkles",
  },
];

const DEFAULT_TESTIMONIALS: AdminTestimonial[] = [];
const DEFAULT_CERTIFICATIONS: AdminCertification[] = [];

const DEFAULT_FOOTER: AdminFooter = {
  outroText: "that's all from my side. now back to shipping.",
  italicWord: "shipping",
  aboutText:
    "Building clinical AI systems, reliable full-stack applications, and interactive interfaces from Pune, India.",
  legal: "© 2026 Sumit Tiwari · Pune, India",
  emailText: "sumittiwari1302@gmail.com",
  ctaText: "Get in touch",
  ctaLink: "mailto:sumittiwari1302@gmail.com",
};

export const DEFAULT_ADMIN_DATA: AdminData = {
  site: DEFAULT_SITE,
  navigation: DEFAULT_NAVIGATION,
  theme: DEFAULT_THEME,
  polaroids: [...HERO_POLAROIDS],
  experiences: [...HERO_EXPERIENCES],
  skills: DEFAULT_SKILLS,
  education: DEFAULT_EDUCATION,
  services: DEFAULT_SERVICES,
  testimonials: DEFAULT_TESTIMONIALS,
  certifications: DEFAULT_CERTIFICATIONS,
  socialLinks: {
    ...SOCIAL_LINKS,
    phone: "",
    location: "Pune, India",
    twitter: "",
    website: "",
  },
  featuredWork: [...FEATURED_WORK],
  moreWork: [...MORE_WORK],
  snippets: [...UI_SNIPPETS],
  snippetCategories: ["All", "AI Systems", "Full-Stack", "Open Source"],
  journeys: [...JOURNEYS_DATA],
  playlist: [...PLAYLIST_TRACKS],
  gallery: [...GALLERY_MOMENTS],
  workLog: [...WORK_LOG_ENTRIES],
  contextTabs: [...DECORATIVE_BROWSER_TABS],
  footer: DEFAULT_FOOTER,
};

export function mergeAdminData(partial?: Partial<AdminData> | null): AdminData {
  if (!partial) return DEFAULT_ADMIN_DATA;
  return {
    ...DEFAULT_ADMIN_DATA,
    ...partial,
    site: { ...DEFAULT_SITE, ...(partial.site ?? {}) },
    navigation: { ...DEFAULT_NAVIGATION, ...(partial.navigation ?? {}) },
    theme: { ...DEFAULT_THEME, ...(partial.theme ?? {}) },
    socialLinks: { ...DEFAULT_ADMIN_DATA.socialLinks, ...(partial.socialLinks ?? {}) },
    footer: { ...DEFAULT_FOOTER, ...(partial.footer ?? {}) },
  };
}
