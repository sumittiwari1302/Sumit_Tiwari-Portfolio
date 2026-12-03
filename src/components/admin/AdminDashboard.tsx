"use client";

import React, { useState, useEffect } from "react";
import { useAdminData } from "@/context/AdminContext";
import {
  type FeaturedProject,
  type MoreWorkItem,
  type UiSnippet,
  type ContextTab,
} from "@/data/portfolio";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-serif-editorial text-xl font-semibold tracking-tight text-[var(--color-ink)]">
          {title}
        </h3>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
    </section>
  );
}

function Input({
  label,
  value,
  onChange,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-[var(--color-ink-dim)] uppercase tracking-[0.12em]">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2.5 rounded-xl border border-[var(--color-line)] bg-[var(--color-paper-soft)] text-[var(--color-ink)] text-sm placeholder-[var(--color-ink-dim)] focus:outline-none focus:ring-2 focus:ring-[#e25531] focus:border-[#e25531] transition-all"
      />
    </div>
  );
}

function Textarea({
  label,
  value,
  onChange,
  rows = 3,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  rows?: number;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-medium text-[var(--color-ink-dim)] uppercase tracking-[0.12em]">
        {label}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        className="w-full px-3 py-2.5 rounded-xl border border-[var(--color-line)] bg-[var(--color-paper-soft)] text-[var(--color-ink)] text-sm placeholder-[var(--color-ink-dim)] focus:outline-none focus:ring-2 focus:ring-[#e25531] focus:border-[#e25531] transition-all"
      />
    </div>
  );
}

function ActionButtons({
  onAdd,
  onDelete,
  index,
}: {
  onAdd: () => void;
  onDelete: (i: number) => void;
  index: number;
}) {
  return (
    <div className="flex items-end gap-2 mt-3">
      <button
        type="button"
        onClick={onAdd}
        className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-[var(--color-line)] bg-[#e25531]/10 text-[#e25531] text-xs font-semibold hover:bg-[#e25531]/20 transition-colors"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="w-3.5 h-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
        <span>Add</span>
      </button>
      <button
        type="button"
        onClick={() => onDelete(index)}
        className="px-3 py-2.5 rounded-xl border border-red/50 bg-red/10 text-red text-xs font-semibold hover:bg-red/20 transition-colors"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="w-3.5 h-3.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="3 6 5 6 21 6" />
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        </svg>
      </button>
    </div>
  );
}

function CardItem({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border border-[var(--color-line)] p-4 mb-3 bg-[var(--color-card)]">
      {children}
    </div>
  );
}

export function AdminDashboard() {
  const {
    data,
    setField,
    logout,
    resetData,
    isAuthenticated,
  } = useAdminData();

  if (!isAuthenticated) return null;

  const [activeSection, setActiveSection] = useState<string>("site");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const sections: { id: string; label: string }[] = [
    { id: "site", label: "Hero / Site" },
    { id: "social", label: "Social Links" },
    { id: "featured", label: "Featured Work" },
    { id: "more", label: "More Work" },
    { id: "snippets", label: "UI Snippets" },
    { id: "journeys", label: "Journeys" },
    { id: "worklog", label: "Work Log" },
    { id: "gallery", label: "Gallery" },
    { id: "playlist", label: "Playlist" },
    { id: "context", label: "Context Tabs" },
    { id: "footer", label: "Footer" },
  ];

  return (
    <div className="min-h-screen bg-[var(--color-paper)] text-[var(--color-ink)]">
      {/* Mobile Overlay */}
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-80 border-r border-[var(--color-line)] bg-[var(--color-paper-soft)]/60 p-4 flex flex-col gap-1 transform transition-transform duration-300 ease-in-out ${
          isMobile
            ? sidebarOpen
              ? "translate-x-0"
              : "-translate-x-full"
            : "translate-x-0"
        }`}
      >
        <div className="mb-6 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-[#e25531] text-white flex items-center justify-center font-bold text-xs shadow-[0_0_0_8px_rgba(226,85,49,0.25)]">
            ADMIN
          </span>
          <span className="font-serif-editorial text-lg font-semibold tracking-tight">
            CMS
          </span>
        </div>
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => {
              setActiveSection(s.id);
              if (isMobile) setSidebarOpen(false);
            }}
            className={`w-full flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
              activeSection === s.id
                ? "bg-[#e25531] text-white shadow-[0_4px_12px_rgba(226,85,49,0.2)]"
                : "text-[var(--color-ink-dim)] hover:bg-black/5 hover:text-[var(--color-ink)]"
            }`}
          >
            {s.label}
          </button>
        ))}
        <div className="mt-auto pt-4 border-t border-[var(--color-line)]">
          <button
            onClick={() => resetData()}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-red hover:bg-red/5 transition-colors"
          >
            Reset to Default
          </button>
          <button
            onClick={logout}
            className="w-full mt-2 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--color-ink)] border border-[var(--color-line)] hover:bg-black/5 transition-colors"
          >
            Logout
          </button>
        </div>
      </aside>

      {/* Mobile Menu Toggle */}
      {isMobile && (
        <div className="fixed top-4 left-4 z-[60] flex items-center gap-2">
          <button
            onClick={() => setSidebarOpen(true)}
            className="w-10 h-10 rounded-xl border border-[var(--color-line)] bg-[var(--color-paper)] flex items-center justify-center shadow-[0_4px_12px_rgba(0,0,0,0.1)]"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <h1 className="font-serif-editorial text-lg font-semibold tracking-tight hidden sm:block">
            Portfolio CMS
          </h1>
        </div>
      )}

      <div className={`ml-${isMobile ? 0 : 80} p-4 sm:p-6 max-w-full mx-auto`}>
        {!isMobile && (
          <div className="flex items-center justify-between mb-6">
            <h1 className="font-serif-editorial text-2xl font-semibold tracking-tight">
              Edit Portfolio Content
            </h1>
            <p className="text-sm text-[var(--color-ink-dim)]">
              Changes save live and update the portfolio instantly.
            </p>
          </div>
        )}

        {activeSection === "site" && (
          <Section title="Hero & Site Identity">
            <CardItem>
              <Input
                label="Eyebrow"
                value={data.site.eyebrow}
                onChange={(v) =>
                  setField("site", { ...data.site, eyebrow: v })
                }
              />
              <Input
                label="Name Lead"
                value={data.site.nameLead}
                onChange={(v) =>
                  setField("site", { ...data.site, nameLead: v })
                }
              />
              <Input
                label="Name"
                value={data.site.name}
                onChange={(v) => setField("site", { ...data.site, name: v })}
              />
              <Input
                label="Statement"
                value={data.site.statement}
                onChange={(v) =>
                  setField("site", { ...data.site, statement: v })
                }
              />
              <Input
                label="Statement Work Word"
                value={data.site.statementWork}
                onChange={(v) =>
                  setField("site", { ...data.site, statementWork: v })
                }
              />
            </CardItem>
          </Section>
        )}

        {activeSection === "social" && (
          <Section title="Social Links">
            <CardItem>
              <Input
                label="GitHub URL"
                value={data.socialLinks.github}
                onChange={(v) =>
                  setField("socialLinks", { ...data.socialLinks, github: v })
                }
              />
              <Input
                label="LinkedIn URL"
                value={data.socialLinks.linkedin}
                onChange={(v) =>
                  setField("socialLinks", { ...data.socialLinks, linkedin: v })
                }
              />
              <Input
                label="Email (mailto)"
                value={data.socialLinks.email}
                onChange={(v) =>
                  setField("socialLinks", { ...data.socialLinks, email: v })
                }
              />
              <Input
                label="Swastik URL"
                value={data.socialLinks.swastik}
                onChange={(v) =>
                  setField("socialLinks", { ...data.socialLinks, swastik: v })
                }
              />
            </CardItem>
          </Section>
        )}

        {activeSection === "featured" && (
          <Section title="Featured Work Projects">
            {data.featuredWork.map((item, i) => (
              <CardItem key={item.id}>
                <Input
                  label="Title"
                  value={item.title}
                  onChange={(v) => {
                    const next = [...data.featuredWork];
                    next[i] = { ...next[i], title: v };
                    setField("featuredWork", next);
                  }}
                />
                <Input
                  label="Meta"
                  value={item.meta}
                  onChange={(v) => {
                    const next = [...data.featuredWork];
                    next[i] = { ...next[i], meta: v };
                    setField("featuredWork", next);
                  }}
                />
                <Input
                  label="Org"
                  value={item.org}
                  onChange={(v) => {
                    const next = [...data.featuredWork];
                    next[i] = { ...next[i], org: v };
                    setField("featuredWork", next);
                  }}
                />
                <Input
                  label="Cover Image Path"
                  value={item.coverImage}
                  onChange={(v) => {
                    const next = [...data.featuredWork];
                    next[i] = { ...next[i], coverImage: v };
                    setField("featuredWork", next);
                  }}
                />
                <Textarea
                  label="Subcopy"
                  value={item.subcopy}
                  onChange={(v) => {
                    const next = [...data.featuredWork];
                    next[i] = { ...next[i], subcopy: v };
                    setField("featuredWork", next);
                  }}
                />
                <Input
                  label="Live URL"
                  value={item.liveUrl ?? ""}
                  onChange={(v) => {
                    const next = [...data.featuredWork];
                    next[i] = { ...next[i], liveUrl: v || undefined };
                    setField("featuredWork", next);
                  }}
                />
                <Input
                  label="Repo URL"
                  value={item.repoUrl}
                  onChange={(v) => {
                    const next = [...data.featuredWork];
                    next[i] = { ...next[i], repoUrl: v };
                    setField("featuredWork", next);
                  }}
                />
                <Input
                  label="Href Label"
                  value={item.hrefLabel}
                  onChange={(v) => {
                    const next = [...data.featuredWork];
                    next[i] = { ...next[i], hrefLabel: v };
                    setField("featuredWork", next);
                  }}
                />
                <ActionButtons
                  onAdd={() => {
                    const blank: FeaturedProject = {
                      id: `featured-${Date.now()}`,
                      title: "",
                      meta: "",
                      org: "",
                      headlineLead: "",
                      headlineItalic: "",
                      headlineTail: "",
                      subcopy: "",
                      stack: [],
                      accentBg: "#1a1918",
                      visualKind: "sarvottam",
                      coverImage: "",
                      repoUrl: "",
                      href: "",
                      hrefLabel: "Visit live site",
                    };
                    setField("featuredWork", [...data.featuredWork, blank]);
                  }}
                  onDelete={(idx) => {
                    const next = [...data.featuredWork];
                    next.splice(idx, 1);
                    setField("featuredWork", next);
                  }}
                  index={i}
                />
              </CardItem>
            ))}
          </Section>
        )}

        {activeSection === "more" && (
          <Section title="More Work Links">
            {data.moreWork.map((item, i) => (
              <CardItem key={item.title + i}>
                <Input
                  label={`Title ${i + 1}`}
                  value={item.title}
                  onChange={(v) => {
                    const next = [...data.moreWork];
                    next[i] = { ...next[i], title: v };
                    setField("moreWork", next);
                  }}
                />
                <Input
                  label="Meta"
                  value={item.meta}
                  onChange={(v) => {
                    const next = [...data.moreWork];
                    next[i] = { ...next[i], meta: v };
                    setField("moreWork", next);
                  }}
                />
                <Input
                  label="Href URL"
                  value={item.href}
                  onChange={(v) => {
                    const next = [...data.moreWork];
                    next[i] = { ...next[i], href: v };
                    setField("moreWork", next);
                  }}
                />
                <Input
                  label="Repo URL"
                  value={item.repoUrl}
                  onChange={(v) => {
                    const next = [...data.moreWork];
                    next[i] = { ...next[i], repoUrl: v };
                    setField("moreWork", next);
                  }}
                />
                <Input
                  label="Live URL"
                  value={item.liveUrl ?? ""}
                  onChange={(v) => {
                    const next = [...data.moreWork];
                    next[i] = { ...next[i], liveUrl: v || undefined };
                    setField("moreWork", next);
                  }}
                />
                <ActionButtons
                  onAdd={() => {
                    const blank: MoreWorkItem = {
                      title: "",
                      meta: "",
                      repoUrl: "",
                      href: "",
                    };
                    setField("moreWork", [...data.moreWork, blank]);
                  }}
                  onDelete={(idx) => {
                    const next = [...data.moreWork];
                    next.splice(idx, 1);
                    setField("moreWork", next);
                  }}
                  index={i}
                />
              </CardItem>
            ))}
          </Section>
        )}

        {activeSection === "snippets" && (
          <Section title="UI Snippets">
            {data.snippets.map((snip, i) => (
              <CardItem key={snip.id}>
                <Input
                  label={`Title ${i + 1}`}
                  value={snip.title}
                  onChange={(v) => {
                    const next = [...data.snippets];
                    next[i] = { ...next[i], title: v };
                    setField("snippets", next);
                  }}
                />
                <Input
                  label="Label"
                  value={snip.label}
                  onChange={(v) => {
                    const next = [...data.snippets];
                    next[i] = { ...next[i], label: v };
                    setField("snippets", next);
                  }}
                />
                <Input
                  label="Category"
                  value={snip.category}
                  onChange={(v) => {
                    const next = [...data.snippets];
                    next[i] = { ...next[i], category: v as UiSnippet["category"] };
                    setField("snippets", next);
                  }}
                />
                <Textarea
                  label="Description"
                  value={snip.description}
                  onChange={(v) => {
                    const next = [...data.snippets];
                    next[i] = { ...next[i], description: v };
                    setField("snippets", next);
                  }}
                />
                <Input
                  label="Kind"
                  value={snip.kind}
                  onChange={(v) => {
                    const next = [...data.snippets];
                    next[i] = { ...next[i], kind: v as UiSnippet["kind"] };
                    setField("snippets", next);
                  }}
                />
                <Input
                  label="Live URL"
                  value={snip.liveUrl ?? ""}
                  onChange={(v) => {
                    const next = [...data.snippets];
                    next[i] = { ...next[i], liveUrl: v || undefined };
                    setField("snippets", next);
                  }}
                />
                <Input
                  label="Repo URL"
                  value={snip.repoUrl ?? ""}
                  onChange={(v) => {
                    const next = [...data.snippets];
                    next[i] = { ...next[i], repoUrl: v || undefined };
                    setField("snippets", next);
                  }}
                />
                <ActionButtons
                  onAdd={() => {
                    const blank: UiSnippet = {
                      id: `snip-${Date.now()}`,
                      title: "",
                      category: "Full-Stack",
                      label: "",
                      description: "",
                      kind: "nirogi-card",
                    };
                    setField("snippets", [...data.snippets, blank]);
                  }}
                  onDelete={(idx) => {
                    const next = [...data.snippets];
                    next.splice(idx, 1);
                    setField("snippets", next);
                  }}
                  index={i}
                />
              </CardItem>
            ))}
          </Section>
        )}

        {activeSection === "journeys" && (
          <Section title="Journeys">
            {data.journeys.map((j, i) => (
              <CardItem key={j.id}>
                <Input
                  label="Year"
                  value={j.year}
                  onChange={(v) => {
                    const next = [...data.journeys];
                    next[i] = { ...next[i], year: v };
                    setField("journeys", next);
                  }}
                />
                <Input
                  label="Title"
                  value={j.title}
                  onChange={(v) => {
                    const next = [...data.journeys];
                    next[i] = { ...next[i], title: v };
                    setField("journeys", next);
                  }}
                />
                <Input
                  label="Subtitle"
                  value={j.subtitle}
                  onChange={(v) => {
                    const next = [...data.journeys];
                    next[i] = { ...next[i], subtitle: v };
                    setField("journeys", next);
                  }}
                />
                <Textarea
                  label="Caption"
                  value={j.caption}
                  onChange={(v) => {
                    const next = [...data.journeys];
                    next[i] = { ...next[i], caption: v };
                    setField("journeys", next);
                  }}
                />
                <ActionButtons
                  onAdd={() => {
                    const blank = {
                      id: `journey-${Date.now()}`,
                      year: "",
                      title: "",
                      subtitle: "",
                      caption: "",
                    };
                    setField("journeys", [...data.journeys, blank]);
                  }}
                  onDelete={(idx) => {
                    const next = [...data.journeys];
                    next.splice(idx, 1);
                    setField("journeys", next);
                  }}
                  index={i}
                />
              </CardItem>
            ))}
          </Section>
        )}

        {activeSection === "worklog" && (
          <Section title="Work Log Entries">
            {data.workLog.map((w, i) => (
              <CardItem key={w.num}>
                <Input
                  label="Num"
                  value={w.num}
                  onChange={(v) => {
                    const next = [...data.workLog];
                    next[i] = { ...next[i], num: v };
                    setField("workLog", next);
                  }}
                />
                <Input
                  label="Org"
                  value={w.org}
                  onChange={(v) => {
                    const next = [...data.workLog];
                    next[i] = { ...next[i], org: v };
                    setField("workLog", next);
                  }}
                />
                <Input
                  label="Role"
                  value={w.role}
                  onChange={(v) => {
                    const next = [...data.workLog];
                    next[i] = { ...next[i], role: v };
                    setField("workLog", next);
                  }}
                />
                <Input
                  label="Badge"
                  value={w.badge}
                  onChange={(v) => {
                    const next = [...data.workLog];
                    next[i] = { ...next[i], badge: v };
                    setField("workLog", next);
                  }}
                />
                <Textarea
                  label="Summary"
                  value={w.summary}
                  onChange={(v) => {
                    const next = [...data.workLog];
                    next[i] = { ...next[i], summary: v };
                    setField("workLog", next);
                  }}
                />
                <ActionButtons
                  onAdd={() => {
                    const blank = {
                      num: "",
                      org: "",
                      role: "",
                      badge: "",
                      summary: "",
                    };
                    setField("workLog", [...data.workLog, blank]);
                  }}
                  onDelete={(idx) => {
                    const next = [...data.workLog];
                    next.splice(idx, 1);
                    setField("workLog", next);
                  }}
                  index={i}
                />
              </CardItem>
            ))}
          </Section>
        )}

        {activeSection === "gallery" && (
          <Section title="Gallery Moments">
            {data.gallery.map((g, i) => (
              <CardItem key={g.id}>
                <Input
                  label="Title"
                  value={g.title}
                  onChange={(v) => {
                    const next = [...data.gallery];
                    next[i] = { ...next[i], title: v };
                    setField("gallery", next);
                  }}
                />
                <Input
                  label="Tag"
                  value={g.tag}
                  onChange={(v) => {
                    const next = [...data.gallery];
                    next[i] = { ...next[i], tag: v };
                    setField("gallery", next);
                  }}
                />
                <ActionButtons
                  onAdd={() => {
                    const blank = {
                      id: `gallery-${Date.now()}`,
                      title: "",
                      tag: "",
                    };
                    setField("gallery", [...data.gallery, blank]);
                  }}
                  onDelete={(idx) => {
                    const next = [...data.gallery];
                    next.splice(idx, 1);
                    setField("gallery", next);
                  }}
                  index={i}
                />
              </CardItem>
            ))}
          </Section>
        )}

        {activeSection === "playlist" && (
          <Section title="Playlist Tracks">
            {data.playlist.map((p, i) => (
              <CardItem key={p.title}>
                <Input
                  label="Title"
                  value={p.title}
                  onChange={(v) => {
                    const next = [...data.playlist];
                    next[i] = { ...next[i], title: v };
                    setField("playlist", next);
                  }}
                />
                <Input
                  label="Artist"
                  value={p.artist}
                  onChange={(v) => {
                    const next = [...data.playlist];
                    next[i] = { ...next[i], artist: v };
                    setField("playlist", next);
                  }}
                />
                <Input
                  label="Duration"
                  value={p.duration}
                  onChange={(v) => {
                    const next = [...data.playlist];
                    next[i] = { ...next[i], duration: v };
                    setField("playlist", next);
                  }}
                />
                <Input
                  label="Freq"
                  value={String(p.freq)}
                  onChange={(v) => {
                    const next = [...data.playlist];
                    next[i] = { ...next[i], freq: Number(v) || 0 };
                    setField("playlist", next);
                  }}
                />
                <ActionButtons
                  onAdd={() => {
                    const blank = {
                      title: "",
                      artist: "",
                      duration: "",
                      freq: 440,
                    };
                    setField("playlist", [...data.playlist, blank]);
                  }}
                  onDelete={(idx) => {
                    const next = [...data.playlist];
                    next.splice(idx, 1);
                    setField("playlist", next);
                  }}
                  index={i}
                />
              </CardItem>
            ))}
          </Section>
        )}

        {activeSection === "context" && (
          <Section title="Context / Decorative Tabs">
            {data.contextTabs.map((t, i) => (
              <CardItem key={t.id}>
                <Input
                  label="Label"
                  value={t.label}
                  onChange={(v) => {
                    const next = [...data.contextTabs];
                    next[i] = { ...next[i], label: v };
                    setField("contextTabs", next);
                  }}
                />
                <Textarea
                  label="Note"
                  value={t.note}
                  onChange={(v) => {
                    const next = [...data.contextTabs];
                    next[i] = { ...next[i], note: v };
                    setField("contextTabs", next);
                  }}
                />
                <ActionButtons
                  onAdd={() => {
                    const blank: ContextTab = {
                      id: `tab-${Date.now()}`,
                      label: "",
                      note: "",
                    };
                    setField("contextTabs", [...data.contextTabs, blank]);
                  }}
                  onDelete={(idx) => {
                    const next = [...data.contextTabs];
                    next.splice(idx, 1);
                    setField("contextTabs", next);
                  }}
                  index={i}
                />
              </CardItem>
            ))}
          </Section>
        )}

        {activeSection === "footer" && (
          <Section title="Footer">
            <CardItem>
              <Input
                label="Outro Text"
                value={data.footer.outroText}
                onChange={(v) =>
                  setField("footer", { ...data.footer, outroText: v })
              }
              />
              <Input
                label="Italic Word"
                value={data.footer.italicWord}
                onChange={(v) =>
                  setField("footer", { ...data.footer, italicWord: v })
              }
              />
              <Textarea
                label="About Text"
                value={data.footer.aboutText}
                onChange={(v) =>
                  setField("footer", { ...data.footer, aboutText: v })
              }
              />
              <Input
                label="Legal"
                value={data.footer.legal}
                onChange={(v) => setField("footer", { ...data.footer, legal: v })}
              />
              <Input
                label="Email Text"
                value={data.footer.emailText}
                onChange={(v) =>
                  setField("footer", { ...data.footer, emailText: v })
              }
              />
            </CardItem>
          </Section>
        )}
      </div>
    </div>
  );
}
