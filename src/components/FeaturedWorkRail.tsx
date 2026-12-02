"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FEATURED_WORK, FeaturedProject, MORE_WORK } from "@/data/portfolio";
import { ArrowRightIcon, ArrowUpRightIcon } from "./GeometricIcons";

gsap.registerPlugin(ScrollTrigger);

function WorkCardVisual({ item }: { item: FeaturedProject }) {
  if (item.visualKind === "nirogi") {
    return (
      <div className="work-card-media relative w-full aspect-[16/9] md:aspect-[1.82] max-h-[68vh] rounded-[14.4px] overflow-hidden bg-gradient-to-br from-[#1d2022] via-[#17191b] to-[#111214] ring-1 ring-white/10 p-6 sm:p-10 flex items-center justify-between gap-6 transition-transform duration-300 group-hover:scale-[1.01]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#e25531]/15 blur-3xl"
        />

        <div className="w-[48%] h-[88%] rounded-[18px] bg-[#23272a] border border-white/15 p-5 flex flex-col justify-between shadow-2xl -rotate-2 transition-transform duration-300 group-hover:rotate-0">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-[0.16em] px-2.5 py-0.5 rounded-full bg-[#e25531] text-white font-semibold">
              PRIORITY TRIAGE
            </span>
            <span className="text-[10px] font-mono text-white/50">
              GEMINI URGENCY
            </span>
          </div>
          <div>
            <div className="text-xl sm:text-2xl font-semibold tracking-tight text-white">
              Multimodal Clinical Intake
            </div>
            <p className="text-xs text-white/60 mt-1.5 leading-relaxed">
              Deterministic vitals extraction mapped into structured emergency tiers.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-[10px] font-mono text-white/75">
            <div className="rounded bg-white/5 px-2 py-1.5">SpO2 91%</div>
            <div className="rounded bg-white/5 px-2 py-1.5">HR 118</div>
            <div className="rounded bg-[#e25531]/20 text-[#e25531] px-2 py-1.5">
              TIER-1
            </div>
          </div>
        </div>

        <div className="w-[46%] h-[92%] rounded-[16px] bg-[#f4f3ee] text-[#242620] p-5 flex flex-col justify-between shadow-2xl rotate-2 transition-transform duration-300 group-hover:rotate-0">
          <div>
            <div className="flex items-center justify-between border-b border-[#d3d3c8] pb-2">
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#6f7168] font-semibold">
                HANDOVER SHEET
              </span>
              <span className="text-[10px] font-mono text-[#b53c1f]">
                #VISIT-409
              </span>
            </div>
            <h4 className="font-serif-editorial italic text-2xl sm:text-3xl mt-3 leading-none">
              Doctor Summary
            </h4>
            <div className="mt-4 space-y-2">
              <div className="h-2.5 w-full rounded bg-[#242620]/15" />
              <div className="h-2.5 w-5/6 rounded bg-[#242620]/12" />
              <div className="h-2.5 w-4/6 rounded bg-[#242620]/10" />
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-[#d3d3c8]">
            <span className="text-[10px] text-[#6f7168] font-mono">
              PostgreSQL · Drizzle ORM
            </span>
            <span className="px-3 py-1 rounded-full bg-[#242620] text-[#f1f0eb] text-[10px] font-medium">
              Print Card ↗
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (item.visualKind === "swastik") {
    return (
      <div className="work-card-media relative w-full aspect-[16/9] md:aspect-[1.82] max-h-[68vh] rounded-[14.4px] overflow-hidden bg-gradient-to-br from-[#f6f4ec] via-[#efeadd] to-[#e4decb] text-[#242620] ring-1 ring-white/10 p-6 sm:p-10 flex items-center justify-center gap-6 transition-transform duration-300 group-hover:scale-[1.01]">
        <div className="w-[54%] h-[88%] rounded-[14px] bg-[#ffffff] border border-[#d3d3c8] shadow-xl p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-[#e7e5dd] pb-2.5">
            <span className="text-xs font-semibold">Swastik Cabs Dispatch</span>
            <span className="text-[10px] font-medium text-[#b53c1f]">
              swastik-cab.vercel.app
            </span>
          </div>
          <div className="space-y-2">
            <div className="rounded-lg bg-[#f4f3ee] border border-[#e7e5dd] px-3 py-2 text-xs flex justify-between">
              <span className="text-[#6f7168]">Pickup</span>
              <span className="font-medium">Pune Junction</span>
            </div>
            <div className="rounded-lg bg-[#f4f3ee] border border-[#e7e5dd] px-3 py-2 text-xs flex justify-between">
              <span className="text-[#6f7168]">Destination</span>
              <span className="font-medium">Mumbai Airport</span>
            </div>
          </div>
          <div className="flex items-end justify-between pt-2">
            <div>
              <span className="text-[9.5px] uppercase tracking-wider text-[#6f7168] block">
                LIVE PLACES QUOTE
              </span>
              <span className="text-2xl font-bold tracking-tight">INR 2,480</span>
            </div>
            <span className="px-3.5 py-1.5 rounded-full bg-[#242620] text-[#f1f0eb] text-[10px] font-medium">
              Instant Dispatch
            </span>
          </div>
        </div>

        <div className="w-[34%] h-[94%] rounded-[24px] border-[4px] border-[#242620] bg-[#1a1918] text-white p-4 flex flex-col justify-between shadow-2xl">
          <div>
            <div className="mx-auto w-12 h-2.5 rounded-full bg-black mb-3" />
            <div className="text-[9px] uppercase tracking-wider text-[#e25531]">
              TAX INVOICE
            </div>
            <div className="text-base font-semibold mt-1">#SW-2041</div>
            <div className="mt-3 space-y-1.5 text-[10px] text-white/75 font-mono">
              <div className="flex justify-between">
                <span>Base Tariff</span>
                <span>₹2,360</span>
              </div>
              <div className="flex justify-between">
                <span>GST (5%)</span>
                <span>₹120</span>
              </div>
            </div>
          </div>
          <div className="rounded-lg bg-white text-[#141212] text-center py-1.5 text-[10px] font-semibold">
            Export GST PDF ↓
          </div>
        </div>
      </div>
    );
  }

  if (item.visualKind === "ecsoc") {
    return (
      <div className="work-card-media relative w-full aspect-[16/9] md:aspect-[1.82] max-h-[68vh] rounded-[14.4px] overflow-hidden bg-gradient-to-br from-[#231f1d] via-[#1a1816] to-[#121110] text-white ring-1 ring-white/10 p-6 sm:p-10 flex flex-col justify-between transition-transform duration-300 group-hover:scale-[1.01]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#e25531] font-semibold">
              ECSOC&apos;26 NATIONAL LEADERBOARD
            </span>
            <h4 className="text-3xl sm:text-5xl font-semibold tracking-tight mt-1">
              98 Merged PRs{" "}
              <span className="font-serif-editorial italic font-normal text-white/75">
                across 14 repos
              </span>
            </h4>
          </div>
          <span className="px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-medium text-white">
            Rank 46 / ~13,000
          </span>
        </div>

        <div className="grid grid-cols-14 gap-2 py-2">
          {Array.from({ length: 42 }, (_, i) => (
            <span
              key={i}
              className={`h-5 sm:h-6 rounded-[4px] ${
                i % 4 === 0
                  ? "bg-[#e25531]"
                  : i % 3 === 0
                    ? "bg-[#e25531]/70"
                    : i % 2 === 0
                      ? "bg-[#e25531]/40"
                      : "bg-white/10"
              }`}
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between text-xs text-white/60 border-t border-white/10 pt-3 font-mono">
          <span>35-DAY UNBROKEN CONTRIBUTION STREAK</span>
          <span>TYPESCRIPT · NEXT.JS · TESTING</span>
        </div>
      </div>
    );
  }

  return (
    <div className="work-card-media relative w-full aspect-[16/9] md:aspect-[1.82] max-h-[68vh] rounded-[14.4px] overflow-hidden bg-gradient-to-br from-[#f2f1eb] via-[#eae7dc] to-[#dfdace] text-[#242620] ring-1 ring-white/10 p-6 sm:p-10 flex items-center justify-between gap-6 transition-transform duration-300 group-hover:scale-[1.01]">
      <div className="w-[54%] h-[88%] rounded-[14px] bg-[#ffffff] border border-[#d3d3c8] shadow-xl p-5 flex flex-col justify-between">
        <div className="flex items-center justify-between border-b border-[#e7e5dd] pb-2">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="text-[10px] font-mono text-[#6f7168]">
            COHORT SHELL · V2
          </span>
        </div>
        <div>
          <span className="text-[10px] uppercase tracking-[0.16em] text-[#b53c1f] font-semibold">
            PRODUCTION FRONTEND
          </span>
          <div className="text-xl sm:text-2xl font-semibold tracking-tight mt-1">
            Modular State &amp; API Sync
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2">
          {["INP < 40ms", "Typed REST", "Zero CLS"].map((tag) => (
            <div
              key={tag}
              className="rounded-lg bg-[#f4f3ee] border border-[#e7e5dd] px-2.5 py-2 text-[10px] font-mono text-center"
            >
              {tag}
            </div>
          ))}
        </div>
      </div>

      <div className="w-[40%] h-[88%] rounded-[14px] bg-[#1a1918] text-white p-5 flex flex-col justify-between shadow-2xl">
        <div className="text-[10px] uppercase tracking-[0.16em] text-[#e25531]">
          INTERNSHIP IMPACT
        </div>
        <div className="font-serif-editorial italic text-2xl sm:text-3xl leading-tight">
          Built reusable UI systems at scale.
        </div>
        <div className="text-[11px] text-white/60 font-mono border-t border-white/10 pt-2.5">
          REACT · TYPESCRIPT · NEXT.JS
        </div>
      </div>
    </div>
  );
}

export function FeaturedWorkRail({
  onSkipAhead,
}: {
  onSkipAhead: () => void;
}) {
  const pinRef = useRef<HTMLDivElement>(null);
  const trackWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [hoveredMoreIdx, setHoveredMoreIdx] = useState<number | null>(null);

  useEffect(() => {
    const pinEl = pinRef.current;
    const trackWrapEl = trackWrapRef.current;
    const trackEl = trackRef.current;
    if (!pinEl || !trackWrapEl || !trackEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      () => {
        const getDistance = () =>
          Math.max(0, trackEl.scrollWidth - trackWrapEl.clientWidth + 40);

        const cards = Array.from(
          trackEl.querySelectorAll<HTMLElement>(".work-card--rail"),
        );

        const applyConcaveWarp = () => {
          const vw = window.innerWidth || 1440;
          const centerX = vw * 0.5;
          cards.forEach((card) => {
            const rect = card.getBoundingClientRect();
            const cardCenter = rect.left + rect.width * 0.5;
            const norm = Math.max(
              -1.1,
              Math.min(1.1, (cardCenter - centerX) / (vw * 0.55)),
            );
            const rotateY = (-norm * 10).toFixed(2);
            const scale = (1 - Math.abs(norm) * 0.035).toFixed(4);
            card.style.transform = `perspective(1350px) rotateY(${rotateY}deg) scale(${scale})`;
          });
        };

        applyConcaveWarp();

        const tween = gsap.to(trackEl, {
          x: () => -getDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: pinEl,
            pin: true,
            anticipatePin: 1,
            refreshPriority: 2,
            scrub: true,
            start: "top top",
            end: () => `+=${Math.max(1100, getDistance() * 1.15)}`,
            invalidateOnRefresh: true,
            onUpdate: applyConcaveWarp,
            onRefresh: applyConcaveWarp,
          },
        });

        return () => {
          cards.forEach((c) => {
            c.style.transform = "";
          });
          tween.scrollTrigger?.kill();
          tween.kill();
        };
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      id="work"
      aria-label="Featured work"
      className="dark-register work-stage bg-[#141212] text-[#ffffff]"
    >
      <div
        ref={pinRef}
        className="w-full md:h-screen flex flex-col justify-between py-6 md:py-7 overflow-hidden"
      >
        <div className="mx-auto max-w-[1440px] w-full px-6 sm:px-16 lg:px-20 flex items-center justify-between gap-4">
          <h2 className="font-serif-editorial text-xs uppercase tracking-[1.7px] text-[rgba(255,255,255,0.45)]">
            01 / FEATURED WORK
          </h2>
        </div>

        <div
          ref={trackWrapRef}
          className="w-full px-6 sm:px-16 lg:px-20 py-2 flex-1 flex items-center min-h-0"
        >
          <div
            ref={trackRef}
            data-testid="work-rail-track"
            className="flex flex-col md:flex-row gap-8 md:gap-12 w-full md:w-max will-change-transform pr-0 md:pr-20 items-center"
          >
            {FEATURED_WORK.map((item) => (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                data-testid={`work-card-${item.id}`}
                aria-label={`${item.title} — open repository or live deployment`}
                className="group work-card work-card--rail w-full md:w-[clamp(760px,71vw,1240px)] shrink-0 flex flex-col text-inherit no-underline"
              >
                <div className="work-card-header rounded-[14.4px] grid grid-cols-[minmax(0,1fr)_auto] justify-between items-start gap-4 px-4 py-3.5 mb-3 transition-colors duration-200 group-hover:bg-[#222]">
                  <div className="flex flex-col gap-2 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-white truncate">
                        {item.title}
                      </h3>
                      <ArrowUpRightIcon className="w-4 h-4 text-white/50 group-hover:text-[#e25531] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </div>
                    <ul
                      className="flex flex-wrap gap-2 m-0 p-0 list-none"
                      aria-label="Project disciplines"
                    >
                      <li className="border border-[#3a3a38] rounded-[6px] px-[11px] py-[4px] text-[12px] text-[#bebebb] leading-snug">
                        {item.meta}
                      </li>
                    </ul>
                  </div>

                  <div className="flex flex-col items-end gap-1.5 shrink-0 pt-0.5">
                    <span className="text-sm font-medium text-[#dededb] whitespace-nowrap">
                      {item.org}
                    </span>
                    <span className="text-xs text-[#b9b9b5]">
                      {item.hrefLabel}
                    </span>
                  </div>
                </div>

                <WorkCardVisual item={item} />
              </a>
            ))}

            <div
              data-testid="work-card-more"
              className="work-card--rail w-full md:w-[clamp(760px,69vw,1040px)] shrink-0 rounded-[7.2px] bg-[#1b1a18] border border-[#2a2a2a] px-6 sm:px-8 py-5 sm:py-6 flex flex-col justify-between text-white"
            >
              <div className="flex items-center justify-between border-b border-[#2a2a2a] pb-3.5 mb-1">
                <h3 className="font-serif-editorial italic text-2xl sm:text-3xl text-white">
                  More work
                </h3>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[rgba(255,255,255,0.5)]">
                  Engineering &amp; Tooling
                </span>
              </div>

              <ul
                className="divide-y divide-[#2a2a2a]"
                onPointerLeave={() => setHoveredMoreIdx(null)}
              >
                {MORE_WORK.map((row, rIdx) => {
                  const isRowHovered = hoveredMoreIdx === rIdx;
                  return (
                    <li key={row.title}>
                      <a
                        href={row.href}
                        target="_blank"
                        rel="noreferrer"
                        onMouseEnter={() => setHoveredMoreIdx(rIdx)}
                        className="py-3.5 px-2.5 -mx-2.5 rounded-[7.2px] flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors hover:bg-white/[0.04]"
                      >
                        <span className="inline-flex items-center gap-3.5 min-w-0">
                          <span
                            aria-hidden="true"
                            className={`w-11 h-8 rounded-[5px] border shrink-0 flex items-center justify-center font-mono text-[9.5px] transition-colors ${
                              isRowHovered
                                ? "border-[#e25531]/60 bg-[#e25531]/15 text-[#e25531]"
                                : "border-[#34342f] bg-[#242320] text-white/60"
                            }`}
                          >
                            0{rIdx + 1}
                          </span>
                          <span
                            className={`text-base sm:text-[17px] font-medium text-white truncate transition-transform duration-300 ${
                              isRowHovered ? "translate-x-2 text-[#e25531]" : ""
                            }`}
                          >
                            {row.title}
                          </span>
                        </span>
                        <span className="inline-flex items-center gap-2 text-xs text-[rgba(255,255,255,0.55)] shrink-0">
                          <span>{row.meta}</span>
                          <ArrowUpRightIcon />
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="pt-4 mt-2 border-t border-[#2a2a2a] flex items-center justify-between text-xs text-[rgba(255,255,255,0.5)]">
                <span>Hover rows to inspect · Click to open repo</span>
                <button
                  type="button"
                  onClick={onSkipAhead}
                  className="inline-flex items-center gap-1.5 text-[#e25531] font-medium hover:underline cursor-pointer bg-transparent border-0 p-0"
                >
                  <span>Continue to Summit</span>
                  <ArrowRightIcon className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-[1440px] w-full px-6 sm:px-16 lg:px-20 flex items-center justify-end">
          <a
            href="#summit"
            onClick={(e) => {
              e.preventDefault();
              onSkipAhead();
            }}
            data-testid="skip-ahead-work"
            className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] text-[rgba(255,255,255,0.52)] underline decoration-[#2a2a2a] underline-offset-4 hover:text-white transition-colors"
          >
            <span>SKIP AHEAD</span>
            <ArrowRightIcon className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
