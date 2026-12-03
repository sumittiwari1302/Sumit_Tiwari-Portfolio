"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  type SnippetCategory,
  type UiSnippet,
} from "@/data/portfolio";
import { useAdminData } from "@/context/AdminContext";
import { soundEngine } from "@/lib/sound";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  CloseIcon,
} from "./GeometricIcons";

gsap.registerPlugin(ScrollTrigger);

function SnippetVisual({ kind }: { kind: UiSnippet["kind"] }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 210"
      className="w-full h-full"
      fill="none"
    >
      <rect width="360" height="210" fill="#e7e5dd" />
      <rect
        x="18"
        y="16"
        width="324"
        height="178"
        rx="8"
        fill="#f1f0eb"
        stroke="#d3d3c8"
      />

      {kind === "nirogi-card" && (
        <>
          <rect x="34" y="32" width="112" height="20" rx="4" fill="#242620" />
          <text
            x="44"
            y="45"
            fill="#f1f0eb"
            fontSize="9"
            fontFamily="sans-serif"
            fontWeight="600"
          >
            HANDOVER CARD
          </text>
          <text
            x="34"
            y="74"
            fill="#242620"
            fontSize="13"
            fontFamily="sans-serif"
            fontWeight="700"
          >
            Dr. Summary · Visit #409
          </text>
          <line x1="34" y1="86" x2="326" y2="86" stroke="#d3d3c8" />
          <rect x="34" y="98" width="210" height="10" rx="2" fill="#242620" fillOpacity="0.2" />
          <rect x="34" y="116" width="170" height="10" rx="2" fill="#242620" fillOpacity="0.13" />
          <rect x="34" y="144" width="110" height="28" rx="4" fill="#242620" />
          <text x="48" y="162" fill="#f1f0eb" fontSize="10" fontFamily="sans-serif">
            Print Summary
          </text>
        </>
      )}

      {kind === "vitals-stream" && (
        <>
          <text
            x="34"
            y="46"
            fill="#242620"
            fontSize="12"
            fontFamily="sans-serif"
            fontWeight="700"
          >
            Drizzle Triage Schema · Intake
          </text>
          <rect
            x="34"
            y="60"
            width="292"
            height="32"
            rx="4"
            fill="#ffffff"
            stroke="#d3d3c8"
          />
          <text x="46" y="80" fill="#242620" fontSize="10" fontFamily="monospace">
            BP: 142/92 mmHg · HR: 112 bpm
          </text>
          <rect
            x="34"
            y="100"
            width="292"
            height="32"
            rx="4"
            fill="#b53c1f"
            fillOpacity="0.12"
            stroke="#b53c1f"
          />
          <text
            x="46"
            y="120"
            fill="#b53c1f"
            fontSize="10"
            fontFamily="sans-serif"
            fontWeight="600"
          >
            Red Flag Parsed → Priority Queue #1
          </text>
          <rect
            x="34"
            y="140"
            width="292"
            height="32"
            rx="4"
            fill="#ffffff"
            stroke="#d3d3c8"
          />
          <text x="46" y="160" fill="#6f7168" fontSize="10" fontFamily="monospace">
            PostgreSQL Committed · 18ms
          </text>
        </>
      )}

      {kind === "planora-ui" && (
        <>
          <text
            x="34"
            y="46"
            fill="#242620"
            fontSize="12"
            fontFamily="sans-serif"
            fontWeight="700"
          >
            Planora · Daily Tasks Companion
          </text>
          <rect x="34" y="62" width="138" height="110" rx="6" fill="#ffffff" stroke="#d3d3c8" />
          <rect x="46" y="76" width="84" height="8" rx="3" fill="#242620" />
          <rect x="46" y="94" width="110" height="8" rx="3" fill="#242620" fillOpacity="0.2" />
          <rect x="46" y="112" width="96" height="8" rx="3" fill="#242620" fillOpacity="0.15" />
          <rect x="46" y="140" width="76" height="20" rx="4" fill="#16a34a" />
          <text x="58" y="153" fill="#ffffff" fontSize="8.5" fontFamily="sans-serif" fontWeight="600">
            + ADD TASK
          </text>
          <rect x="184" y="62" width="142" height="110" rx="6" fill="#1b1a18" />
          <text x="198" y="86" fill="#e25531" fontSize="9.5" fontFamily="monospace">
            12 TASKS · 3 DONE
          </text>
          <rect x="198" y="102" width="114" height="10" rx="4" fill="#ffffff" fillOpacity="0.15" />
          <rect x="198" y="102" width="68" height="10" rx="4" fill="#16a34a" />
          <text x="198" y="148" fill="#ffffff" fontSize="10" fontFamily="sans-serif">
            Local Sync Verified
          </text>
        </>
      )}

      {kind === "rift-ctf" && (
        <>
          <rect x="26" y="24" width="308" height="162" rx="6" fill="#181615" />
          <text x="40" y="46" fill="#ffffff" fontSize="10.5" fontFamily="monospace" fontWeight="700">
            $ rift26-ctf --scoreboard
          </text>
          <text x="40" y="70" fill="#7ee787" fontSize="9.5" fontFamily="monospace">
            ✓ Challenge pwn_03 Verified · +450 pts
          </text>
          <text x="40" y="90" fill="#7ee787" fontSize="9.5" fontFamily="monospace">
            ✓ Web SQLi Sandbox Active · 48 Teams
          </text>
          <text x="40" y="110" fill="#e25531" fontSize="9.5" fontFamily="monospace">
            • Campus Hackathon Latency: 22ms
          </text>
          <rect x="40" y="132" width="278" height="10" rx="5" fill="#2b2825" />
          <rect x="40" y="132" width="256" height="10" rx="5" fill="#e25531" />
          <text x="40" y="166" fill="#9d9a90" fontSize="9" fontFamily="monospace">
            RIFT&apos;26 SECURITY &amp; SYSTEMS ARENA
          </text>
        </>
      )}

      {kind === "urgency-triage" && (
        <>
          <rect x="26" y="24" width="308" height="162" rx="6" fill="#1b1a18" />
          <text
            x="42"
            y="48"
            fill="#e25531"
            fontSize="9.5"
            fontFamily="monospace"
            fontWeight="700"
          >
            GEMINI URGENCY PIPELINE · JSON
          </text>
          <rect x="42" y="62" width="130" height="48" rx="4" fill="#262421" stroke="#3a3632" />
          <text x="52" y="80" fill="#ffffff" fontSize="9.5" fontFamily="monospace">
            severity: HIGH
          </text>
          <text x="52" y="96" fill="#e25531" fontSize="9" fontFamily="monospace">
            SpO2: 91% Flag
          </text>
          <rect x="184" y="62" width="134" height="48" rx="4" fill="#262421" stroke="#3a3632" />
          <text x="194" y="80" fill="#ffffff" fontSize="9.5" fontFamily="monospace">
            queue: PRIORITY_1
          </text>
          <text x="194" y="96" fill="#9a988e" fontSize="9" fontFamily="monospace">
            latency: 310ms
          </text>
          <rect x="42" y="124" width="276" height="42" rx="4" fill="#2f221d" stroke="#e25531" />
          <text x="54" y="149" fill="#ffffff" fontSize="10" fontFamily="sans-serif" fontWeight="600">
            Immediate Clinical Review Triggered
          </text>
        </>
      )}

      {kind === "swastik-fare" && (
        <>
          <text
            x="34"
            y="46"
            fill="#242620"
            fontSize="12"
            fontFamily="sans-serif"
            fontWeight="700"
          >
            Places Route Fare Estimator
          </text>
          <rect
            x="34"
            y="60"
            width="292"
            height="30"
            rx="4"
            fill="#ffffff"
            stroke="#d3d3c8"
          />
          <circle cx="48" cy="75" r="4" fill="#b53c1f" />
          <text x="60" y="79" fill="#242620" fontSize="10" fontFamily="sans-serif">
            Pune Station → Hinjewadi Phase 3 (21 km)
          </text>
          <rect
            x="34"
            y="102"
            width="140"
            height="68"
            rx="5"
            fill="#ffffff"
            stroke="#d3d3c8"
          />
          <text x="46" y="124" fill="#6f7168" fontSize="9" fontFamily="monospace">
            ESTIMATED FARE
          </text>
          <text
            x="46"
            y="148"
            fill="#242620"
            fontSize="18"
            fontFamily="sans-serif"
            fontWeight="700"
          >
            INR 480
          </text>
          <rect x="184" y="102" width="142" height="68" rx="5" fill="#242620" />
          <text x="196" y="130" fill="#f1f0eb" fontSize="10.5" fontFamily="sans-serif">
            Book Instant Cab
          </text>
          <text x="196" y="148" fill="#e25531" fontSize="9.5" fontFamily="monospace">
            LIVE PLACES API
          </text>
        </>
      )}

      {kind === "invoice-pdf" && (
        <>
          <rect x="44" y="28" width="272" height="154" rx="5" fill="#ffffff" stroke="#d3d3c8" />
          <text
            x="60"
            y="50"
            fill="#242620"
            fontSize="11.5"
            fontFamily="sans-serif"
            fontWeight="700"
          >
            TAX INVOICE · #SW-2041
          </text>
          <text x="250" y="50" fill="#b53c1f" fontSize="9" fontFamily="monospace" fontWeight="700">
            PAID GST
          </text>
          <line x1="60" y1="62" x2="300" y2="62" stroke="#e7e5dd" />
          <text x="60" y="82" fill="#6f7168" fontSize="9.5" fontFamily="sans-serif">
            Sedan Base Tariff (80km)
          </text>
          <text x="256" y="82" fill="#242620" fontSize="9.5" fontFamily="monospace">
            ₹1,840
          </text>
          <text x="60" y="102" fill="#6f7168" fontSize="9.5" fontFamily="sans-serif">
            CGST (2.5%) + SGST (2.5%)
          </text>
          <text x="266" y="102" fill="#242620" fontSize="9.5" fontFamily="monospace">
            ₹92
          </text>
          <line x1="60" y1="118" x2="300" y2="118" stroke="#d3d3c8" />
          <text x="60" y="138" fill="#242620" fontSize="11" fontFamily="sans-serif" fontWeight="700">
            Total Billed
          </text>
          <text x="252" y="138" fill="#242620" fontSize="11" fontFamily="monospace" fontWeight="700">
            ₹1,932
          </text>
          <rect x="60" y="150" width="94" height="20" rx="4" fill="#242620" />
          <text x="72" y="163" fill="#f1f0eb" fontSize="9" fontFamily="sans-serif">
            Export PDF ↓
          </text>
        </>
      )}

      {kind === "ecsoc-prs" && (
        <>
          <text
            x="34"
            y="46"
            fill="#242620"
            fontSize="12"
            fontFamily="sans-serif"
            fontWeight="700"
          >
            98 Merged PRs · 35-Day Streak
          </text>
          {Array.from({ length: 35 }, (_, i) => {
            const col = i % 10;
            const row = Math.floor(i / 10);
            const shade =
              i % 4 === 0
                ? "#b53c1f"
                : i % 3 === 0
                  ? "#e25531"
                  : i % 2 === 0
                    ? "#d8b4a6"
                    : "#d8d5c9";
            return (
              <rect
                key={i}
                x={34 + col * 29}
                y={62 + row * 24}
                width="22"
                height="16"
                rx="3"
                fill={shade}
              />
            );
          })}
          <text x="34" y="176" fill="#6f7168" fontSize="9.5" fontFamily="monospace">
            ECSOC&apos;26 · RANK 46 / ~13,000 · 14 REPOS
          </text>
        </>
      )}
    </svg>
  );
}

const SUMMIT_TITLE = "the work between the case studies.";

export function SummitSnippetsSection({
  theme = "light",
}: {
  theme?: "light" | "dark";
}) {
  const { data } = useAdminData();
  const stageRef = useRef<HTMLDivElement>(null);
  const mountainWrapRef = useRef<HTMLDivElement>(null);
  const farRidgeRef = useRef<HTMLDivElement>(null);
  const daylightRef = useRef<HTMLDivElement>(null);
  const firstLightRef = useRef<HTMLDivElement>(null);
  const snippetsGridRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const subRef = useRef<HTMLParagraphElement>(null);
  const pinsRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);
  const savedScrollYRef = useRef(0);
  const themeRef = useRef<"light" | "dark">(theme);
  const lastStageRef = useRef(0);

  const [selectedCategory, setSelectedCategory] =
    useState<SnippetCategory>("All");
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const filtered =
    selectedCategory === "All"
      ? data.snippets
      : data.snippets.filter((s) => s.category === selectedCategory);

  const words = SUMMIT_TITLE.split(" ");

  const applyStage = useCallback((stageProgress: number) => {
    const el = stageRef.current;
    if (!el) return;

    lastStageRef.current = stageProgress;
    const isDarkTheme = themeRef.current === "dark";

    const rise = Math.max(0, Math.min(1, (stageProgress - 0.16) / 0.56));
    const daylight = Math.max(0, Math.min(1, (stageProgress - 0.62) / 0.24));
    const farProgress = Math.max(0, Math.min(1, rise / 0.76));
    const nearProgress = Math.max(0, Math.min(1, (rise - 0.14) / 0.86));

    const bgR = isDarkTheme ? 20 : Math.round(20 + (241 - 20) * daylight);
    const bgG = isDarkTheme ? 18 : Math.round(18 + (240 - 18) * daylight);
    const bgB = isDarkTheme ? 18 : Math.round(18 + (235 - 18) * daylight);

    el.style.setProperty("--stage", stageProgress.toFixed(4));
    el.style.backgroundColor = `rgb(${bgR}, ${bgG}, ${bgB})`;

    if (daylightRef.current) {
      daylightRef.current.style.opacity = isDarkTheme ? "0" : daylight.toFixed(3);
    }
    if (firstLightRef.current) {
      const glowOp = daylight * (1 - daylight) * 4;
      firstLightRef.current.style.opacity = glowOp.toFixed(3);
    }
    if (farRidgeRef.current) {
      const farShiftY = (1 - farProgress) * 14;
      farRidgeRef.current.style.transform = `translateY(${farShiftY.toFixed(2)}%)`;
      farRidgeRef.current.style.opacity = Math.min(1, rise / 0.22).toFixed(3);
    }
    if (mountainWrapRef.current) {
      const nearShiftY = (1 - nearProgress) * 20;
      mountainWrapRef.current.style.transform = `translateY(${nearShiftY.toFixed(2)}%) scale(${(1.04 - nearProgress * 0.04).toFixed(4)})`;
      mountainWrapRef.current.style.opacity = Math.min(1, rise / 0.18).toFixed(3);
    }
    if (pinsRef.current) {
      const pinsOp = Math.max(0, Math.min(1, (stageProgress - 0.52) / 0.22));
      pinsRef.current.style.opacity = pinsOp.toFixed(3);
    }
    if (subRef.current) {
      const subOp = Math.max(0, Math.min(1, (stageProgress - 0.24) / 0.24));
      subRef.current.style.opacity = subOp.toFixed(3);
      subRef.current.style.color =
        !isDarkTheme && daylight > 0.45 ? "#6f7168" : "rgba(255,255,255,0.68)";
    }

    const textProgress = Math.max(
      0,
      Math.min(1, (stageProgress - 0.02) / 0.44),
    );
    wordRefs.current.forEach((span, idx) => {
      if (!span) return;
      const start = (idx / Math.max(1, wordRefs.current.length)) * 0.65;
      const local = Math.max(0, Math.min(1, (textProgress - start) / 0.35));
      const opacity = 0.2 + local * 0.8;
      const blur = (1 - local) * 5;
      const translateY = (1 - local) * 0.15;

      span.style.opacity = opacity.toFixed(3);
      span.style.filter =
        blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none";
      span.style.transform =
        translateY > 0.002
          ? `translateY(${translateY.toFixed(3)}em)`
          : "none";

      if (span.dataset.italic !== "true") {
        span.style.color = !isDarkTheme && daylight > 0.45 ? "#242620" : "#f1f0eb";
      }
    });
  }, []);

  useEffect(() => {
    themeRef.current = theme;
    applyStage(lastStageRef.current);
  }, [theme, applyStage]);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      applyStage(1);
      return;
    }

    applyStage(0);
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      refreshPriority: 1,
      scrub: true,
      onUpdate: (self) => applyStage(self.progress),
    });

    return () => {
      trigger.kill();
    };
  }, [applyStage]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (modalIndex !== null && !dialog.open) {
      savedScrollYRef.current = window.scrollY;
      dialog.showModal();
    } else if (modalIndex === null && dialog.open) {
      dialog.close();
    }
  }, [modalIndex]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      const y = savedScrollYRef.current;
      dialog.returnValue = "";
      setModalIndex(null);
      window.requestAnimationFrame(() => {
        if (Math.abs(window.scrollY - y) > 24) {
          window.scrollTo({ top: y, behavior: "instant" as ScrollBehavior });
        }
      });
    };

    const handleKey = (e: KeyboardEvent) => {
      if (modalIndex === null) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        soundEngine.play("click");
        setModalIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length,
        );
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        soundEngine.play("click");
        setModalIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length,
        );
      }
    };

    dialog.addEventListener("close", handleClose);
    window.addEventListener("keydown", handleKey);
    return () => {
      dialog.removeEventListener("close", handleClose);
      window.removeEventListener("keydown", handleKey);
    };
  }, [modalIndex, filtered.length]);

  const handleTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
  ) => {
    let next = idx;
    if (e.key === "ArrowRight")
      next = (idx + 1) % data.snippetCategories.length;
    else if (e.key === "ArrowLeft")
      next =
        (idx - 1 + data.snippetCategories.length) %
        data.snippetCategories.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = data.snippetCategories.length - 1;
    else return;

    e.preventDefault();
    soundEngine.play("tab");
    setSelectedCategory(data.snippetCategories[next]);
    setModalIndex(null);
    const tabs =
      e.currentTarget.parentElement?.querySelectorAll<HTMLButtonElement>(
        '[role="tab"]',
      );
    tabs?.[next]?.focus();
  };

  const activeSnippet =
    modalIndex !== null ? (filtered[modalIndex] ?? null) : null;

  const isPointOutsideDialog = (e: React.PointerEvent<HTMLDialogElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  return (
    <section
      id="summit"
      aria-label="Summit arrival and UI snippets"
      className="summit paper-grain bg-[var(--color-paper)] text-[var(--color-ink)]"
    >
      {/* Centered Sticky Mountain Summit Arrival Stage with Pointer Spotlight, Firstlight Glow & Dual Parallax Ridges */}
      <div
        ref={stageRef}
        onPointerMove={(e) => {
          if (e.pointerType !== "mouse") return;
          const el = stageRef.current;
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
          const y = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 100;
          el.style.setProperty("--mx", `${x.toFixed(2)}%`);
          el.style.setProperty("--my", `${y.toFixed(2)}%`);
          el.style.setProperty("--lit", "1");
        }}
        onPointerLeave={() => stageRef.current?.style.setProperty("--lit", "0")}
        style={{ backgroundColor: "#141212" }}
        className="summit-arrival-stage relative h-[200svh] sm:h-[260svh] lg:h-[260svh]"
      >
        <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-20 sm:pt-24">
          {/* Daylight Sky Gradient Veil + Sunrise Firstlight Glow */}
          <div
            ref={daylightRef}
            aria-hidden="true"
            style={{
              opacity: 0,
              background:
                "linear-gradient(180deg, #e9e7de 0%, #f1f0eb 48%, #f5f3ea 84%, #f1f0eb 100%)",
            }}
            className="pointer-events-none absolute inset-0 z-0"
          />
          <div
            ref={firstLightRef}
            aria-hidden="true"
            style={{
              opacity: 0,
              background:
                "radial-gradient(130% 62% at 50% 100%, rgba(226,85,49,0.22), rgba(226,85,49,0) 62%), radial-gradient(90% 46% at 46% 96%, rgba(217,138,74,0.2), rgba(217,138,74,0) 70%)",
            }}
            className="pointer-events-none absolute inset-0 z-0"
          />

          {/* Interactive Pointer Spotlight matching samaymaurya.com */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-500 z-10"
            style={{
              background:
                "radial-gradient(38vw 38vw at var(--mx, 50%) var(--my, 40%), rgba(241,240,235,0.09), rgba(241,240,235,0) 68%)",
              opacity: "var(--lit, 0)",
            }}
          />

          {/* Centered Summit Headline + Small Muted Subtitle */}
          <div className="mx-auto max-w-5xl w-full px-6 sm:px-14 relative z-20 text-center">
            <h2
              className="font-semibold text-[#f1f0eb] leading-[1.06] tracking-[-0.035em]"
              style={{ fontSize: "clamp(34px, 5.6vw, 92px)" }}
            >
              {words.map((word, idx) => {
                const clean = word.replace(/[.,]/g, "").toLowerCase();
                const isItalic = clean === "case" || clean === "studies";
                const breakAfter = clean === "between";

                return (
                  <React.Fragment key={`${word}-${idx}`}>
                    <span
                      ref={(node) => {
                        wordRefs.current[idx] = node;
                      }}
                      data-italic={isItalic ? "true" : "false"}
                      className={`summit-word blur-lift-word ${isItalic
                        ? "font-serif-editorial italic font-normal text-[1.1em] text-[#e25531]"
                        : ""
                        }`}
                      style={{
                        color: isItalic ? "#e25531" : "#f1f0eb",
                        opacity: 0.2,
                        filter: "blur(5px)",
                        transform: "translateY(0.15em)",
                      }}
                    >
                      {word}
                    </span>
                    {breakAfter ? <br /> : idx < words.length - 1 ? " " : ""}
                  </React.Fragment>
                );
              })}
            </h2>

            <p
              ref={subRef}
              style={{ opacity: 0.25 }}
              className="mt-4 text-sm sm:text-[18px] tracking-wide transition-colors"
            >
              screens, interactions &amp; little experiments.
            </p>
          </div>

          {/* Dual-Parallax Far Ridge + Monochrome Himalayan Peak with Interactive Summit Category Pins */}
          <div className="relative flex-1 min-h-[260px] w-full flex items-end justify-center">
            <div
              ref={farRidgeRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[58vh] opacity-0 will-change-transform"
            >
              <svg
                viewBox="0 0 1440 380"
                preserveAspectRatio="none"
                className="w-full h-full"
                fill="none"
              >
                <path
                  d="M0 380 L0 265 L145 190 L295 235 L465 118 L620 198 L785 88 L960 192 L1145 130 L1305 215 L1440 165 L1440 380 Z"
                  fill="rgba(36, 38, 32, 0.28)"
                />
              </svg>
            </div>

            <div
              ref={mountainWrapRef}
              className="pointer-events-none relative w-full h-full max-h-[58vh] overflow-hidden will-change-transform z-10"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/summit-mountains.jpg"
                alt=""
                className="w-full h-full object-cover object-top mix-blend-normal opacity-95"
              />
              {/* Soft paper-mist gradient fading mountain skirt cleanly into active paper theme */}
              <div
                aria-hidden="true"
                style={{
                  background:
                    "linear-gradient(to top, var(--color-paper) 0%, transparent 100%)",
                }}
                className="absolute inset-x-0 bottom-0 h-28"
              />
            </div>

            {/* 4 Interactive Orange Summit Pin Buttons + Leader Lines */}
            <div
              ref={pinsRef}
              style={{ opacity: 0 }}
              className="absolute inset-x-0 bottom-10 sm:bottom-14 mx-auto max-w-4xl px-6 sm:px-10 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center z-20"
            >
              {(
                [
                  { label: "AI SYSTEMS", cat: "AI Systems" as SnippetCategory },
                  { label: "FULL-STACK", cat: "Full-Stack" as SnippetCategory },
                  { label: "OPEN SOURCE", cat: "Open Source" as SnippetCategory },
                  { label: "ALL SNIPPETS", cat: "All" as SnippetCategory },
                ] as const
              ).map(({ label, cat }, i) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => {
                    soundEngine.play("tab");
                    setSelectedCategory(cat);
                    setModalIndex(null);
                    snippetsGridRef.current?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="group flex flex-col items-center gap-1.5 bg-transparent border-0 p-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e25531] rounded"
                >
                  <span className="ck-pulse w-2.5 h-2.5 rounded-full bg-[#e25531] ring-4 ring-[#e25531]/20 group-hover:scale-125 transition-transform" />
                  <span
                    className="w-px bg-[#e25531]/70"
                    style={{ height: `${24 + (i % 2) * 14}px` }}
                  />
                  <span className="text-[9.5px] uppercase tracking-[0.18em] font-semibold text-[var(--color-ink)] bg-[var(--color-paper)]/90 px-2.5 py-0.5 rounded-full group-hover:bg-[var(--color-ink)] group-hover:text-[var(--color-paper)] transition-colors">
                    {label}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 02 / UI SNIPPETS Gallery */}
      <div
        ref={snippetsGridRef}
        className="mx-auto max-w-[1440px] px-6 sm:px-16 lg:px-20 pt-10 pb-20 sm:pb-28"
      >
        <div className="pt-8 border-t border-[var(--color-line)] flex flex-col gap-6">
          <div>
            <p className="font-serif-editorial text-xs uppercase tracking-[1.7px] text-[var(--color-ink-dim)]">
              02 / UI SNIPPETS — DIFFERENT SCREENS. SAME CRAFT.
            </p>
            <h2 className="mt-2 font-serif-editorial text-3xl sm:text-5xl font-normal tracking-tight text-[var(--color-ink)]">
              little pieces of UI,{" "}
              <span className="italic text-[var(--color-accent-ink)]">
                across AI, web &amp; systems.
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="UI snippet categories"
            className="flex items-center gap-2 overflow-x-auto pb-1"
          >
            {data.snippetCategories.map((category, idx) => {
              const selected = selectedCategory === category;
                const count =
                  category === "All"
                    ? data.snippets.length
                    : data.snippets.filter((s) => s.category === category)
                        .length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  id={`snippet-tab-${idx}`}
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  data-testid={`snippet-filter-${category}`}
                  onClick={() => {
                    soundEngine.play("tab");
                    setSelectedCategory(category);
                    setModalIndex(null);
                  }}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className={`shrink-0 px-3.5 py-2 rounded-full border text-xs font-medium transition-colors ${selected
                    ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                    : "border-[var(--color-line)] bg-transparent text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                    }`}
                >
                  {category} <span className="opacity-65">{count}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div
          role="tabpanel"
          aria-labelledby={`snippet-tab-${data.snippetCategories.indexOf(selectedCategory)}`}
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5"
        >
          {filtered.map((snip, idx) => (
            <button
              key={snip.id}
              type="button"
              data-testid={`open-snippet-${snip.id}`}
              onClick={() => {
                soundEngine.play("lift");
                setModalIndex(idx);
              }}
              style={{ boxShadow: "var(--shadow-2)" }}
              className="group text-left rounded-[9px] bg-[var(--color-card)] p-3 flex flex-col gap-3 hover:-translate-y-1.5 hover:border-[var(--color-ink)] hover:shadow-[var(--shadow-3)] border border-[var(--color-line)] transition-all duration-200 cursor-pointer"
            >
              <div className="w-full aspect-[16/10] rounded-[6px] overflow-hidden border border-[var(--color-line)] relative">
                <SnippetVisual kind={snip.kind} />
                <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 absolute top-2 right-2 px-2 py-0.5 rounded-full bg-[var(--color-ink)] text-[var(--color-paper)] text-[10px] font-medium">
                  View ↗
                </span>
              </div>
              <div className="px-1 pb-1">
                <div className="text-[10px] uppercase tracking-[0.14em] text-[var(--color-accent-ink)] font-medium">
                  {snip.label}
                </div>
                <div className="text-base font-semibold text-[var(--color-ink)] mt-0.5 group-hover:text-[var(--color-accent-ink)] transition-colors">
                  {snip.title}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Native <dialog> Lightbox Modal (compact height so Previous/Next never clip) */}
      <dialog
        ref={dialogRef}
        aria-labelledby="snippet-dialog-title"
        onPointerDown={(e) => {
          pressedOutsideRef.current = isPointOutsideDialog(e);
        }}
        onPointerUp={(e) => {
          if (pressedOutsideRef.current && isPointOutsideDialog(e)) {
            soundEngine.play("close");
            dialogRef.current?.close();
          }
          pressedOutsideRef.current = false;
        }}
        className="m-auto w-[min(92vw,700px)] max-h-[88vh] rounded-[14.4px] border border-[#2a2a2a] bg-[#141212] text-white p-0 overflow-y-auto"
      >
        {activeSnippet && (
          <div className="p-5 sm:p-6 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4 border-b border-[#2a2a2a] pb-3.5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] text-[#e25531]">
                  {activeSnippet.category} · 0{(modalIndex ?? 0) + 1} / 0
                  {filtered.length}
                </p>
                <h1
                  id="snippet-dialog-title"
                  className="text-xl sm:text-2xl font-semibold text-white mt-0.5"
                >
                  {activeSnippet.title}
                </h1>
              </div>

              <button
                type="button"
                autoFocus
                data-testid="close-snippet-dialog"
                aria-label="Close"
                onClick={() => {
                  soundEngine.play("close");
                  dialogRef.current?.close();
                }}
                className="p-2 rounded-full border border-[#2a2a2a] text-white hover:border-[#e25531] hover:text-[#e25531]"
              >
                <CloseIcon />
              </button>
            </div>

            <div className="w-full max-h-[300px] aspect-[16/9] rounded-[9px] overflow-hidden border border-[#2a2a2a]">
              <SnippetVisual kind={activeSnippet.kind} />
            </div>

            <p className="text-sm text-[rgba(255,255,255,0.75)] leading-relaxed">
              {activeSnippet.description}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#2a2a2a]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.play("click");
                    setModalIndex((prev) =>
                      prev === null
                        ? null
                        : (prev - 1 + filtered.length) % filtered.length,
                    );
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#2a2a2a] text-xs font-medium hover:border-[#e25531]"
                >
                  <ArrowLeftIcon />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.play("click");
                    setModalIndex((prev) =>
                      prev === null ? null : (prev + 1) % filtered.length,
                    );
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#2a2a2a] text-xs font-medium hover:border-[#e25531]"
                >
                  <span>Next</span>
                  <ArrowRightIcon />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {activeSnippet.repoUrl && (
                  <a
                    href={activeSnippet.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#3a3a38] text-white text-xs font-medium hover:border-[#e25531] hover:text-[#e25531] transition-colors"
                  >
                    <span>GitHub</span>
                    <ArrowUpRightIcon />
                  </a>
                )}

                {activeSnippet.liveUrl && (
                  <a
                    href={activeSnippet.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#e25531] text-white text-xs font-medium hover:bg-[#b53c1f] transition-colors"
                  >
                    <span>Visit live</span>
                    <ArrowUpRightIcon />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
