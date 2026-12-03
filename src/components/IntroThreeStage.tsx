"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRightIcon } from "./GeometricIcons";
import { VrHeadsetCanvas } from "./VrHeadsetCanvas";

gsap.registerPlugin(ScrollTrigger);

interface IntroThreeStageProps {
  onSkipToWork: () => void;
  theme?: "light" | "dark";
}

const BEAT1_WORDS = [
  { text: "welcome", italic: false },
  { text: "to", italic: false },
  { text: "my", italic: false },
  { text: "work", italic: true, breakBefore: true },
  { text: "section.", italic: true },
];

const BEAT2_WORDS = [
  { text: "but", dim: false },
  { text: "first", dim: false },
  { text: "—", dim: false },
  { text: "put", dim: true, breakBefore: true },
  { text: "these", dim: true },
  { text: "on.", dim: true },
];

export function IntroThreeStage({
  onSkipToWork,
  theme = "light",
}: IntroThreeStageProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const beat1WrapRef = useRef<HTMLDivElement>(null);
  const beat1WordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const beat2WrapRef = useRef<HTMLDivElement>(null);
  const beat2WordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const beat3WrapRef = useRef<HTMLDivElement>(null);
  const lookInsideRef = useRef<HTMLParagraphElement>(null);
  const irisRef = useRef<HTMLDivElement>(null);
  const skipRef = useRef<HTMLAnchorElement>(null);

  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const themeRef = useRef<"light" | "dark">(theme);

  useEffect(() => {
    themeRef.current = theme;
    const bg = bgRef.current;
    if (!bg) return;
    if (theme === "dark") {
      bg.style.backgroundColor = "#141212";
    } else if (scrollProgressRef.current < 0.8) {
      bg.style.backgroundColor = "#f1f0eb";
    }
  }, [theme]);

  useEffect(() => {
    const section = sectionRef.current;
    const bg = bgRef.current;
    const beat1Wrap = beat1WrapRef.current;
    const beat2Wrap = beat2WrapRef.current;
    const beat3Wrap = beat3WrapRef.current;
    const lookInside = lookInsideRef.current;
    const iris = irisRef.current;
    const skipLink = skipRef.current;
    if (
      !section ||
      !bg ||
      !beat1Wrap ||
      !beat2Wrap ||
      !beat3Wrap ||
      !lookInside
    ) {
      return;
    }

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      bg.style.backgroundColor = "#141212";
      beat1Wrap.style.opacity = "0";
      beat2Wrap.style.opacity = "0";
      beat3Wrap.style.opacity = "1";
      lookInside.style.opacity = "1";
      scrollProgressRef.current = 0.72;
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom bottom",
      refreshPriority: 3,
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress;
        scrollProgressRef.current = p;

        // Beat 1: word-by-word sharpen "welcome to my work section." (0.00 -> 0.24)
        const b1Out = Math.max(0, Math.min(1, 1 - (p - 0.17) / 0.07));
        beat1Wrap.style.opacity = b1Out.toFixed(3);
        const b1T = Math.max(0, Math.min(1, p / 0.14));
        beat1WordRefs.current.forEach((span, idx) => {
          if (!span) return;
          const start = (idx / BEAT1_WORDS.length) * 0.65;
          const local = Math.max(0, Math.min(1, (b1T - start) / 0.35));
          const op = 0.24 + local * 0.76;
          const blur = (1 - local) * 6;
          span.style.opacity = op.toFixed(3);
          span.style.filter = blur > 0.1 ? `blur(${blur.toFixed(1)}px)` : "none";
        });

        // Beat 2: word-by-word sharpen "but first — put these on." (0.22 -> 0.45)
        const b2In = Math.max(0, Math.min(1, (p - 0.21) / 0.05));
        const b2Out = Math.max(0, Math.min(1, 1 - (p - 0.38) / 0.07));
        beat2Wrap.style.opacity = Math.min(b2In, b2Out).toFixed(3);
        const b2T = Math.max(0, Math.min(1, (p - 0.22) / 0.16));
        beat2WordRefs.current.forEach((span, idx) => {
          if (!span) return;
          const start = (idx / BEAT2_WORDS.length) * 0.65;
          const local = Math.max(0, Math.min(1, (b2T - start) / 0.35));
          const op = 0.2 + local * 0.8;
          const blur = (1 - local) * 6;
          span.style.opacity = op.toFixed(3);
          span.style.filter = blur > 0.1 ? `blur(${blur.toFixed(1)}px)` : "none";
        });

        // Beat 3 & 4: 360-degree rotating VR headset + zoom into #141212
        const b3In = Math.max(0, Math.min(1, (p - 0.43) / 0.08));
        const zoomT = Math.max(0, Math.min(1, (p - 0.78) / 0.18));
        const wrapOpacity = b3In * Math.max(0, 1 - (zoomT - 0.5) / 0.4);
        beat3Wrap.style.opacity = wrapOpacity.toFixed(3);

        const lookOp = Math.min(
          Math.max(0, (p - 0.54) / 0.1),
          Math.max(0, 1 - zoomT * 2.5),
        );
        lookInside.style.opacity = lookOp.toFixed(3);

        // Expanding dark iris portal zooming out from lenses at 0.78 -> 0.94
        if (iris) {
          const irisScale = Math.max(0, Math.min(1, (p - 0.78) / 0.14)) * 3.4;
          iris.style.transform = `translate(-50%, -50%) scale(${irisScale.toFixed(3)})`;
        }

        // Background transitions cleanly from active theme paper to #141212 at the zoom climax
        const mix = Math.max(0, Math.min(1, (p - 0.8) / 0.14));
        const isDarkTheme = themeRef.current === "dark";
        const r = isDarkTheme ? 20 : Math.round(241 + (20 - 241) * mix);
        const g = isDarkTheme ? 18 : Math.round(240 + (18 - 240) * mix);
        const b = isDarkTheme ? 18 : Math.round(235 + (18 - 235) * mix);
        bg.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;

        // Show SKIP TO WORK only during Beat 3 & hide cleanly before #work enters
        if (skipLink) {
          const skipIn = Math.max(0, Math.min(1, (p - 0.44) / 0.06));
          const skipOut = Math.max(0, Math.min(1, 1 - (p - 0.74) / 0.06));
          const skipOp = Math.min(skipIn, skipOut);
          skipLink.style.opacity = skipOp.toFixed(3);
          skipLink.style.pointerEvents = skipOp > 0.1 ? "auto" : "none";
          skipLink.style.color = isDarkTheme || mix > 0.5 ? "#ffffff" : "#242620";
        }
      },
    });

    const handlePointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      pointerRef.current = {
        x: ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1,
        y: ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1,
      };
    };

    section.addEventListener("pointermove", handlePointerMove);

    return () => {
      trigger.kill();
      section.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Intro to featured work"
      className="intro relative h-[120svh] lg:h-[268svh]"
    >
      <div
        ref={bgRef}
        style={{ backgroundColor: theme === "dark" ? "#141212" : "#f1f0eb" }}
        className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center px-6 sm:px-14"
      >
        {/* Beat 1: welcome to my work section. (word-by-word sharpen) */}
        <div
          ref={beat1WrapRef}
          style={{ opacity: 1 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none text-center px-6"
        >
          <p className="text-[clamp(52px,8vw,132px)] font-semibold tracking-[-0.035em] text-[var(--color-ink)] leading-[1.06]">
            {BEAT1_WORDS.map((w, idx) => (
              <React.Fragment key={w.text}>
                {w.breakBefore && <br />}
                <span
                  ref={(node) => {
                    beat1WordRefs.current[idx] = node;
                  }}
                  style={{ opacity: idx === 0 ? 1 : 0.28 }}
                  className={`inline-block ${
                    w.italic ? "font-serif-editorial italic font-normal" : ""
                  }`}
                >
                  {w.text}
                </span>
                {idx < BEAT1_WORDS.length - 1 ? " " : ""}
              </React.Fragment>
            ))}
          </p>
        </div>

        {/* Beat 2: but first — put these on. (word-by-word sharpen) */}
        <div
          ref={beat2WrapRef}
          style={{ opacity: 0 }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none text-center px-6"
        >
          <p className="text-[clamp(52px,8vw,132px)] font-semibold tracking-[-0.035em] text-[var(--color-ink)] leading-[1.06]">
            {BEAT2_WORDS.map((w, idx) => (
              <React.Fragment key={w.text}>
                {w.breakBefore && <br />}
                <span
                  ref={(node) => {
                    beat2WordRefs.current[idx] = node;
                  }}
                  style={{ opacity: 0.25 }}
                  className={`inline-block ${
                    w.dim ? "text-[var(--color-ink-dim)]" : "text-[var(--color-ink)]"
                  }`}
                >
                  {w.text}
                </span>
                {idx < BEAT2_WORDS.length - 1 ? " " : ""}
              </React.Fragment>
            ))}
          </p>
        </div>

        {/* Beat 3 & 4: 360-Degree Rotating VR Headset + "let's go look inside." */}
        <div
          ref={beat3WrapRef}
          data-testid="vr-intro-stage"
          style={{ opacity: 0 }}
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
        >
          <div className="w-full h-[68vh] max-h-[580px] flex items-center justify-center">
            <VrHeadsetCanvas
              scrollRef={scrollProgressRef}
              pointerRef={pointerRef}
            />
          </div>

          <p
            ref={lookInsideRef}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute bottom-[11%] inset-x-0 text-center text-lg sm:text-2xl text-[#6f7168] tracking-wide m-0"
          >
            let&apos;s go look inside.
          </p>
        </div>

        {/* Expanding dark circular iris zooming straight through VR lenses */}
        <div
          ref={irisRef}
          aria-hidden="true"
          data-progress-iris="true"
          style={{ transform: "translate(-50%, -50%) scale(0)" }}
          className="pointer-events-none absolute left-1/2 top-1/2 h-[65vmax] w-[65vmax] rounded-full bg-[#141212] z-10 will-change-transform"
        />

        {/* Bottom-right SKIP TO WORK → only visible during Beat 3 */}
        <a
          ref={skipRef}
          href="#work"
          style={{ opacity: 0, pointerEvents: "none" }}
          onClick={(e) => {
            e.preventDefault();
            onSkipToWork();
          }}
          data-testid="skip-to-work"
          className="fixed sm:absolute bottom-6 right-6 sm:bottom-8 sm:right-14 z-20 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.16em] font-medium text-[#242620] hover:text-[#b53c1f] transition-colors"
        >
          <span>SKIP TO WORK</span>
          <ArrowRightIcon className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
}
