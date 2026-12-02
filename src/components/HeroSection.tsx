"use client";

import React, { useState } from "react";
import {
  HERO_EXPERIENCES,
  HERO_POLAROIDS,
  PolaroidPhoto,
  SOCIAL_LINKS,
} from "@/data/portfolio";
import { soundEngine } from "@/lib/sound";
import { DownloadIcon } from "./GeometricIcons";

function PolaroidVisual({ variant }: { variant: PolaroidPhoto["variant"] }) {
  if (variant === "workspace") {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src="/images/polaroid-desk.jpg"
        alt="Sumit's workspace with laptop and coffee in late-afternoon sunlight"
        className="w-full h-full object-cover contrast-[1.03] saturate-[0.94]"
      />
    );
  }

  if (variant === "portrait") {
    return (
      <div
        className="w-full h-full relative overflow-hidden"
        style={{
          background:
            "radial-gradient(circle at 50% 35%, #eeeae0 0%, #d4cfc2 100%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/sumit-portrait.jpg"
          alt="Sumit Tiwari portrait"
          className="w-full h-full object-cover object-top scale-[1.06] mix-blend-multiply contrast-[1.04] saturate-[0.9]"
        />
      </div>
    );
  }

  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src="/images/polaroid-hills.jpg"
      alt="Misty Sahyadri mountain ridges near Pune at golden hour"
      className="w-full h-full object-cover contrast-[1.03] saturate-[0.92]"
    />
  );
}

function ExperienceEmblem({ index }: { index: number }) {
  if (index === 0) {
    // 1M1B x IBM SkillsBuild x AICTE: AI for Sustainability emblem
    return (
      <span aria-hidden="true" className="hero-org-mark rounded-full bg-[#e25531]/14 border border-[#e25531]/40 text-[#b53c1f]">
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 19c8 0 13-5 14-14-9 1-14 6-14 14Z" />
          <path d="M9 15c2-2 4-4 7-6" />
        </svg>
      </span>
    );
  }
  // PW LeapX: Forward chevrons emblem
  return (
    <span aria-hidden="true" className="hero-org-mark rounded-[8px] bg-[#242620] text-[#e25531]">
      <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 17l5-5-5-5M13 17l5-5-5-5" />
      </svg>
    </span>
  );
}

function HoverWord({
  label,
  cardTitle,
  cardSub,
  tilt,
  onJump,
  target,
}: {
  label: string;
  cardTitle: string;
  cardSub: string;
  tilt: string;
  onJump: (selector: string) => void;
  target: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => {
        setOpen(true);
        soundEngine.play("preview");
      }}
      onMouseLeave={() => setOpen(false)}
    >
      <a
        href={target}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={(e) => {
          e.preventDefault();
          onJump(target);
        }}
        className="text-[#242620] font-medium underline decoration-dotted decoration-[#6f7168] underline-offset-4 hover:text-[#b53c1f] hover:decoration-[#e25531] transition-colors"
      >
        {label}
      </a>
      {open && (
        <span
          aria-hidden="true"
          style={{ "--tilt": tilt } as React.CSSProperties}
          className="hero-hoverword-pop pointer-events-none absolute left-1/2 bottom-full mb-3 w-[164px] rounded-[9px] border border-[#d3d3c8] bg-[#ffffff] p-2.5 shadow-[0_14px_30px_rgba(36,38,32,0.16)] z-30 block text-left"
        >
          <span className="block text-[9px] uppercase tracking-[0.14em] text-[#b53c1f] font-semibold">
            {cardTitle}
          </span>
          <span className="block text-[11px] font-medium text-[#242620] mt-0.5 leading-snug">
            {cardSub}
          </span>
        </span>
      )}
    </span>
  );
}

interface HeroSectionProps {
  onJump: (selector: string) => void;
}

const CAT_SPEECH_LINES = [
  "meow",
  "mrrp?",
  "hey, that tickles",
  "home sweet t",
  "psst. work's down there",
];

export function HeroSection({ onJump }: HeroSectionProps) {
  const [liftedId, setLiftedId] = useState<string | null>(null);
  const [hoveredPolaroidId, setHoveredPolaroidId] = useState<string | null>(null);
  const [catHovered, setCatHovered] = useState(false);
  const [catHiCount, setCatHiCount] = useState(0);
  const [catJumpKey, setCatJumpKey] = useState(0);
  const [catBursting, setCatBursting] = useState(false);

  const togglePolaroid = (id: string) => {
    setLiftedId((prev) => {
      const next = prev === id ? null : id;
      soundEngine.play(next ? "lift" : "drop");
      return next;
    });
  };

  const handleCatHover = () => {
    setCatHovered(true);
    setCatBursting(true);
    setCatJumpKey((k) => k + 1);
    soundEngine.play("meow");
  };

  const handleCatClick = () => {
    soundEngine.play("meow");
    setCatHiCount((c) => c + 1);
    setCatBursting(true);
    setCatJumpKey((k) => k + 1);
  };

  const catLabel = catHovered
    ? "home sweet t"
    : catHiCount > 0
      ? CAT_SPEECH_LINES[(catHiCount - 1) % CAT_SPEECH_LINES.length]
      : "psst. hover me";

  const polaroidPositions = [
    { top: "12%", left: "0%", rot: -7 },
    { top: "0%", left: "31%", rot: 3 },
    { top: "14%", right: "0%", rot: -4.5 },
  ];

  return (
    <header
      id="hero"
      className="hero paper-grain relative overflow-hidden bg-[#f1f0eb] text-[#242620] min-h-[100svh] flex flex-col justify-between px-6 sm:px-[5.5%]"
    >
      {/* Seamless Edge-to-Edge Fine-Art Alpine Panorama Hero Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 select-none overflow-hidden"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-mountains.jpg"
          alt=""
          className="w-full h-full object-cover object-[50%_68%] opacity-75 mix-blend-multiply"
        />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#f1f0eb] via-[#f1f0eb]/70 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#f1f0eb] via-[#f1f0eb]/75 to-transparent" />
      </div>

      {/* Top Navigation matching samaymaurya.com (.hero-nav) */}
      <nav
        aria-label="Primary"
        className="hero-nav relative z-10 border-b border-[#d3d3c8] grid grid-cols-[1fr_auto] md:grid-cols-3 items-center gap-4 py-[22px] text-[15px]"
      >
        <div className="hidden md:block" />

        <ul className="flex items-center justify-center gap-4 sm:gap-8 m-0 p-0 list-none md:col-start-2">
          <li>
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                onJump("#work");
              }}
              className="hero-nav-link min-h-[32px] inline-flex items-center hover:text-[#b53c1f] transition-colors"
            >
              work
            </a>
          </li>
          <li>
            <a
              href="#experience"
              onClick={(e) => {
                e.preventDefault();
                onJump("#experience");
              }}
              className="hero-nav-link min-h-[32px] inline-flex items-center hover:text-[#b53c1f] transition-colors"
            >
              about me
            </a>
          </li>
          <li>
            <a
              href="#experience"
              onClick={(e) => {
                e.preventDefault();
                onJump("#experience");
              }}
              className="hero-nav-link group min-h-[32px] inline-flex items-center gap-1.5 hover:text-[#b53c1f] transition-colors"
            >
              <span>resume</span>
              <DownloadIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
          </li>
        </ul>

        <div className="flex items-center justify-end md:col-start-3">
          <a
            href={SOCIAL_LINKS.email}
            className="group min-h-[32px] inline-flex items-center gap-1 text-[15px] hover:text-[#b53c1f] transition-colors"
          >
            <span>say hey</span>
            <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>
        </div>
      </nav>

      {/* Main Eyebrow + Hero Stage with Absolute Pinboard (.hero-stage + .hero-pinboard) */}
      <div className="relative z-10 flex-1 flex flex-col justify-center">
        <div className="pt-8 sm:pt-12 flex items-baseline justify-between gap-6">
          <p className="text-[11px] uppercase tracking-[0.18em] font-medium text-[#242620]">
            AI Systems &amp; Full-Stack Engineer
          </p>
        </div>

        <div className="hero-stage relative min-h-[340px] lg:min-h-[clamp(380px,30vw,500px)] pt-5 pb-6 flex flex-col lg:block justify-between">
          {/* Left Hero Typography ("hey, I'm" + monumental "sumit.") */}
          <div className="relative z-[3] hero-enter">
            <div
              className="hero-intro-wrap relative inline-block cursor-pointer"
              onMouseEnter={() => soundEngine.play("preview")}
            >
              <p
                className="font-serif-editorial italic text-[#242620] leading-none m-0"
                style={{ fontSize: "clamp(50px, 5.6vw, 96px)" }}
              >
                hey, I&apos;m
              </p>
              <svg
                aria-hidden="true"
                viewBox="0 0 240 16"
                preserveAspectRatio="none"
                className="hero-squiggle pointer-events-none absolute left-[6%] -bottom-[0.26em] w-[78%] h-3.5 text-[#e25531]"
                fill="none"
              >
                <path
                  d="M2 8 Q18 2 34 8 T66 8 T98 8 T130 8 T162 8 T194 8 T226 8"
                  stroke="currentColor"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h1
              className="hero-name relative z-[2] font-semibold text-[#242620] select-none leading-[0.80] flex items-baseline w-max mt-[0.12em] -ml-[0.04em]"
              style={{
                fontSize: "clamp(96px, 16.2vw, 286px)",
                letterSpacing: "-0.035em",
              }}
            >
              <span>sumi</span>
              <span className="relative inline-block">
                <span>t</span>
                {/* Breathing, Blinking, Ear-Twitching, Jumping Calico Cat perched on top of 't' */}
                <button
                  type="button"
                  onClick={handleCatClick}
                  onMouseEnter={handleCatHover}
                  onMouseLeave={() => setCatHovered(false)}
                  data-testid="hero-cat-btn"
                  aria-label="Sumit's little desk cat, sitting on the letter t. Hover or click to make it jump."
                  className="pointer-events-auto absolute -right-[0.06em] -top-[0.34em] w-[0.42em] h-[0.42em] rounded-full flex items-end justify-center cursor-pointer bg-transparent border-0 p-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e25531]"
                >
                  <svg
                    key={catJumpKey}
                    aria-hidden="true"
                    viewBox="0 0 64 64"
                    onAnimationEnd={() => setCatBursting(false)}
                    className={`w-full h-full ${catBursting || catHovered ? "cat-jumping" : "cat-idle-jump"
                      }`}
                    fill="none"
                  >
                    <g className="cat-tail">
                      <path
                        d="M44 50 C54 50, 56 38, 49 33"
                        stroke="#df8f63"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                    </g>
                    <g className="cat-breath">
                      <path
                        d="M18 54 C18 37, 22 30, 31 30 C40 30, 44 37, 44 54 Z"
                        fill="#f5e3cf"
                      />
                      <path
                        d="M32 31 C39 32, 43 38, 43 48 C37 46, 33 40, 32 31 Z"
                        fill="#df8f63"
                      />
                      <ellipse cx="25" cy="53" rx="4" ry="2.6" fill="#fffaf3" />
                      <ellipse cx="37" cy="53" rx="4" ry="2.6" fill="#fffaf3" />
                      <circle cx="31" cy="23" r="10.5" fill="#f5e3cf" />
                      <g className="cat-ear">
                        <polygon points="21,18 22.5,7 28,15" fill="#df8f63" />
                        <polygon points="41,18 39.5,7 34,15" fill="#242620" />
                      </g>
                      <path
                        d="M22 17 C24 14, 28 13, 31 15 C28 19, 25 20, 22 17 Z"
                        fill="#df8f63"
                      />
                      <g className="cat-eyes">
                        <circle cx="27" cy="23" r="1.5" fill="#242620" />
                        <circle cx="35" cy="23" r="1.5" fill="#242620" />
                      </g>
                      <polygon points="29.5,25.5 32.5,25.5 31,27.2" fill="#e25531" />
                      <path
                        d="M17 24 L23 25 M17 27 L23 27 M39 25 L45 24 M39 27 L45 27"
                        stroke="#6f7168"
                        strokeWidth="1"
                        strokeLinecap="round"
                      />
                    </g>
                  </svg>
                </button>
                <span className="pointer-events-none absolute -top-[1.32em] left-[0.06em] -rotate-6 font-handwriting text-base sm:text-xl text-[#b53c1f] whitespace-nowrap font-normal tracking-normal leading-none">
                  {catLabel}
                </span>
              </span>
              <button
                type="button"
                aria-label="Playful smiling period dot"
                onClick={() => {
                  soundEngine.play("preview");
                  onJump("#experience");
                }}
                onMouseEnter={() => soundEngine.play("tab")}
                className="hero-dot relative inline-flex items-center justify-center w-[0.155em] h-[0.155em] rounded-full bg-[#e25531] ml-[0.04em] border-0 p-0 cursor-pointer pointer-events-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#242620]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 40 40"
                  fill="none"
                  stroke="#f1f0eb"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  className="hero-dot-face w-full h-full"
                >
                  <circle cx="14" cy="16" r="1.8" fill="#f1f0eb" stroke="none" />
                  <circle cx="26" cy="16" r="1.8" fill="#f1f0eb" stroke="none" />
                  <path d="M12 24c2.6 4 13.4 4 16 0" />
                </svg>
              </button>
            </h1>
          </div>

          {/* Right Absolute Overlap Pinboard (.hero-pinboard matching samaymaurya.com) */}
          <div className="hero-pinboard z-[4] hero-enter hero-enter-delay-1 relative mt-10 lg:mt-0 lg:absolute lg:top-[8%] lg:right-0 w-full max-w-[460px] lg:max-w-none lg:w-[clamp(400px,33vw,560px)] aspect-[1.68] mx-auto lg:mx-0">
            {HERO_POLAROIDS.map((photo, index) => {
              const isLifted = liftedId === photo.id;
              const isHovered = hoveredPolaroidId === photo.id;
              const pos = polaroidPositions[index] ?? polaroidPositions[0];

              return (
                <figure
                  key={photo.id}
                  onMouseEnter={() => setHoveredPolaroidId(photo.id)}
                  onMouseLeave={() => setHoveredPolaroidId(null)}
                  style={{
                    top: pos.top,
                    left: pos.left,
                    right: pos.right,
                    zIndex: isLifted ? 25 : isHovered ? 15 : index + 1,
                    transform: isLifted
                      ? "translateY(-22px) scale(1.14) rotate(0deg)"
                      : isHovered
                        ? `translateY(-8px) rotate(${pos.rot * 0.35}deg)`
                        : `rotate(${pos.rot}deg)`,
                    boxShadow: isLifted
                      ? "rgba(36, 38, 32, 0.24) 0px 28px 50px, rgba(36, 38, 32, 0.06) 0px 0px 0px 1px"
                      : "rgba(36, 38, 32, 0.12) 0px 12px 30px, rgba(36, 38, 32, 0.04) 0px 0px 0px 1px",
                  }}
                  className="hero-polaroid absolute w-[clamp(140px,13.5vw,232px)] bg-[#ffffff] p-[10px] pb-[14px] rounded-[2px] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
                >
                  <button
                    type="button"
                    data-testid={`polaroid-card-${index + 1}`}
                    aria-pressed={isLifted}
                    onClick={() => togglePolaroid(photo.id)}
                    className="w-full text-left bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#e25531] focus-visible:outline-offset-4"
                  >
                    <div className="w-full aspect-square overflow-hidden border border-[#e7e5dd]">
                      <PolaroidVisual variant={photo.variant} />
                    </div>
                    <figcaption className="pt-2.5 px-0.5">
                      <span className="font-handwriting text-sm sm:text-[15px] leading-tight text-[#242620] block">
                        {isLifted ? "— put the photo back" : photo.caption}
                      </span>
                    </figcaption>
                  </button>
                </figure>
              );
            })}

            {/* Handwritten "that's me" + curved SVG arrow matching .hero-hand */}
            <span
              aria-hidden="true"
              className="pointer-events-none hidden sm:inline-flex items-end gap-1.5 font-handwriting text-[clamp(20px,1.6vw,26px)] text-[#242620] leading-none absolute -bottom-[8%] left-[41%] -rotate-4"
            >
              <svg
                viewBox="0 0 60 90"
                className="w-9 h-auto mb-2 text-[#242620]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M8 86c22-8 34-26 30-46-2-10-8-20-8-32" />
                <path d="M20 18l10-12 10 12" />
              </svg>
              <span>that&apos;s me</span>
            </span>
          </div>
        </div>

        {/* Mid Editorial Statement & Hoverable Keyword Popups (.hero-foot) */}
        <div className="hero-foot mt-8 lg:mt-10 pb-8 border-b border-[#d3d3c8] grid grid-cols-1 md:grid-cols-3 items-end gap-8 hero-enter hero-enter-delay-2">
          <div>
            <p className="font-medium text-[#242620] tracking-[-0.02em] leading-[1.42] text-[clamp(20px,1.75vw,27px)] m-0">
              I build AI products.
              <br />
              I also like making them{" "}
              <span className="relative inline-block px-1">
                <em className="font-serif-editorial italic font-normal text-[1.16em]">
                  work
                </em>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 110 54"
                  className="pointer-events-none absolute -inset-x-3 -inset-y-2 w-[calc(100%+24px)] h-[calc(100%+16px)] text-[#e25531]"
                  fill="none"
                >
                  <path
                    d="M94 14 C74 3, 24 4, 12 24 C2 40, 32 49, 64 46 C96 43, 106 24, 88 12"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    className="anno-circle-path"
                  />
                </svg>
              </span>
              .
            </p>
          </div>

          <div className="text-[15px] text-[#6f7168] leading-[1.5] max-w-[32ch]">
            <HoverWord
              label="Clinical AI"
              cardTitle="NIROGI G-ONE AI"
              cardSub="Next.js, PostgreSQL & Gemini multimodal urgency classification"
              tilt="-3deg"
              onJump={onJump}
              target="#work"
            />
            ,{" "}
            <HoverWord
              label="full-stack web"
              cardTitle="SWASTIK CABS & LEAPX"
              cardSub="Production route billing, cohort interfaces & API pipelines"
              tilt="3deg"
              onJump={onJump}
              target="#summit"
            />{" "}
            &amp;{" "}
            <HoverWord
              label="open source"
              cardTitle="ECSOC'26 · RANK 46"
              cardSub="98 merged pull requests across 14 repos in a 35-day sprint"
              tilt="-2deg"
              onJump={onJump}
              target="#experience"
            />
            .
          </div>

          <div className="hidden md:block" />
        </div>
      </div>

      {/* Bottom Experiences Strip (.hero-context matching samay.css exactly) */}
      <div className="hero-context relative z-10 hero-enter hero-enter-delay-3">
        <span className="text-[11px] uppercase tracking-[0.18em] text-[#6f7168] shrink-0">
          EXPERIENCES
        </span>

        <ul className="hero-orgs pb-10 sm:pb-0">
          {HERO_EXPERIENCES.map((exp, idx) => (
            <li key={exp.name} className="hero-org">
              <ExperienceEmblem index={idx} />
              <div className="flex flex-col leading-tight">
                <span className="hero-org-name">{exp.name}</span>
                <span className="text-[11px] text-[#6f7168] mt-1 tracking-wide">
                  {exp.badge}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
