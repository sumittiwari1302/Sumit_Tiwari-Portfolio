"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type FeaturedProject } from "@/data/portfolio";
import { useAdminData } from "@/context/AdminContext";
import { ArrowRightIcon, ArrowUpRightIcon } from "./GeometricIcons";

gsap.registerPlugin(ScrollTrigger);

function WorkCardVisual({ item }: { item: FeaturedProject }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${item.title} — open ${item.liveUrl ? "live deployment" : "GitHub repository"}`}
      className="work-card-media relative block w-full aspect-[16/9] md:aspect-[1.82] max-h-[40vh] sm:max-h-[60vh] rounded-[14.4px] overflow-hidden bg-[#1a1918] ring-1 ring-white/10"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={item.coverImage}
        alt={`${item.title} live UI preview`}
        loading="lazy"
        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        onError={(e) => {
          const target = e.target as HTMLImageElement;
          target.src = "/images/work-nirogi.png";
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/65 via-black/20 to-transparent"
      />
      <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {item.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-0.5 rounded-full bg-black/55 backdrop-blur-md border border-white/15 text-[10.5px] font-medium text-white/90"
            >
              {tech}
            </span>
          ))}
        </div>
        <span className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#e25531] text-white text-[10.5px] font-semibold shadow-sm">
          <span>{item.liveUrl ? "Live Demo" : "Source"}</span>
          <ArrowUpRightIcon className="w-3 h-3" />
        </span>
      </div>
    </a>
  );
}

export function FeaturedWorkRail({
  onSkipAhead,
}: {
  onSkipAhead: () => void;
}) {
  const { data } = useAdminData();
  const pinRef = useRef<HTMLDivElement>(null);
  const trackWrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [hoveredMoreIdx, setHoveredMoreIdx] = useState<number | null>(null);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const update = () => setIsDesktop(window.innerWidth >= 768);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (!isDesktop) return;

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
  }, [isDesktop]);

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
        <div className="mx-auto max-w-[1440px] w-full px-6 sm:px-16 lg:px-20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 lg:gap-8 mb-2 lg:mb-0 border-b border-[#2a2a2a] pb-6 lg:pb-0">
          <div className="flex items-center gap-3">
            <span className="font-serif-editorial text-xs uppercase tracking-[1.7px] text-[#e25531]">
              01
            </span>
            <h2 className="font-serif-editorial text-xs sm:text-sm uppercase tracking-[1.7px] text-[rgba(255,255,255,0.7)] font-medium">
              FEATURED WORK
            </h2>
          </div>
          <div className="hidden lg:flex items-center gap-3 text-[rgba(255,255,255,0.35)]">
            <span className="text-[10px] uppercase tracking-[0.16em] font-medium">
              SELECTED PROJECTS
            </span>
            <span className="w-px h-4 bg-[#3a3a38]" />
              <span className="text-[11px] font-medium text-white">
                {data.featuredWork.length} works
            </span>
          </div>
        </div>

        <div
          ref={trackWrapRef}
          className="w-full px-6 sm:px-16 lg:px-20 py-2 flex-1 min-h-0"
        >
          <div
            ref={trackRef}
            data-testid="work-rail-track"
            className={`flex ${isDesktop ? "flex-nowrap md:flex-row md:gap-12 w-full md:w-max will-change-transform pr-0 md:pr-20 items-center overflow-x-hidden scrollbar-hide" : "flex-col gap-6 w-full items-stretch"} will-change-transform`}
          >
            {data.featuredWork.map((item) => (
              <article
                key={item.id}
                data-testid={`work-card-${item.id}`}
                className={`group work-card work-card--rail shrink-0 flex flex-col text-inherit ${isDesktop ? "md:w-[clamp(720px,68vw,1180px)]" : "w-full"}`}
              >
                <div className="work-card-header rounded-[14.4px] grid grid-cols-[minmax(0,1fr)_auto] justify-between items-start gap-4 px-4 py-3.5 mb-3 transition-colors duration-200 group-hover:bg-[#222]">
                  <div className="flex flex-col gap-2 min-w-0">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-inherit no-underline"
                    >
                      <h3 className="text-lg sm:text-xl font-semibold text-white truncate">
                        {item.title}
                      </h3>
                      <ArrowUpRightIcon className="w-4 h-4 text-white/50 group-hover:text-[#e25531] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                    </a>
                    <ul
                      className="flex flex-wrap gap-2 m-0 p-0 list-none"
                      aria-label="Project disciplines"
                    >
                      <li className="border border-[#3a3a38] rounded-[6px] px-[11px] py-[4px] text-[12px] text-[#bebebb] leading-snug">
                        {item.meta}
                      </li>
                    </ul>
                  </div>

                  <div className="flex flex-col items-end gap-2 shrink-0 pt-0.5">
                    <span className="text-sm font-medium text-[#dededb] whitespace-nowrap">
                      {item.org}
                    </span>
                    <div className="flex items-center gap-2">
                      {item.liveUrl && (
                        <a
                          href={item.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#e25531]/15 border border-[#e25531]/40 text-[11px] font-medium text-[#e25531] hover:bg-[#e25531] hover:text-white transition-colors no-underline"
                        >
                          <span>Live</span>
                          <ArrowUpRightIcon className="w-2.5 h-2.5" />
                        </a>
                      )}
                      <a
                        href={item.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/15 text-[11px] font-medium text-[#d4d4d0] hover:border-white/40 hover:text-white transition-colors no-underline"
                      >
                        <span>GitHub</span>
                        <ArrowUpRightIcon className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  </div>
                </div>

                <WorkCardVisual item={item} />
              </article>
            ))}

            <div
              data-testid="work-card-more"
              className={`work-card--rail shrink-0 rounded-[7.2px] bg-[#1b1a18] border border-[#2a2a2a] px-6 sm:px-8 py-5 sm:py-6 flex flex-col justify-between text-white ${isDesktop ? "md:w-[clamp(760px,69vw,1040px)]" : "w-full"}`}
            >
              <div className="flex items-center justify-between border-b border-[#2a2a2a] pb-3.5 mb-1">
                <h3 className="font-serif-editorial italic text-2xl sm:text-3xl text-white">
                  More work
                </h3>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[rgba(255,255,255,0.5)]">
                  GitHub &amp; Live Deployments
                </span>
              </div>

              <ul
                className="divide-y divide-[#2a2a2a]"
                onPointerLeave={() => setHoveredMoreIdx(null)}
              >
                {data.moreWork.map((row, rIdx) => {
                  const isRowHovered = hoveredMoreIdx === rIdx;
                  return (
                    <li
                      key={row.title}
                      onMouseEnter={() => setHoveredMoreIdx(rIdx)}
                      className="py-3 px-2.5 -mx-2.5 rounded-[7.2px] flex flex-col sm:flex-row sm:items-center justify-between gap-2 transition-colors hover:bg-white/[0.04]"
                    >
                      <a
                        href={row.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-3.5 min-w-0 text-inherit no-underline"
                      >
                        <span
                          aria-hidden="true"
                          className={`w-10 h-7 rounded-[5px] border shrink-0 flex items-center justify-center font-mono text-[9.5px] transition-colors ${
                            isRowHovered
                              ? "border-[#e25531]/60 bg-[#e25531]/15 text-[#e25531]"
                              : "border-[#34342f] bg-[#242320] text-white/60"
                          }`}
                        >
                          0{rIdx + 1}
                        </span>
                        <span
                          className={`text-sm sm:text-[16px] font-medium text-white truncate transition-transform duration-300 ${
                            isRowHovered ? "translate-x-1.5 text-[#e25531]" : ""
                          }`}
                        >
                          {row.title}
                        </span>
                      </a>

                      <div className="inline-flex items-center gap-2 text-xs text-[rgba(255,255,255,0.55)] shrink-0">
                        <span className="hidden lg:inline mr-1">{row.meta}</span>
                        {row.liveUrl && (
                          <a
                            href={row.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#e25531]/15 border border-[#e25531]/40 text-[11px] font-medium text-[#e25531] hover:bg-[#e25531] hover:text-white transition-colors no-underline"
                          >
                            <span>Live</span>
                            <ArrowUpRightIcon className="w-2.5 h-2.5" />
                          </a>
                        )}
                        <a
                          href={row.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/15 text-[11px] font-medium text-[#d4d4d0] hover:border-white/40 hover:text-white transition-colors no-underline"
                        >
                          <span>Repo</span>
                          <ArrowUpRightIcon className="w-2.5 h-2.5" />
                        </a>
                      </div>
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
