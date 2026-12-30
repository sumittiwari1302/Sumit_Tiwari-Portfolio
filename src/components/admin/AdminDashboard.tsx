"use client";

import React, { useState } from "react";
import {
  LayoutDashboard,
  Sparkles,
  Palette,
  FolderKanban,
  Briefcase,
  Wrench,
  GraduationCap,
  MessageSquareQuote,
  Globe,
  Image as ImageIcon,
  Mail,
  Save,
  Eye,
  Rocket,
  RotateCcw,
  LogOut,
  Menu,
  X,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { useAdminData } from "@/context/AdminContext";
import {
  AddButton,
  Card,
  Field,
  ItemToolbar,
  MediaUploadInput,
  inputClass,
  reorderList,
  textareaClass,
} from "./CmsControls";
import { MediaLibraryTab } from "./MediaLibraryTab";

type TabId =
  | "overview"
  | "hero"
  | "navigation"
  | "projects"
  | "experience"
  | "skills"
  | "education"
  | "testimonials"
  | "about"
  | "media"
  | "footer";

const NAV_ITEMS: { id: TabId; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "hero", label: "Hero & Resume", icon: Sparkles },
  { id: "navigation", label: "Nav & Theme", icon: Palette },
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "skills", label: "Skills & Services", icon: Wrench },
  { id: "education", label: "Education & Certs", icon: GraduationCap },
  { id: "testimonials", label: "Testimonials", icon: MessageSquareQuote },
  { id: "about", label: "About & Snippets", icon: Globe },
  { id: "media", label: "Media Library", icon: ImageIcon },
  { id: "footer", label: "Contact & Footer", icon: Mail },
];

export function AdminDashboard() {
  const {
    isAuthenticated,
    authLoading,
    data,
    hasUnsavedChanges,
    lastSavedAt,
    lastPublishedAt,
    saving,
    publishing,
    updateData,
    setField,
    saveDraft,
    publishChanges,
    resetData,
    logout,
  } = useAdminData();

  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toast, setToast] = useState<{ msg: string; type: "ok" | "err" } | null>(null);

  const notify = (msg: string, type: "ok" | "err" = "ok") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3200);
  };

  if (authLoading || !isAuthenticated) {
    return null;
  }

  const handleSave = async () => {
    const ok = await saveDraft();
    notify(ok ? "Draft saved to database" : "Failed to save draft", ok ? "ok" : "err");
  };

  const handlePublish = async () => {
    const ok = await publishChanges();
    notify(
      ok ? "Changes published to live portfolio!" : "Failed to publish changes",
      ok ? "ok" : "err"
    );
  };

  const handlePreview = async () => {
    if (hasUnsavedChanges) {
      await saveDraft();
    }
    window.open("/?preview=1", "_blank", "noopener,noreferrer");
  };

  const handleReset = async () => {
    if (!window.confirm("Reset draft content back to default portfolio data?")) return;
    const ok = await resetData();
    notify(ok ? "Draft reset to defaults" : "Failed to reset", ok ? "ok" : "err");
  };

  return (
    <div className="min-h-screen bg-[#0d0e11] text-zinc-100 flex">
      {/* Mobile sidebar backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-50 h-screen w-64 shrink-0 border-r border-zinc-800/90 bg-[#111318] flex flex-col transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <div className="h-16 px-5 border-b border-zinc-800/80 flex items-center justify-between">
          <div>
            <span className="text-sm font-semibold text-white tracking-tight">
              Portfolio CMS
            </span>
            <span className="block text-[11px] text-zinc-500">Sumit Tiwari</span>
          </div>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1 text-zinc-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#ff5a36]/15 text-[#ff5a36] border border-[#ff5a36]/25"
                    : "text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/60"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-zinc-800/80 space-y-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 rounded-lg border border-zinc-800 bg-[#0d0e11] hover:bg-zinc-800/70 px-3 py-2 text-xs text-zinc-300 transition-colors"
          >
            View Live Site ↗
          </a>
          <button
            type="button"
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 rounded-lg border border-zinc-800 hover:border-red-500/40 hover:bg-red-500/10 px-3 py-2 text-xs text-zinc-400 hover:text-red-300 transition-colors cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Top Bar */}
        <header className="sticky top-0 z-30 h-16 border-b border-zinc-800/90 bg-[#0d0e11]/90 backdrop-blur-md px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg border border-zinc-800 text-zinc-300"
            >
              <Menu className="w-4 h-4" />
            </button>
            <h2 className="text-sm font-semibold text-white">
              {NAV_ITEMS.find((i) => i.id === activeTab)?.label}
            </h2>
            {hasUnsavedChanges && (
              <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 text-[11px] text-amber-300">
                Unsaved changes
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReset}
              title="Reset draft to defaults"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-zinc-800 hover:bg-zinc-800 px-3 py-1.5 text-xs text-zinc-400 hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>

            <button
              type="button"
              onClick={handlePreview}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-800/80 hover:bg-zinc-800 px-3 py-1.5 text-xs font-medium text-zinc-100 transition-colors cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Live Preview</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={saving}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-100 hover:bg-white text-zinc-900 px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{saving ? "Saving..." : "Save Changes"}</span>
            </button>

            <button
              type="button"
              onClick={handlePublish}
              disabled={publishing}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#ff5a36] hover:bg-[#ff6d4d] text-white px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
            >
              <Rocket className="w-3.5 h-3.5" />
              <span>{publishing ? "Publishing..." : "Publish Changes"}</span>
            </button>
          </div>
        </header>

        {/* Toast */}
        {toast && (
          <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-xl border border-zinc-700 bg-[#181a20] px-4 py-3 text-xs font-medium text-white shadow-2xl">
            {toast.type === "ok" ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            ) : (
              <AlertCircle className="w-4 h-4 text-red-400" />
            )}
            <span>{toast.msg}</span>
          </div>
        )}

        {/* Tab Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-5xl w-full mx-auto space-y-6">
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="rounded-xl border border-zinc-800 bg-[#14161b] p-4">
                  <p className="text-xs text-zinc-400">Featured Projects</p>
                  <p className="text-2xl font-semibold text-white mt-1">
                    {data.featuredWork.length}
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-800 bg-[#14161b] p-4">
                  <p className="text-xs text-zinc-400">Work Log Entries</p>
                  <p className="text-2xl font-semibold text-white mt-1">
                    {data.workLog.length}
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-800 bg-[#14161b] p-4">
                  <p className="text-xs text-zinc-400">Skill Groups</p>
                  <p className="text-2xl font-semibold text-white mt-1">
                    {data.skills.length}
                  </p>
                </div>
                <div className="rounded-xl border border-zinc-800 bg-[#14161b] p-4">
                  <p className="text-xs text-zinc-400">UI Snippets</p>
                  <p className="text-2xl font-semibold text-white mt-1">
                    {data.snippets.length}
                  </p>
                </div>
              </div>

              <Card
                title="Publishing Workflow"
                description="Your portfolio uses a Draft & Published SQLite database."
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="rounded-lg border border-zinc-800 bg-[#0d0e11] p-4">
                    <p className="text-zinc-400">Last Draft Saved</p>
                    <p className="text-zinc-100 font-mono mt-1">
                      {lastSavedAt ? new Date(lastSavedAt).toLocaleString() : "—"}
                    </p>
                  </div>
                  <div className="rounded-lg border border-zinc-800 bg-[#0d0e11] p-4">
                    <p className="text-zinc-400">Last Published Live</p>
                    <p className="text-zinc-100 font-mono mt-1">
                      {lastPublishedAt
                        ? new Date(lastPublishedAt).toLocaleString()
                        : "—"}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          )}

          {activeTab === "hero" && (
            <div className="space-y-6">
              <Card title="Hero Identity & Copy">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Eyebrow / Role">
                    <input
                      className={inputClass}
                      value={data.site.eyebrow}
                      onChange={(e) =>
                        updateData({ site: { ...data.site, eyebrow: e.target.value } })
                      }
                    />
                  </Field>
                  <Field label="Name Lead">
                    <input
                      className={inputClass}
                      value={data.site.nameLead}
                      onChange={(e) =>
                        updateData({ site: { ...data.site, nameLead: e.target.value } })
                      }
                    />
                  </Field>
                  <Field label="Display Name">
                    <input
                      className={inputClass}
                      value={data.site.name}
                      onChange={(e) =>
                        updateData({ site: { ...data.site, name: e.target.value } })
                      }
                    />
                  </Field>
                  <Field label="Statement">
                    <input
                      className={inputClass}
                      value={data.site.statement}
                      onChange={(e) =>
                        updateData({ site: { ...data.site, statement: e.target.value } })
                      }
                    />
                  </Field>
                  <Field label="Statement Work Link Label">
                    <input
                      className={inputClass}
                      value={data.site.statementWork}
                      onChange={(e) =>
                        updateData({
                          site: { ...data.site, statementWork: e.target.value },
                        })
                      }
                    />
                  </Field>
                </div>
              </Card>

              <Card title="Images & Resume">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <MediaUploadInput
                    label="Hero Background Image"
                    value={data.site.heroBgImage}
                    onChange={(url) =>
                      updateData({ site: { ...data.site, heroBgImage: url } })
                    }
                    category="hero"
                  />
                  <MediaUploadInput
                    label="Profile Portrait Image"
                    value={data.site.profileImage}
                    onChange={(url) =>
                      updateData({ site: { ...data.site, profileImage: url } })
                    }
                    category="profile"
                  />
                  <MediaUploadInput
                    label="Resume PDF / Link"
                    value={data.site.resumeUrl}
                    onChange={(url) =>
                      updateData({ site: { ...data.site, resumeUrl: url } })
                    }
                    accept="application/pdf,image/*"
                    category="resume"
                    placeholder="Upload PDF or paste URL"
                  />
                  <Field label="Resume Button Label">
                    <input
                      className={inputClass}
                      value={data.site.resumeLabel}
                      onChange={(e) =>
                        updateData({
                          site: { ...data.site, resumeLabel: e.target.value },
                        })
                      }
                    />
                  </Field>
                </div>
              </Card>

              <Card
                title="Hero Polaroids"
                action={
                  <AddButton
                    label="Add Polaroid"
                    onClick={() =>
                      setField("polaroids", [
                        ...data.polaroids,
                        {
                          id: `pol-${Date.now()}`,
                          caption: "New moment",
                          rotation: 0,
                          variant: "workspace",
                          tag: "Moment",
                        },
                      ])
                    }
                  />
                }
              >
                <div className="space-y-4">
                  {data.polaroids.map((p, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-zinc-800 bg-[#0d0e11] p-4"
                    >
                      <ItemToolbar
                        index={idx}
                        total={data.polaroids.length}
                        label={`Polaroid #${idx + 1}`}
                        onMoveUp={() =>
                          setField("polaroids", reorderList(data.polaroids, idx, idx - 1))
                        }
                        onMoveDown={() =>
                          setField("polaroids", reorderList(data.polaroids, idx, idx + 1))
                        }
                        onDelete={() =>
                          setField(
                            "polaroids",
                            data.polaroids.filter((_, i) => i !== idx)
                          )
                        }
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Field label="Tag">
                          <input
                            className={inputClass}
                            value={p.tag}
                            onChange={(e) => {
                              const next = [...data.polaroids];
                              next[idx] = { ...p, tag: e.target.value };
                              setField("polaroids", next);
                            }}
                          />
                        </Field>
                        <Field label="Caption">
                          <input
                            className={inputClass}
                            value={p.caption}
                            onChange={(e) => {
                              const next = [...data.polaroids];
                              next[idx] = { ...p, caption: e.target.value };
                              setField("polaroids", next);
                            }}
                          />
                        </Field>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {activeTab === "navigation" && (
            <div className="space-y-6">
              <Card title="Theme & Appearance">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field label="Accent Color">
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={data.theme.accentColor}
                        onChange={(e) =>
                          updateData({
                            theme: { ...data.theme, accentColor: e.target.value },
                          })
                        }
                        className="h-9 w-12 rounded border border-zinc-800 bg-transparent cursor-pointer"
                      />
                      <input
                        className={inputClass}
                        value={data.theme.accentColor}
                        onChange={(e) =>
                          updateData({
                            theme: { ...data.theme, accentColor: e.target.value },
                          })
                        }
                      />
                    </div>
                  </Field>
                  <Field label="Sans Font">
                    <input
                      className={inputClass}
                      value={data.theme.fontSans}
                      onChange={(e) =>
                        updateData({
                          theme: { ...data.theme, fontSans: e.target.value },
                        })
                      }
                    />
                  </Field>
                  <Field label="Serif Font">
                    <input
                      className={inputClass}
                      value={data.theme.fontSerif}
                      onChange={(e) =>
                        updateData({
                          theme: { ...data.theme, fontSerif: e.target.value },
                        })
                      }
                    />
                  </Field>
                </div>
              </Card>

              <Card
                title="Navigation Links"
                action={
                  <AddButton
                    label="Add Link"
                    onClick={() =>
                      updateData({
                        navigation: {
                          ...data.navigation,
                          navLinks: [
                            ...data.navigation.navLinks,
                            { label: "New Link", href: "#section", visible: true },
                          ],
                        },
                      })
                    }
                  />
                }
              >
                <div className="space-y-3">
                  {data.navigation.navLinks.map((link, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-zinc-800 bg-[#0d0e11] p-4"
                    >
                      <ItemToolbar
                        index={idx}
                        total={data.navigation.navLinks.length}
                        label={link.label || `Link #${idx + 1}`}
                        onMoveUp={() =>
                          updateData({
                            navigation: {
                              ...data.navigation,
                              navLinks: reorderList(
                                data.navigation.navLinks,
                                idx,
                                idx - 1
                              ),
                            },
                          })
                        }
                        onMoveDown={() =>
                          updateData({
                            navigation: {
                              ...data.navigation,
                              navLinks: reorderList(
                                data.navigation.navLinks,
                                idx,
                                idx + 1
                              ),
                            },
                          })
                        }
                        onDelete={() =>
                          updateData({
                            navigation: {
                              ...data.navigation,
                              navLinks: data.navigation.navLinks.filter(
                                (_, i) => i !== idx
                              ),
                            },
                          })
                        }
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
                        <Field label="Label">
                          <input
                            className={inputClass}
                            value={link.label}
                            onChange={(e) => {
                              const next = [...data.navigation.navLinks];
                              next[idx] = { ...link, label: e.target.value };
                              updateData({
                                navigation: { ...data.navigation, navLinks: next },
                              });
                            }}
                          />
                        </Field>
                        <Field label="Target URL / Anchor">
                          <input
                            className={inputClass}
                            value={link.href}
                            onChange={(e) => {
                              const next = [...data.navigation.navLinks];
                              next[idx] = { ...link, href: e.target.value };
                              updateData({
                                navigation: { ...data.navigation, navLinks: next },
                              });
                            }}
                          />
                        </Field>
                        <label className="flex items-center gap-2 text-xs text-zinc-300 pt-5 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={link.visible}
                            onChange={(e) => {
                              const next = [...data.navigation.navLinks];
                              next[idx] = { ...link, visible: e.target.checked };
                              updateData({
                                navigation: { ...data.navigation, navLinks: next },
                              });
                            }}
                          />
                          Visible in Navbar
                        </label>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {activeTab === "projects" && (
            <div className="space-y-6">
              <Card
                title="Featured Projects"
                action={
                  <AddButton
                    label="Add Project"
                    onClick={() =>
                      setField("featuredWork", [
                        ...data.featuredWork,
                        {
                          id: `proj-${Date.now()}`,
                          title: "New Project",
                          meta: "2026 · Full-Stack",
                          org: "Personal",
                          headlineLead: "Building ",
                          headlineItalic: "something",
                          headlineTail: " new.",
                          subcopy: "Project summary...",
                          stack: ["Next.js", "TypeScript"],
                          accentBg: "#ff5a36",
                          visualKind: "nirogi",
                          coverImage: "/images/work-nirogi.png",
                          href: "",
                          repoUrl: "",
                          hrefLabel: "View Project",
                        },
                      ])
                    }
                  />
                }
              >
                <div className="space-y-4">
                  {data.featuredWork.map((proj, idx) => (
                    <div
                      key={proj.id}
                      className="rounded-lg border border-zinc-800 bg-[#0d0e11] p-4 space-y-3"
                    >
                      <ItemToolbar
                        index={idx}
                        total={data.featuredWork.length}
                        label={proj.title}
                        onMoveUp={() =>
                          setField(
                            "featuredWork",
                            reorderList(data.featuredWork, idx, idx - 1)
                          )
                        }
                        onMoveDown={() =>
                          setField(
                            "featuredWork",
                            reorderList(data.featuredWork, idx, idx + 1)
                          )
                        }
                        onDelete={() =>
                          setField(
                            "featuredWork",
                            data.featuredWork.filter((_, i) => i !== idx)
                          )
                        }
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Field label="Title">
                          <input
                            className={inputClass}
                            value={proj.title}
                            onChange={(e) => {
                              const next = [...data.featuredWork];
                              next[idx] = { ...proj, title: e.target.value };
                              setField("featuredWork", next);
                            }}
                          />
                        </Field>
                        <Field label="Meta / Year">
                          <input
                            className={inputClass}
                            value={proj.meta}
                            onChange={(e) => {
                              const next = [...data.featuredWork];
                              next[idx] = { ...proj, meta: e.target.value };
                              setField("featuredWork", next);
                            }}
                          />
                        </Field>
                        <Field label="Organization">
                          <input
                            className={inputClass}
                            value={proj.org}
                            onChange={(e) => {
                              const next = [...data.featuredWork];
                              next[idx] = { ...proj, org: e.target.value };
                              setField("featuredWork", next);
                            }}
                          />
                        </Field>
                        <Field label="Project URL">
                          <input
                            className={inputClass}
                            value={proj.href || ""}
                            onChange={(e) => {
                              const next = [...data.featuredWork];
                              next[idx] = { ...proj, href: e.target.value };
                              setField("featuredWork", next);
                            }}
                          />
                        </Field>
                        <div className="sm:col-span-2">
                          <MediaUploadInput
                            label="Cover Image"
                            value={proj.coverImage}
                            onChange={(url) => {
                              const next = [...data.featuredWork];
                              next[idx] = { ...proj, coverImage: url };
                              setField("featuredWork", next);
                            }}
                            category="projects"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <Field label="Subcopy / Summary">
                            <textarea
                              className={textareaClass}
                              value={proj.subcopy}
                              onChange={(e) => {
                                const next = [...data.featuredWork];
                                next[idx] = { ...proj, subcopy: e.target.value };
                                setField("featuredWork", next);
                              }}
                            />
                          </Field>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {activeTab === "experience" && (
            <div className="space-y-6">
              <Card
                title="Work Log / Experience"
                action={
                  <AddButton
                    label="Add Experience"
                    onClick={() =>
                      setField("workLog", [
                        ...data.workLog,
                        {
                          num: `0${data.workLog.length + 1}`,
                          org: "Company Name",
                          role: "Role Title",
                          badge: "2026",
                          summary: "What you built and shipped...",
                        },
                      ])
                    }
                  />
                }
              >
                <div className="space-y-4">
                  {data.workLog.map((item, idx) => (
                    <div
                      key={idx}
                      className="rounded-lg border border-zinc-800 bg-[#0d0e11] p-4 space-y-3"
                    >
                      <ItemToolbar
                        index={idx}
                        total={data.workLog.length}
                        label={`${item.org} — ${item.role}`}
                        onMoveUp={() =>
                          setField("workLog", reorderList(data.workLog, idx, idx - 1))
                        }
                        onMoveDown={() =>
                          setField("workLog", reorderList(data.workLog, idx, idx + 1))
                        }
                        onDelete={() =>
                          setField(
                            "workLog",
                            data.workLog.filter((_, i) => i !== idx)
                          )
                        }
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <Field label="Organization">
                          <input
                            className={inputClass}
                            value={item.org}
                            onChange={(e) => {
                              const next = [...data.workLog];
                              next[idx] = { ...item, org: e.target.value };
                              setField("workLog", next);
                            }}
                          />
                        </Field>
                        <Field label="Role">
                          <input
                            className={inputClass}
                            value={item.role}
                            onChange={(e) => {
                              const next = [...data.workLog];
                              next[idx] = { ...item, role: e.target.value };
                              setField("workLog", next);
                            }}
                          />
                        </Field>
                        <Field label="Period / Badge">
                          <input
                            className={inputClass}
                            value={item.badge}
                            onChange={(e) => {
                              const next = [...data.workLog];
                              next[idx] = { ...item, badge: e.target.value };
                              setField("workLog", next);
                            }}
                          />
                        </Field>
                        <div className="sm:col-span-3">
                          <Field label="Summary">
                            <textarea
                              className={textareaClass}
                              value={item.summary}
                              onChange={(e) => {
                                const next = [...data.workLog];
                                next[idx] = { ...item, summary: e.target.value };
                                setField("workLog", next);
                              }}
                            />
                          </Field>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {activeTab === "skills" && (
            <div className="space-y-6">
              <Card
                title="Skills & Tech Stack"
                action={
                  <AddButton
                    label="Add Skill Group"
                    onClick={() =>
                      setField("skills", [
                        ...data.skills,
                        {
                          id: `skill-${Date.now()}`,
                          category: "New Category",
                          items: ["Skill 1", "Skill 2"],
                        },
                      ])
                    }
                  />
                }
              >
                <div className="space-y-4">
                  {data.skills.map((grp, idx) => (
                    <div
                      key={grp.id}
                      className="rounded-lg border border-zinc-800 bg-[#0d0e11] p-4 space-y-3"
                    >
                      <ItemToolbar
                        index={idx}
                        total={data.skills.length}
                        label={grp.category}
                        onMoveUp={() =>
                          setField("skills", reorderList(data.skills, idx, idx - 1))
                        }
                        onMoveDown={() =>
                          setField("skills", reorderList(data.skills, idx, idx + 1))
                        }
                        onDelete={() =>
                          setField(
                            "skills",
                            data.skills.filter((_, i) => i !== idx)
                          )
                        }
                      />
                      <Field label="Category Name">
                        <input
                          className={inputClass}
                          value={grp.category}
                          onChange={(e) => {
                            const next = [...data.skills];
                            next[idx] = { ...grp, category: e.target.value };
                            setField("skills", next);
                          }}
                        />
                      </Field>
                      <Field label="Skills (comma-separated)">
                        <input
                          className={inputClass}
                          value={grp.items.join(", ")}
                          onChange={(e) => {
                            const next = [...data.skills];
                            next[idx] = {
                              ...grp,
                              items: e.target.value
                                .split(",")
                                .map((s) => s.trim())
                                .filter(Boolean),
                            };
                            setField("skills", next);
                          }}
                        />
                      </Field>
                    </div>
                  ))}
                </div>
              </Card>

              <Card
                title="Services"
                action={
                  <AddButton
                    label="Add Service"
                    onClick={() =>
                      setField("services", [
                        ...data.services,
                        {
                          id: `srv-${Date.now()}`,
                          title: "New Service",
                          description: "Service description...",
                          icon: "sparkles",
                        },
                      ])
                    }
                  />
                }
              >
                <div className="space-y-4">
                  {data.services.map((srv, idx) => (
                    <div
                      key={srv.id}
                      className="rounded-lg border border-zinc-800 bg-[#0d0e11] p-4 space-y-3"
                    >
                      <ItemToolbar
                        index={idx}
                        total={data.services.length}
                        label={srv.title}
                        onMoveUp={() =>
                          setField("services", reorderList(data.services, idx, idx - 1))
                        }
                        onMoveDown={() =>
                          setField("services", reorderList(data.services, idx, idx + 1))
                        }
                        onDelete={() =>
                          setField(
                            "services",
                            data.services.filter((_, i) => i !== idx)
                          )
                        }
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Field label="Title">
                          <input
                            className={inputClass}
                            value={srv.title}
                            onChange={(e) => {
                              const next = [...data.services];
                              next[idx] = { ...srv, title: e.target.value };
                              setField("services", next);
                            }}
                          />
                        </Field>
                        <Field label="Tag / Icon">
                          <input
                            className={inputClass}
                            value={srv.icon}
                            onChange={(e) => {
                              const next = [...data.services];
                              next[idx] = { ...srv, icon: e.target.value };
                              setField("services", next);
                            }}
                          />
                        </Field>
                        <div className="sm:col-span-2">
                          <Field label="Description">
                            <textarea
                              className={textareaClass}
                              value={srv.description}
                              onChange={(e) => {
                                const next = [...data.services];
                                next[idx] = { ...srv, description: e.target.value };
                                setField("services", next);
                              }}
                            />
                          </Field>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {activeTab === "education" && (
            <div className="space-y-6">
              <Card
                title="Education"
                action={
                  <AddButton
                    label="Add Education"
                    onClick={() =>
                      setField("education", [
                        ...data.education,
                        {
                          id: `edu-${Date.now()}`,
                          institution: "University Name",
                          degree: "Degree",
                          period: "2022 – 2026",
                          location: "City",
                          description: "",
                        },
                      ])
                    }
                  />
                }
              >
                <div className="space-y-4">
                  {data.education.map((edu, idx) => (
                    <div
                      key={edu.id}
                      className="rounded-lg border border-zinc-800 bg-[#0d0e11] p-4 space-y-3"
                    >
                      <ItemToolbar
                        index={idx}
                        total={data.education.length}
                        label={edu.institution}
                        onMoveUp={() =>
                          setField("education", reorderList(data.education, idx, idx - 1))
                        }
                        onMoveDown={() =>
                          setField("education", reorderList(data.education, idx, idx + 1))
                        }
                        onDelete={() =>
                          setField(
                            "education",
                            data.education.filter((_, i) => i !== idx)
                          )
                        }
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Field label="Institution">
                          <input
                            className={inputClass}
                            value={edu.institution}
                            onChange={(e) => {
                              const next = [...data.education];
                              next[idx] = { ...edu, institution: e.target.value };
                              setField("education", next);
                            }}
                          />
                        </Field>
                        <Field label="Degree">
                          <input
                            className={inputClass}
                            value={edu.degree}
                            onChange={(e) => {
                              const next = [...data.education];
                              next[idx] = { ...edu, degree: e.target.value };
                              setField("education", next);
                            }}
                          />
                        </Field>
                        <Field label="Period">
                          <input
                            className={inputClass}
                            value={edu.period}
                            onChange={(e) => {
                              const next = [...data.education];
                              next[idx] = { ...edu, period: e.target.value };
                              setField("education", next);
                            }}
                          />
                        </Field>
                        <Field label="Location">
                          <input
                            className={inputClass}
                            value={edu.location}
                            onChange={(e) => {
                              const next = [...data.education];
                              next[idx] = { ...edu, location: e.target.value };
                              setField("education", next);
                            }}
                          />
                        </Field>
                        <div className="sm:col-span-2">
                          <Field label="Description">
                            <textarea
                              className={textareaClass}
                              value={edu.description}
                              onChange={(e) => {
                                const next = [...data.education];
                                next[idx] = { ...edu, description: e.target.value };
                                setField("education", next);
                              }}
                            />
                          </Field>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

              <Card
                title="Certifications & Awards"
                action={
                  <AddButton
                    label="Add Certification"
                    onClick={() =>
                      setField("certifications", [
                        ...data.certifications,
                        {
                          id: `cert-${Date.now()}`,
                          title: "Certification Title",
                          issuer: "Issuer",
                          date: "2026",
                          credentialUrl: "",
                          image: "",
                        },
                      ])
                    }
                  />
                }
              >
                <div className="space-y-4">
                  {data.certifications.map((cert, idx) => (
                    <div
                      key={cert.id}
                      className="rounded-lg border border-zinc-800 bg-[#0d0e11] p-4 space-y-3"
                    >
                      <ItemToolbar
                        index={idx}
                        total={data.certifications.length}
                        label={cert.title}
                        onMoveUp={() =>
                          setField(
                            "certifications",
                            reorderList(data.certifications, idx, idx - 1)
                          )
                        }
                        onMoveDown={() =>
                          setField(
                            "certifications",
                            reorderList(data.certifications, idx, idx + 1)
                          )
                        }
                        onDelete={() =>
                          setField(
                            "certifications",
                            data.certifications.filter((_, i) => i !== idx)
                          )
                        }
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <Field label="Title">
                          <input
                            className={inputClass}
                            value={cert.title}
                            onChange={(e) => {
                              const next = [...data.certifications];
                              next[idx] = { ...cert, title: e.target.value };
                              setField("certifications", next);
                            }}
                          />
                        </Field>
                        <Field label="Issuer">
                          <input
                            className={inputClass}
                            value={cert.issuer}
                            onChange={(e) => {
                              const next = [...data.certifications];
                              next[idx] = { ...cert, issuer: e.target.value };
                              setField("certifications", next);
                            }}
                          />
                        </Field>
                        <Field label="Date">
                          <input
                            className={inputClass}
                            value={cert.date}
                            onChange={(e) => {
                              const next = [...data.certifications];
                              next[idx] = { ...cert, date: e.target.value };
                              setField("certifications", next);
                            }}
                          />
                        </Field>
                        <Field label="Credential URL">
                          <input
                            className={inputClass}
                            value={cert.credentialUrl}
                            onChange={(e) => {
                              const next = [...data.certifications];
                              next[idx] = { ...cert, credentialUrl: e.target.value };
                              setField("certifications", next);
                            }}
                          />
                        </Field>
                        <div className="sm:col-span-2">
                          <MediaUploadInput
                            label="Certificate Image"
                            value={cert.image}
                            onChange={(url) => {
                              const next = [...data.certifications];
                              next[idx] = { ...cert, image: url };
                              setField("certifications", next);
                            }}
                            category="certificates"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {activeTab === "testimonials" && (
            <Card
              title="Testimonials"
              action={
                <AddButton
                  label="Add Testimonial"
                  onClick={() =>
                    setField("testimonials", [
                      ...data.testimonials,
                      {
                        id: `test-${Date.now()}`,
                        name: "Client / Colleague Name",
                        role: "Role",
                        company: "Company",
                        quote: "Great to work with!",
                        avatar: "",
                      },
                    ])
                  }
                />
              }
            >
              <div className="space-y-4">
                {data.testimonials.map((t, idx) => (
                  <div
                    key={t.id}
                    className="rounded-lg border border-zinc-800 bg-[#0d0e11] p-4 space-y-3"
                  >
                    <ItemToolbar
                      index={idx}
                      total={data.testimonials.length}
                      label={t.name}
                      onMoveUp={() =>
                        setField(
                          "testimonials",
                          reorderList(data.testimonials, idx, idx - 1)
                        )
                      }
                      onMoveDown={() =>
                        setField(
                          "testimonials",
                          reorderList(data.testimonials, idx, idx + 1)
                        )
                      }
                      onDelete={() =>
                        setField(
                          "testimonials",
                          data.testimonials.filter((_, i) => i !== idx)
                        )
                      }
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <Field label="Name">
                        <input
                          className={inputClass}
                          value={t.name}
                          onChange={(e) => {
                            const next = [...data.testimonials];
                            next[idx] = { ...t, name: e.target.value };
                            setField("testimonials", next);
                          }}
                        />
                      </Field>
                      <Field label="Role">
                        <input
                          className={inputClass}
                          value={t.role}
                          onChange={(e) => {
                            const next = [...data.testimonials];
                            next[idx] = { ...t, role: e.target.value };
                            setField("testimonials", next);
                          }}
                        />
                      </Field>
                      <Field label="Company">
                        <input
                          className={inputClass}
                          value={t.company}
                          onChange={(e) => {
                            const next = [...data.testimonials];
                            next[idx] = { ...t, company: e.target.value };
                            setField("testimonials", next);
                          }}
                        />
                      </Field>
                      <div className="sm:col-span-3">
                        <MediaUploadInput
                          label="Avatar Image"
                          value={t.avatar}
                          onChange={(url) => {
                            const next = [...data.testimonials];
                            next[idx] = { ...t, avatar: url };
                            setField("testimonials", next);
                          }}
                          category="testimonials"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <Field label="Quote">
                          <textarea
                            className={textareaClass}
                            value={t.quote}
                            onChange={(e) => {
                              const next = [...data.testimonials];
                              next[idx] = { ...t, quote: e.target.value };
                              setField("testimonials", next);
                            }}
                          />
                        </Field>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {activeTab === "about" && (
            <div className="space-y-6">
              <Card
                title="Journeys Timeline"
                action={
                  <AddButton
                    label="Add Journey"
                    onClick={() =>
                      setField("journeys", [
                        ...data.journeys,
                        {
                          id: `j-${Date.now()}`,
                          year: "2026",
                          title: "Milestone",
                          subtitle: "Location / Org",
                          caption: "Details...",
                        },
                      ])
                    }
                  />
                }
              >
                <div className="space-y-4">
                  {data.journeys.map((j, idx) => (
                    <div
                      key={j.id}
                      className="rounded-lg border border-zinc-800 bg-[#0d0e11] p-4 space-y-3"
                    >
                      <ItemToolbar
                        index={idx}
                        total={data.journeys.length}
                        label={`${j.year} — ${j.title}`}
                        onMoveUp={() =>
                          setField("journeys", reorderList(data.journeys, idx, idx - 1))
                        }
                        onMoveDown={() =>
                          setField("journeys", reorderList(data.journeys, idx, idx + 1))
                        }
                        onDelete={() =>
                          setField(
                            "journeys",
                            data.journeys.filter((_, i) => i !== idx)
                          )
                        }
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <Field label="Year">
                          <input
                            className={inputClass}
                            value={j.year}
                            onChange={(e) => {
                              const next = [...data.journeys];
                              next[idx] = { ...j, year: e.target.value };
                              setField("journeys", next);
                            }}
                          />
                        </Field>
                        <Field label="Title">
                          <input
                            className={inputClass}
                            value={j.title}
                            onChange={(e) => {
                              const next = [...data.journeys];
                              next[idx] = { ...j, title: e.target.value };
                              setField("journeys", next);
                            }}
                          />
                        </Field>
                        <Field label="Subtitle">
                          <input
                            className={inputClass}
                            value={j.subtitle}
                            onChange={(e) => {
                              const next = [...data.journeys];
                              next[idx] = { ...j, subtitle: e.target.value };
                              setField("journeys", next);
                            }}
                          />
                        </Field>
                        <div className="sm:col-span-3">
                          <Field label="Caption">
                            <textarea
                              className={textareaClass}
                              value={j.caption}
                              onChange={(e) => {
                                const next = [...data.journeys];
                                next[idx] = { ...j, caption: e.target.value };
                                setField("journeys", next);
                              }}
                            />
                          </Field>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {activeTab === "media" && <MediaLibraryTab onNotify={notify} />}

          {activeTab === "footer" && (
            <div className="space-y-6">
              <Card title="Contact & Social Links">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Email">
                    <input
                      className={inputClass}
                      value={data.socialLinks.email}
                      onChange={(e) =>
                        updateData({
                          socialLinks: { ...data.socialLinks, email: e.target.value },
                        })
                      }
                    />
                  </Field>
                  <Field label="GitHub URL">
                    <input
                      className={inputClass}
                      value={data.socialLinks.github}
                      onChange={(e) =>
                        updateData({
                          socialLinks: { ...data.socialLinks, github: e.target.value },
                        })
                      }
                    />
                  </Field>
                  <Field label="LinkedIn URL">
                    <input
                      className={inputClass}
                      value={data.socialLinks.linkedin}
                      onChange={(e) =>
                        updateData({
                          socialLinks: { ...data.socialLinks, linkedin: e.target.value },
                        })
                      }
                    />
                  </Field>
                  <Field label="Location">
                    <input
                      className={inputClass}
                      value={data.socialLinks.location || ""}
                      onChange={(e) =>
                        updateData({
                          socialLinks: { ...data.socialLinks, location: e.target.value },
                        })
                      }
                    />
                  </Field>
                </div>
              </Card>

              <Card title="Footer Copy">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Field label="Outro Headline">
                    <input
                      className={inputClass}
                      value={data.footer.outroText}
                      onChange={(e) =>
                        updateData({
                          footer: { ...data.footer, outroText: e.target.value },
                        })
                      }
                    />
                  </Field>
                  <Field label="Italic Highlight Word">
                    <input
                      className={inputClass}
                      value={data.footer.italicWord}
                      onChange={(e) =>
                        updateData({
                          footer: { ...data.footer, italicWord: e.target.value },
                        })
                      }
                    />
                  </Field>
                  <div className="sm:col-span-2">
                    <Field label="Footer About Text">
                      <textarea
                        className={textareaClass}
                        value={data.footer.aboutText}
                        onChange={(e) =>
                          updateData({
                            footer: { ...data.footer, aboutText: e.target.value },
                          })
                        }
                      />
                    </Field>
                  </div>
                  <Field label="Legal / Copyright">
                    <input
                      className={inputClass}
                      value={data.footer.legal}
                      onChange={(e) =>
                        updateData({
                          footer: { ...data.footer, legal: e.target.value },
                        })
                      }
                    />
                  </Field>
                  <Field label="Footer Email Text">
                    <input
                      className={inputClass}
                      value={data.footer.emailText}
                      onChange={(e) =>
                        updateData({
                          footer: { ...data.footer, emailText: e.target.value },
                        })
                      }
                    />
                  </Field>
                </div>
              </Card>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
