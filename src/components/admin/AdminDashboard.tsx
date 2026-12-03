"use client";

import React, { useState } from "react";
import { useAdminData } from "@/context/AdminContext";

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-8">
      <h3 className="mb-3 font-serif-editorial text-xl font-semibold tracking-tight text-[var(--color-ink)]">
        {title}
      </h3>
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
        className="px-3 py-2 rounded-md border border-[var(--color-line)] bg-[var(--color-paper-soft)] text-[var(--color-ink)] text-sm focus:outline-none focus:ring-2 focus:ring-[#e25531]"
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
        className="px-3 py-2 rounded-md border border-[var(--color-line)] bg-[var(--color-paper-soft)] text-[var(--color-ink)] text-sm focus:outline-none focus:ring-2 focus:ring-[#e25531]"
      />
    </div>
  );
}

export function AdminDashboard() {
  const { data, setField, logout, resetData, isAuthenticated } =
    useAdminData();

  // Locked until password is entered
  if (!isAuthenticated) return null;

  const [activeSection, setActiveSection] = useState<string>("site");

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
      <nav className="fixed inset-y-0 left-0 w-80 border-r border-[var(--color-line)] bg-[var(--color-paper-soft)]/50 p-4 flex flex-col gap-1">
        <div className="mb-4 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full bg-[#e25531] text-white flex items-center justify-center font-bold text-xs">
            ADMIN
          </span>
          <span className="font-serif-editorial text-lg font-semibold">CMS</span>
        </div>
        {sections.map((s) => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id)}
            className={`w-full flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              activeSection === s.id
                ? "bg-[#e25531] text-white"
                : "text-[var(--color-ink-dim)] hover:bg-black/5 hover:text-[var(--color-ink)]"
            }`}
          >
            {s.label}
          </button>
        ))}
        <div className="mt-auto pt-4 border-t border-[var(--color-line)]">
          <button
            onClick={() => resetData()}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-red hover:bg-red/5 transition-colors"
          >
            Reset to Default
          </button>
          <button
            onClick={logout}
            className="w-full mt-2 flex items-center justify-center gap-2 px-3 py-2 rounded-md text-sm font-medium text-[var(--color-ink)] border border-[var(--color-line)] hover:bg-black/5 transition-colors"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="ml-80 p-8 max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="font-serif-editorial text-2xl font-semibold tracking-tight">
            Edit Portfolio Content
          </h1>
          <p className="text-sm text-[var(--color-ink-dim)]">
            Changes save live to browser storage and update the portfolio instantly.
          </p>
        </div>

        {activeSection === "site" && (
          <Section title="Hero & Site Identity">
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
          </Section>
        )}

        {activeSection === "social" && (
          <Section title="Social Links">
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
          </Section>
        )}

        {activeSection === "featured" && (
          <Section title="Featured Work Projects">
            {data.featuredWork.map((item, i) => (
              <div
                key={item.id}
                className="rounded-md border border-[var(--color-line)] p-4 mb-3 bg-[var(--color-card)]"
              >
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
              </div>
            ))}
          </Section>
        )}

        {activeSection === "more" && (
          <Section title="More Work Links">
            {data.moreWork.map((item, i) => (
              <div key={item.title} className="mb-4 space-y-2">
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
              </div>
            ))}
          </Section>
        )}

        {activeSection === "snippets" && (
          <Section title="UI Snippets">
            {data.snippets.map((snip, i) => (
              <div key={snip.id} className="mb-4 rounded-md border border-[var(--color-line)] p-3 bg-[var(--color-card)] space-y-2">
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
                <Textarea
                  label="Description"
                  value={snip.description}
                  onChange={(v) => {
                    const next = [...data.snippets];
                    next[i] = { ...next[i], description: v };
                    setField("snippets", next);
                  }}
                />
              </div>
            ))}
          </Section>
        )}

        {activeSection === "journeys" && (
          <Section title="Journeys">
            {data.journeys.map((j, i) => (
              <div key={j.id} className="mb-4 space-y-2">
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
              </div>
            ))}
          </Section>
        )}

        {activeSection === "worklog" && (
          <Section title="Work Log Entries">
            {data.workLog.map((w, i) => (
              <div key={w.num} className="mb-4 rounded-md border border-[var(--color-line)] p-3 bg-[var(--color-card)] space-y-2">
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
              </div>
            ))}
          </Section>
        )}

        {activeSection === "gallery" && (
          <Section title="Gallery Moments">
            {data.gallery.map((g, i) => (
              <div key={g.id} className="mb-4 space-y-2">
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
              </div>
            ))}
          </Section>
        )}

        {activeSection === "playlist" && (
          <Section title="Playlist Tracks">
            {data.playlist.map((p, i) => (
              <div key={p.title} className="mb-4 space-y-2">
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
              </div>
            ))}
          </Section>
        )}

        {activeSection === "context" && (
          <Section title="Context / Decorative Tabs">
            {data.contextTabs.map((t, i) => (
              <div key={t.id} className="mb-4 space-y-2">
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
              </div>
            ))}
          </Section>
        )}

        {activeSection === "footer" && (
          <Section title="Footer">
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
          </Section>
        )}
      </div>
    </div>
  );
}
