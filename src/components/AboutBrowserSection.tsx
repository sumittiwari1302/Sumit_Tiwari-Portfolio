"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  DECORATIVE_BROWSER_TABS,
  GALLERY_MOMENTS,
  JOURNEYS_DATA,
  PLAYLIST_TRACKS,
  SOCIAL_LINKS,
  WORK_LOG_ENTRIES,
} from "@/data/portfolio";
import { soundEngine } from "@/lib/sound";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
} from "./GeometricIcons";

gsap.registerPlugin(ScrollTrigger);

type BrowserTabId =
  | "about"
  | "work-log"
  | "journeys"
  | "playlist"
  | "gallery"
  | "new-tab";

const CORE_TABS: { id: BrowserTabId; label: string; url: string }[] = [
  { id: "about", label: "about me", url: "https://sumit.dev/about" },
  { id: "work-log", label: "work log", url: "https://sumit.dev/work-log" },
  { id: "journeys", label: "journeys", url: "https://sumit.dev/journeys" },
  { id: "playlist", label: "not UR type", url: "https://sumit.dev/playlist" },
  { id: "gallery", label: "gallery", url: "https://sumit.dev/gallery" },
  { id: "new-tab", label: "+", url: "https://google.com" },
];

const DECO_FAVICON_COLORS: Record<string, string> = {
  "tab-nirogi": "#3b9f7a",
  "tab-swastik": "#e8a838",
  "tab-ecsoc": "#e25531",
  "tab-planora": "#22c55e",
};

const GALLERY_IMAGE_PATHS: Record<string, string> = {
  g1: "/images/gallery-desk.jpg",
  g2: "/images/polaroid-desk.jpg",
  g3: "/images/gallery-hackathon.jpg",
  g4: "/images/sumit-portrait.jpg",
  g5: "/images/polaroid-hills.jpg",
  g6: "/images/summit-mountains.jpg",
};

export function AboutBrowserSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const windowCardRef = useRef<HTMLDivElement>(null);
  const lastAutoBucketRef = useRef<number>(-1);
  const [openDecoIds, setOpenDecoIds] = useState<string[]>(
    DECORATIVE_BROWSER_TABS.map((t) => t.id),
  );
  const [activeTab, setActiveTab] = useState<BrowserTabId>("about");
  const [selectedJourneyId, setSelectedJourneyId] = useState(
    JOURNEYS_DATA[0].id,
  );
  const [trackIndex, setTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackProgress, setTrackProgress] = useState(28);
  const [searchQuery, setSearchQuery] = useState("");
  const playTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    const card = windowCardRef.current;
    if (!el || !card) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced) {
      card.style.transform = "none";
      card.style.opacity = "1";
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 92%",
      end: "top 45%",
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        el.style.setProperty("--enter", p.toFixed(3));
        card.style.transform = `translateY(${((1 - p) * 14).toFixed(1)}px) scale(${(0.985 + p * 0.015).toFixed(4)})`;
        card.style.opacity = (0.85 + p * 0.15).toFixed(3);
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  // Scroll-pinned auto-advancing tab progression on desktop (matching samaymaurya.com .browser-stage)
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const order: BrowserTabId[] = [
          "about",
          "work-log",
          "journeys",
          "playlist",
          "gallery",
        ];

        const pinTrig = ScrollTrigger.create({
          trigger: stageEl,
          start: "top 18px",
          end: "bottom bottom",
          refreshPriority: 0,
          scrub: true,
          onUpdate: (self) => {
            const p = self.progress;
            const bucket = Math.min(
              order.length - 1,
              Math.floor(p * order.length),
            );
            if (bucket !== lastAutoBucketRef.current) {
              lastAutoBucketRef.current = bucket;
              setActiveTab(order[bucket]);
            }
          },
        });

        return () => {
          pinTrig.kill();
        };
      },
    );

    return () => mm.revert();
  }, []);

  useEffect(() => {
    if (!isPlaying) {
      if (playTimerRef.current) window.clearInterval(playTimerRef.current);
      return;
    }
    playTimerRef.current = window.setInterval(() => {
      setTrackProgress((p) => (p >= 100 ? 0 : p + 2));
    }, 350);
    return () => {
      if (playTimerRef.current) window.clearInterval(playTimerRef.current);
    };
  }, [isPlaying]);

  const currentUrl =
    CORE_TABS.find((t) => t.id === activeTab)?.url ?? "https://sumit.dev/about";

  const mainOrder: BrowserTabId[] = [
    "about",
    "work-log",
    "journeys",
    "playlist",
    "gallery",
  ];
  const currentIdxInOrder = Math.max(0, mainOrder.indexOf(activeTab));
  const nextTabId =
    mainOrder[(currentIdxInOrder + 1) % mainOrder.length];
  const nextTabLabel =
    CORE_TABS.find((t) => t.id === nextTabId)?.label ?? "about me";

  const closeDecoTab = (id: string) => {
    soundEngine.play("close");
    setOpenDecoIds((prev) => prev.filter((item) => item !== id));
  };

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    let next = idx;
    if (e.key === "ArrowRight") next = (idx + 1) % CORE_TABS.length;
    else if (e.key === "ArrowLeft")
      next = (idx - 1 + CORE_TABS.length) % CORE_TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = CORE_TABS.length - 1;
    else return;

    e.preventDefault();
    soundEngine.play("tab");
    setActiveTab(CORE_TABS[next].id);
    const tabs =
      e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
        '[role="tab"]',
      );
    tabs?.[next]?.focus();
  };

  const activeJourney =
    JOURNEYS_DATA.find((j) => j.id === selectedJourneyId) ?? JOURNEYS_DATA[0];
  const activeTrack = PLAYLIST_TRACKS[trackIndex] ?? PLAYLIST_TRACKS[0];

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-label="About Sumit"
      className="browser-section paper-grain bg-[var(--color-paper)] text-[var(--color-ink)] border-t border-[var(--color-line)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-16 lg:px-20">
        {/* Heading + Right-Tilted Handwritten Tab Annotation matching samaymaurya.com */}
        <div className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-serif-editorial text-xs uppercase tracking-[1.7px] text-[var(--color-ink-dim)]">
              03 / ABOUT ME
            </p>
            <h2 className="mt-2 font-serif-editorial text-4xl sm:text-5xl font-normal tracking-tight text-[var(--color-ink)]">
              a little more{" "}
              <span className="relative inline-block italic text-[var(--color-accent-ink)]">
                about me.
                <svg
                  aria-hidden="true"
                  viewBox="0 0 180 14"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute left-0 -bottom-2 w-full h-3"
                  fill="none"
                >
                  <path
                    d="M2 7 Q20 2 38 7 T74 7 T110 7 T146 7 T178 6"
                    stroke="#e25531"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2 text-[var(--color-accent-ink)] self-start md:self-end md:pr-8">
            <span className="font-handwriting text-2xl -rotate-3">
              yes, I have too many tabs open
            </span>
            <svg
              aria-hidden="true"
              viewBox="0 0 36 36"
              className="w-7 h-7 mt-2"
              fill="none"
            >
              <path
                d="M6 4 C22 6, 28 18, 22 30 M16 25 L22 30 L28 24"
                stroke="#b53c1f"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Scroll-Pinned Multi-Tab Browser Stage matching samaymaurya.com (.browser-stage) */}
        <div
          ref={stageRef}
          className="browser-stage relative md:h-[360vh]"
        >
          <div className="md:sticky md:top-5">
            {/* Authentic Dark Chrome Browser Window (#202124 / #35363a) */}
            <div
              ref={windowCardRef}
              data-testid="about-browser-window"
              style={{
                boxShadow:
                  "0 50px 90px rgba(36,38,32,0.24), 0 12px 30px rgba(36,38,32,0.15), 0 0 0 1px rgba(0,0,0,0.3)",
              }}
              className="rounded-[12px] bg-[#202124] overflow-hidden will-change-transform"
            >
              {/* Single-Row Authentic Chrome Tab Strip */}
              <div className="bg-[#202124] px-3 sm:px-4 pt-2.5 flex items-center gap-2 overflow-x-auto">
                {/* Genuine macOS Traffic Lights */}
                <div className="hidden sm:flex items-center gap-2 mr-1 shrink-0 pb-2">
                  <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                  <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                  <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                </div>

                {/* Orange Group Badge Pill */}
                <span className="shrink-0 mb-2 px-2 py-0.5 rounded-[5px] bg-[#e25531] text-white text-[10px] font-semibold tracking-wide">
                  sumit
                </span>

                {/* Single-Row Core Switchable Tabs */}
                <div
                  role="tablist"
                  aria-label="About browser tabs"
                  className="flex items-end gap-0.5"
                >
                  {CORE_TABS.map((tab, idx) => {
                    const selected = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        id={`browser-tab-${tab.id}`}
                        aria-selected={selected}
                        tabIndex={selected ? 0 : -1}
                        aria-label={tab.id === "new-tab" ? "Open a new tab" : tab.label}
                        data-testid={`browser-tab-${tab.id}`}
                        onClick={() => {
                          soundEngine.play("tab");
                          setActiveTab(tab.id);
                        }}
                        onKeyDown={(e) => handleTabKeyDown(e, idx)}
                        className={`shrink-0 px-3 sm:px-3.5 py-2 rounded-t-[9px] text-[12px] font-medium transition-colors flex items-center gap-1.5 ${selected
                          ? "bg-[#35363a] text-[#e8eaed]"
                          : "bg-transparent text-[#bdc1c6] hover:text-white hover:bg-white/5"
                          }`}
                      >
                        {tab.id !== "new-tab" && (
                          <span
                            aria-hidden="true"
                            className={`w-2 h-2 rounded-full ${selected ? "bg-[#e25531]" : "bg-[#5f6368]"
                              }`}
                          />
                        )}
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="h-4 w-px bg-white/15 mx-1 mb-2 shrink-0" />

                {/* Closable Decorative Background Tabs on same row (compact pills so row fits cleanly) */}
                <div className="flex items-center gap-1.5 pb-2">
                  {DECORATIVE_BROWSER_TABS.filter((t) =>
                    openDecoIds.includes(t.id),
                  ).map((tab) => (
                    <div
                      key={tab.id}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/10 text-[11px] text-[#bdc1c6] shrink-0 max-w-[130px]"
                    >
                      <span
                        aria-hidden="true"
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{
                          backgroundColor: DECO_FAVICON_COLORS[tab.id] ?? "#e25531",
                        }}
                      />
                      <span className="truncate">{tab.label}</span>
                      <button
                        type="button"
                        aria-label={`Close ${tab.label}`}
                        data-testid={`close-deco-${tab.id}`}
                        onClick={() => closeDecoTab(tab.id)}
                        className="hover:text-white ml-0.5 shrink-0"
                      >
                        <CloseIcon className="w-2.5 h-2.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Authentic Chrome #35363a Toolbar */}
              <div className="bg-[#35363a] border-b border-black/25 px-4 py-2 flex items-center justify-between gap-3 text-[#bdc1c6]">
                <div className="hidden sm:flex items-center gap-2.5 text-xs text-[#9aa0a6]">
                  <span>←</span>
                  <span>→</span>
                  <span>↻</span>
                </div>

                <div
                  data-testid="browser-url-bar"
                  className="flex-1 max-w-lg px-3.5 py-1 rounded-full bg-[#202124] border border-white/10 text-[12px] text-[#e8eaed] font-medium flex items-center gap-2"
                >
                  <span aria-hidden="true" className="text-[#28c840] text-[10px]">
                    🔒
                  </span>
                  <span className="truncate">{currentUrl}</span>
                </div>

                <div className="flex items-center gap-2.5">
                  <span className="hidden md:inline text-[11px] text-[#9aa0a6]">
                    Pune · India
                  </span>
                  <div className="w-6 h-6 rounded-full overflow-hidden border border-white/25 shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/images/sumit-portrait.jpg"
                      alt="Sumit Tiwari avatar"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>

                {/* Active Tab Content */}
                <div
                  role="tabpanel"
                  aria-labelledby={`browser-tab-${activeTab}`}
                  className="p-6 sm:p-10 min-h-[380px] bg-[#faf9f4]"
                >
                  {activeTab === "about" && (
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                      <div className="md:col-span-4">
                        <div className="relative rounded-xl overflow-hidden border border-[#d3d3c8] bg-[#f1f0eb] aspect-[4/5] shadow-md">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src="/images/sumit-portrait.jpg"
                            alt="Sumit Tiwari portrait"
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      </div>

                      <div className="md:col-span-8 flex flex-col gap-4">
                        <span className="font-handwriting text-2xl text-[#b53c1f]">
                          hello, i&apos;m ↷
                        </span>
                        <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#242620]">
                          Sumit tiwari.{" "}
                          <span className="font-serif-editorial italic font-normal text-[#6f7168] text-2xl sm:text-3xl">
                            if you want to be formal
                          </span>
                        </h3>
                        <p className="text-base text-[#4c4d45] leading-relaxed">
                          Full-stack &amp; AI Systems engineer based in{" "}
                          <strong className="text-[#242620] font-semibold">
                            Pune, India
                          </strong>{" "}
                          and Vice President of the Tech Club &amp; E-Cell. I
                          design clinical AI pipelines with{" "}
                          <span className="inline-block px-2 py-0.5 rounded bg-[#e7e5dd] text-xs font-mono text-[#242620]">
                            Next.js 16
                          </span>{" "}
                          +{" "}
                          <span className="inline-block px-2 py-0.5 rounded bg-[#e7e5dd] text-xs font-mono text-[#242620]">
                            PostgreSQL
                          </span>{" "}
                          and ship high-throughput{" "}
                          <span className="inline-block px-2 py-0.5 rounded bg-[#e7e5dd] text-xs font-mono text-[#242620]">
                            TypeScript
                          </span>{" "}
                          products that hold up in production.
                        </p>

                        <div className="flex flex-wrap items-center gap-3 pt-1">
                          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1a1918] text-[#f1f0eb] text-xs font-medium">
                            <span className="w-2 h-2 rounded-full bg-[#e25531]" />
                            Shipping Nirogi G-One AI &amp; Swastik Cabs
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-2.5 pt-2">
                          {[
                            { text: "Clinical AI Systems", rot: "-rotate-2" },
                            { text: "Rank 46 · ECSoC'26", rot: "rotate-1" },
                            { text: "98 Merged PRs", rot: "-rotate-1" },
                            { text: "RIFT'26 Hackathon Lead", rot: "rotate-2" },
                          ].map((badge) => (
                            <span
                              key={badge.text}
                              className={`${badge.rot} px-3.5 py-1.5 rounded-full border border-[#d3d3c8] bg-[#f1f0eb] text-xs font-medium text-[#242620] hover:border-[#b53c1f] transition-colors`}
                            >
                              {badge.text}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "work-log" && (
                    <div className="flex flex-col gap-6">
                      <div className="flex flex-wrap items-center justify-between gap-4">
                        <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#242620]">
                          where I&apos;ve been building.
                        </h3>
                        <a
                          href={SOCIAL_LINKS.github}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#b53c1f] hover:underline"
                        >
                          <span>github.com/sumittiwari1302</span>
                          <ArrowUpRightIcon />
                        </a>
                      </div>

                      <ul className="divide-y divide-[#d3d3c8] border-y border-[#d3d3c8]">
                        {WORK_LOG_ENTRIES.map((entry) => (
                          <li
                            key={entry.num}
                            className="py-4 grid grid-cols-1 md:grid-cols-12 gap-3 items-start"
                          >
                            <span className="md:col-span-1 text-xs font-medium text-[#6f7168] tabular-nums">
                              {entry.num}
                            </span>
                            <div className="md:col-span-4">
                              <div className="text-base font-semibold text-[#242620]">
                                {entry.org}
                              </div>
                              <div className="text-xs text-[#6f7168] mt-0.5">
                                {entry.role}
                              </div>
                            </div>
                            <p className="md:col-span-6 text-sm text-[#6f7168] leading-relaxed">
                              {entry.summary}
                            </p>
                            <span className="md:col-span-1 md:text-right text-[11px] font-medium uppercase text-[#b53c1f]">
                              {entry.badge}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activeTab === "journeys" && (
                    <div className="flex flex-col gap-6">
                      <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#242620]">
                        sprints &amp; hills are where I reset.
                      </h3>

                      <div className="flex flex-wrap gap-2">
                        {JOURNEYS_DATA.map((j) => {
                          const active = j.id === activeJourney.id;
                          return (
                            <button
                              key={j.id}
                              type="button"
                              onClick={() => {
                                soundEngine.play("click");
                                setSelectedJourneyId(j.id);
                              }}
                              className={`px-3.5 py-2 rounded-full border text-xs font-medium transition-colors ${active
                                ? "border-[#242620] bg-[#242620] text-[#f1f0eb]"
                                : "border-[#d3d3c8] bg-[#f1f0eb] text-[#242620] hover:border-[#242620]"
                                }`}
                            >
                              {j.year} {j.title}
                            </button>
                          );
                        })}
                      </div>

                      <div className="rounded-xl border border-[#d3d3c8] bg-[#f1f0eb] p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                        <div className="md:col-span-7">
                          <span className="text-xs uppercase tracking-wider text-[#b53c1f] font-medium">
                            {activeJourney.subtitle}
                          </span>
                          <h4 className="text-xl font-semibold text-[#242620] mt-1">
                            {activeJourney.title}
                          </h4>
                          <p className="text-sm text-[#6f7168] mt-2">
                            {activeJourney.caption}
                          </p>
                        </div>
                        <div className="md:col-span-5 grid grid-cols-2 gap-3">
                          <div className="aspect-square rounded-lg overflow-hidden border border-[#d3d3c8] relative">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src="/images/gallery-hackathon.jpg"
                              alt="Pune hackathon stage"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="aspect-square rounded-lg overflow-hidden border border-[#d3d3c8] relative">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src="/images/gallery-desk.jpg"
                              alt="Late night desk build"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {activeTab === "playlist" && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                      <div className="lg:col-span-5 rounded-xl border border-[#d3d3c8] bg-[#141212] text-white p-5 flex flex-col gap-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] uppercase tracking-wider text-[#e25531]">
                            NOW PLAYING
                          </span>
                          <span className="text-xs text-[rgba(255,255,255,0.5)]">
                            {activeTrack.duration}
                          </span>
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold">
                            {activeTrack.title}
                          </h3>
                          <p className="text-xs text-[rgba(255,255,255,0.6)] mt-0.5">
                            {activeTrack.artist}
                          </p>
                        </div>

                        <div className="h-1.5 w-full bg-[#2a2a2a] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#e25531] transition-[width] duration-300"
                            style={{ width: `${trackProgress}%` }}
                          />
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.play("click");
                              setTrackIndex(
                                (i) =>
                                  (i - 1 + PLAYLIST_TRACKS.length) %
                                  PLAYLIST_TRACKS.length,
                              );
                              setTrackProgress(0);
                            }}
                            className="px-3 py-1.5 rounded-full border border-[#2a2a2a] text-xs hover:border-[#e25531]"
                          >
                            <ArrowLeftIcon />
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.play("preview");
                              setIsPlaying((p) => !p);
                            }}
                            className="px-5 py-1.5 rounded-full bg-[#e25531] text-white text-xs font-medium hover:bg-[#b53c1f]"
                          >
                            {isPlaying ? "Pause" : "Play"}
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              soundEngine.play("click");
                              setTrackIndex((i) => (i + 1) % PLAYLIST_TRACKS.length);
                              setTrackProgress(0);
                            }}
                            className="px-3 py-1.5 rounded-full border border-[#2a2a2a] text-xs hover:border-[#e25531]"
                          >
                            <ArrowRightIcon />
                          </button>
                        </div>
                      </div>

                      <div className="lg:col-span-7 flex flex-col gap-3">
                        <h3 className="text-2xl font-semibold text-[#242620]">
                          music is how I get into flow.
                        </h3>
                        <ul className="divide-y divide-[#d3d3c8] border-y border-[#d3d3c8]">
                          {PLAYLIST_TRACKS.map((track, idx) => {
                            const active = idx === trackIndex;
                            return (
                              <li key={track.title}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    soundEngine.play("click");
                                    setTrackIndex(idx);
                                    setTrackProgress(0);
                                    setIsPlaying(true);
                                  }}
                                  className="w-full py-2.5 flex items-center justify-between text-left hover:text-[#b53c1f] hover:pl-2 transition-all duration-150"
                                >
                                  <span
                                    className={`text-sm font-medium ${active ? "text-[#b53c1f]" : "text-[#242620]"
                                      }`}
                                  >
                                    0{idx + 1}. {track.title}
                                  </span>
                                  <span className="text-xs text-[#6f7168]">
                                    {track.artist} · {track.duration}
                                  </span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    </div>
                  )}

                  {activeTab === "gallery" && (
                    <div className="flex flex-col gap-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <h3 className="text-2xl sm:text-3xl font-semibold text-[#242620]">
                          bits of everyday.
                        </h3>
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.play("tab");
                            setActiveTab("about");
                          }}
                          className="text-xs font-medium text-[#b53c1f] hover:underline"
                        >
                          that&apos;s the tour — back to about me ↺
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {GALLERY_MOMENTS.map((item) => (
                          <div
                            key={item.id}
                            className="rounded-xl border border-[#d3d3c8] bg-[#ffffff] p-2.5 flex flex-col gap-2.5 hover:-translate-y-1 hover:border-[#b53c1f] hover:shadow-[var(--shadow-2)] transition-all duration-200"
                          >
                            <div className="w-full aspect-[4/3] rounded-lg overflow-hidden bg-[#e7e5dd]">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={
                                  GALLERY_IMAGE_PATHS[item.id] ??
                                  "/images/gallery-desk.jpg"
                                }
                                alt={item.title}
                                className="w-full h-full object-cover contrast-[1.03] saturate-[0.94]"
                              />
                            </div>
                            <div className="px-1 pb-1">
                              <span className="text-[10px] uppercase tracking-[0.16em] text-[#b53c1f] font-medium">
                                {item.tag}
                              </span>
                              <p className="font-handwriting text-xl text-[#242620] leading-snug mt-0.5">
                                {item.title}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === "new-tab" && (
                    <div className="py-10 flex flex-col items-center text-center gap-5 max-w-lg mx-auto">
                      <h3 className="text-3xl font-semibold tracking-tight text-[#242620]">
                        Search Sumit&apos;s workspace
                      </h3>
                      <div className="w-full flex gap-2">
                        <input
                          id="workspace-search"
                          name="workspaceSearch"
                          type="search"
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          placeholder="Nirogi, Swastik Cabs, ECSoC'26..."
                          aria-label="Search Sumit portfolio sections"
                          className="flex-1 px-4 py-2.5 rounded-full border border-[#d3d3c8] bg-[#f1f0eb] text-sm text-[#242620]"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            soundEngine.play("click");
                            const q = searchQuery.toLowerCase();
                            if (q.includes("work") || q.includes("nirogi"))
                              setActiveTab("work-log");
                            else if (q.includes("music") || q.includes("play"))
                              setActiveTab("playlist");
                            else setActiveTab("about");
                          }}
                          className="px-4 py-2.5 rounded-full bg-[#242620] text-[#f1f0eb] text-xs font-medium"
                        >
                          Go
                        </button>
                      </div>
                      <div className="flex flex-wrap justify-center gap-2 pt-2">
                        {CORE_TABS.slice(0, 5).map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => {
                              soundEngine.play("tab");
                              setActiveTab(t.id);
                            }}
                            className="px-3 py-1.5 rounded-full border border-[#d3d3c8] bg-[#f1f0eb] text-xs text-[#242620] hover:border-[#242620]"
                          >
                            {t.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bottom Tab Cycle Prompt (matching samaymaurya.com) */}
                <div className="bg-[#f1f0eb] border-t border-[#d3d3c8] px-5 py-3 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-1.5">
                    {mainOrder.map((tabId) => {
                      const isCurrent = activeTab === tabId;
                      return (
                        <button
                          key={tabId}
                          type="button"
                          aria-label={`Jump to ${tabId} tab`}
                          onClick={() => {
                            soundEngine.play("tab");
                            setActiveTab(tabId);
                          }}
                          className={`h-1.5 rounded-full transition-all duration-200 ${isCurrent
                            ? "w-8 bg-[#e25531]"
                            : "w-3 bg-[#c7c5b8] hover:bg-[#6f7168]"
                            }`}
                        />
                      );
                    })}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.play("tab");
                      setActiveTab(nextTabId);
                    }}
                    className="text-xs font-medium text-[#b53c1f] hover:underline"
                  >
                    next tab: {nextTabLabel} ↓
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
    </section>
  );
}
