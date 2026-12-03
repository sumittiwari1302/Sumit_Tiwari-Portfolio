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

export const ADMIN_PASSWORD = "Sumit@1302";
export const ADMIN_STORAGE_KEY = "sumit-portfolio-admin-data";
export const ADMIN_AUTH_KEY = "sumit-portfolio-admin-auth";

export interface AdminSite {
  eyebrow: string;
  nameLead: string;
  name: string;
  statement: string;
  statementWork: string;
}

export interface AdminExperience {
  name: string;
  badge: string;
}

export interface AdminFooter {
  outroText: string;
  italicWord: string;
  aboutText: string;
  legal: string;
  emailText: string;
}

export interface AdminData {
  site: AdminSite;
  polaroids: PolaroidPhoto[];
  experiences: AdminExperience[];
  socialLinks: {
    github: string;
    linkedin: string;
    email: string;
    swastik: string;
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
  nameLead: "hey, I&apos;m",
  name: "sumit",
  statement: "I build AI products.",
  statementWork: "work",
};

const DEFAULT_FOOTER: AdminFooter = {
  outroText: "that's all from my side. now back to shipping.",
  italicWord: "shipping",
  aboutText:
    "Building clinical AI systems, reliable full-stack applications, and interactive interfaces from Pune, India.",
  legal: "© 2026 Sumit Tiwari · Pune, India",
  emailText: "sumittiwari1302@gmail.com",
};

export const DEFAULT_ADMIN_DATA: AdminData = {
  site: DEFAULT_SITE,
  polaroids: [...HERO_POLAROIDS],
  experiences: [...HERO_EXPERIENCES],
  socialLinks: { ...SOCIAL_LINKS },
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

export function loadAdminData(): AdminData {
  if (typeof window === "undefined") return DEFAULT_ADMIN_DATA;
  try {
    const raw = window.localStorage.getItem(ADMIN_STORAGE_KEY);
    if (!raw) return DEFAULT_ADMIN_DATA;
    const parsed = JSON.parse(raw) as Partial<AdminData>;
    return { ...DEFAULT_ADMIN_DATA, ...parsed };
  } catch {
    return DEFAULT_ADMIN_DATA;
  }
}

export function saveAdminData(data: AdminData): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage errors
  }
}

export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(ADMIN_AUTH_KEY) === "true";
  } catch {
    return false;
  }
}

export function setAuthenticated(value: boolean): void {
  if (typeof window === "undefined") return;
  try {
    if (value) {
      window.localStorage.setItem(ADMIN_AUTH_KEY, "true");
    } else {
      window.localStorage.removeItem(ADMIN_AUTH_KEY);
    }
  } catch {
    // Ignore storage errors
  }
}

export function resetAdminData(): AdminData {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.removeItem(ADMIN_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }
  return DEFAULT_ADMIN_DATA;
}
