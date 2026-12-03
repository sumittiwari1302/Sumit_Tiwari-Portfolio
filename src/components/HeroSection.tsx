"use client";

import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { PolaroidPhoto, SOCIAL_LINKS } from "@/data/portfolio";
import { useAdminData } from "@/context/AdminContext";
import { soundEngine } from "@/lib/sound";
import { DownloadIcon } from "./GeometricIcons";

const CAT_BODY_PATH =
  "M262 120C300 106 400 104 440 122C476 150 482 228 456 286C478 305 496 345 497 405C500 525 455 628 330 633C205 637 143 560 146 425C149 300 205 175 262 120Z";

function CalicoCatSprite() {
  const clipId = `${useId().replace(/:/g, "")}-cat`;

  return (
    <svg
      className="cat-sprite"
      viewBox="140 60 480 600"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={CAT_BODY_PATH} />
        </clipPath>
      </defs>

      <g className="cat-tail" style={{ "--o": "320px 632px" } as React.CSSProperties}>
        <path
          className="cat-line"
          d="M312 634C420 668 525 612 560 522C592 444 602 392 572 382C542 372 528 420 528 472C528 522 516 560 476 588"
        />
      </g>

      <g className="cat-breath" style={{ "--o": "320px 633px" } as React.CSSProperties}>
        <g
          className="cat-ear cat-ear--left"
          style={{ "--o": "290px 118px" } as React.CSSProperties}
        >
          <path d="M248 138L286 64L330 116Z" fill="var(--cat-fur)" />
          <path className="cat-line" d="M275 113L288 82L303 108" />
        </g>

        <g
          className="cat-ear cat-ear--right"
          style={{ "--o": "446px 128px" } as React.CSSProperties}
        >
          <path d="M410 116L458 82L478 158Z" fill="var(--cat-fur)" />
          <path className="cat-line" d="M442 128L456 101L465 135" />
        </g>

        <path d={CAT_BODY_PATH} fill="var(--cat-fur)" />

        <g clipPath={`url(#${clipId})`} fill="var(--cat-patch)">
          <ellipse cx="418" cy="192" rx="44" ry="54" />
          <ellipse cx="248" cy="452" rx="68" ry="92" />
          <ellipse cx="318" cy="464" rx="58" ry="70" />
        </g>

        <path
          className="cat-line"
          d="M236 246C262 284 306 306 366 304"
        />
        <path
          className="cat-line"
          d="M163 370C156 420 162 470 180 512"
        />

        <g className="cat-face">
          <g className="cat-eyes" style={{ "--o": "366px 173px" } as React.CSSProperties}>
            <ellipse cx="342" cy="174" rx="6.5" ry="9.5" fill="var(--color-ink)" />
            <ellipse cx="391" cy="172" rx="6.5" ry="9.5" fill="var(--color-ink)" />
          </g>
          <path d="M359 189L377 187L368 199Z" fill="var(--color-ink)" />
          <path className="cat-line" d="M356 247Q368 259 381 248" />
          <g className="cat-whiskers">
            <path className="cat-line" d="M330 204L250 184" />
            <path className="cat-line" d="M330 212L248 210" />
            <path className="cat-line" d="M332 221L251 230" />
            <path className="cat-line" d="M432 209L518 204" />
            <path className="cat-line" d="M432 217L516 222" />
            <path className="cat-line" d="M430 225L510 246" />
          </g>
        </g>
      </g>
    </svg>
  );
}

type CatSeatId = "t" | "u";

interface CatSeatMetrics {
  left: number;
  top: number;
  width: number;
  height: number;
  scale: number;
  speechX: number;
  speechY: number;
  bottom: number;
}

interface WordmarkMetrics {
  t: CatSeatMetrics;
  u: CatSeatMetrics;
  shelf: number;
  fontSize: number;
  layerWidth: number;
}

const CAT_INIT_LINES = [
  "meow",
  "mrrp?",
  "hey, that tickles",
  "you again?",
  "ok, you can stay",
  "psst. the work's down there",
];

const CAT_RANDOM_LINES = [
  "meow",
  "prrr",
  "boop",
  "the u is comfier",
  "i live on the t btw",
  "catch me if you can",
  "no thoughts, just vibes",
];

function measureWordmarkSeats(
  textEl: HTMLSpanElement,
  layerEl: HTMLSpanElement
): WordmarkMetrics | null {
  const textNode = textEl.firstChild;
  if (!textNode || textNode.nodeType !== Node.TEXT_NODE) return null;

  const content = textNode.textContent ?? "";
  const uIdx = content.indexOf("u");
  const tIdx = content.lastIndexOf("t");
  if (uIdx < 0 || tIdx < 0) return null;

  const layerRect = layerEl.getBoundingClientRect();
  const wordRect = textEl.getBoundingClientRect();
  if (wordRect.width < 10 || wordRect.height < 10) return null;

  const getCharRect = (idx: number) => {
    const range = document.createRange();
    range.setStart(textNode, idx);
    range.setEnd(textNode, idx + 1);
    return range.getBoundingClientRect();
  };

  const tRect = getCharRect(tIdx);
  const uRect = getCharRect(uIdx);
  const computedFont = parseFloat(window.getComputedStyle(textEl).fontSize || "180");

  // SVG proportions matching samay.js: viewBox 480x600
  const baseH = wordRect.height * 0.44;
  const baseW = baseH * (480 / 600);

  const makeSeat = (
    charRect: DOMRect,
    bottomY: number,
    scale: number,
    xBias: number
  ): CatSeatMetrics => {
    const w = baseW;
    const h = baseH;
    const centerX = charRect.left - layerRect.left + charRect.width * xBias;
    const left = centerX - w * 0.43 * scale;
    const top = bottomY - h * scale * 0.94;
    return {
      left,
      top,
      width: w,
      height: h,
      scale,
      speechX: Math.max(108, Math.min(layerRect.width - 42, centerX)),
      speechY: top + h * scale * 0.06,
      bottom: bottomY,
    };
  };

  const tBottom = wordRect.top - layerRect.top + wordRect.height * 0.08;
  const uBottom = wordRect.top - layerRect.top + wordRect.height * 0.28;

  return {
    t: makeSeat(tRect, tBottom, 1, 0.58),
    u: makeSeat(uRect, uBottom, 0.86, 0.5),
    shelf: wordRect.top - layerRect.top + wordRect.height * 0.04,
    fontSize: computedFont,
    layerWidth: layerRect.width,
  };
}

function formatSeatTransform(seat: CatSeatMetrics) {
  return `translate3d(${seat.left.toFixed(1)}px, ${seat.top.toFixed(1)}px, 0) scale(${seat.scale})`;
}

function WordmarkCatLayer({
  textRef,
}: {
  textRef: React.RefObject<HTMLSpanElement | null>;
}) {
  const layerRef = useRef<HTMLSpanElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const arcRef = useRef<HTMLSpanElement>(null);

  const [metrics, setMetrics] = useState<WordmarkMetrics | null>(null);
  const [seat, setSeat] = useState<CatSeatId>("t");
  const [speech, setSpeech] = useState<{ n: number; text: string; x: number; y: number } | null>(
    null
  );

  const seatRef = useRef<CatSeatId>("t");
  const metricsRef = useRef<WordmarkMetrics | null>(null);
  const isHoppingRef = useRef(false);
  const isWigglingRef = useRef(false);
  const hasInteractedRef = useRef(false);
  const lineCountRef = useRef(0);
  const lastRandomRef = useRef("");
  const lastHopAtRef = useRef(0);
  const cooldownUntilRef = useRef(0);
  const returnTimerRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    const textEl = textRef.current;
    const layerEl = layerRef.current;
    if (!textEl || !layerEl) return;

    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const next = measureWordmarkSeats(textEl, layerEl);
        if (next) {
          metricsRef.current = next;
          setMetrics(next);
        }
      });
    };

    const observer = new ResizeObserver(update);
    observer.observe(textEl);
    observer.observe(layerEl);
    document.fonts?.ready.then(update);
    update();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [textRef]);

  useLayoutEffect(() => {
    const btn = btnRef.current;
    if (btn && metrics && !isHoppingRef.current) {
      btn.style.transform = formatSeatTransform(metrics[seatRef.current]);
    }
  }, [metrics]);

  const showSpeech = useCallback((text: string, targetSeat: CatSeatId) => {
    const m = metricsRef.current;
    if (!m) return;
    const target = m[targetSeat];
    setSpeech((prev) => ({
      n: (prev?.n ?? 0) + 1,
      text,
      x: target.speechX,
      y: Math.min(target.speechY, m.shelf),
    }));
  }, []);

  const pickNextLine = useCallback(() => {
    const idx = lineCountRef.current++;
    if (idx < CAT_INIT_LINES.length) return CAT_INIT_LINES[idx];
    const choices = CAT_RANDOM_LINES.filter((line) => line !== lastRandomRef.current);
    const chosen = choices[Math.floor(Math.random() * choices.length)] ?? "meow";
    lastRandomRef.current = chosen;
    return chosen;
  }, []);

  const hop = useCallback(
    (lineText: string, playSound = true) => {
      const btn = btnRef.current;
      const arc = arcRef.current;
      const m = metricsRef.current;
      if (!btn || !arc || !m || isHoppingRef.current) return;

      const fromId = seatRef.current;
      const toId: CatSeatId = fromId === "t" ? "u" : "t";
      const fromSeat = m[fromId];
      const toSeat = m[toId];

      seatRef.current = toId;
      setSeat(toId);
      lastHopAtRef.current = performance.now();
      cooldownUntilRef.current = lastHopAtRef.current + 900;

      if (returnTimerRef.current !== null) {
        window.clearTimeout(returnTimerRef.current);
      }

      if (playSound) {
        soundEngine.play("meow");
      }
      showSpeech(lineText, toId);
      btn.style.transform = formatSeatTransform(toSeat);

      if (toId === "u") {
        returnTimerRef.current = window.setTimeout(() => {
          hop("home sweet t", false);
        }, 5200);
      }

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      isHoppingRef.current = true;
      const avgBottom = (fromSeat.bottom + toSeat.bottom) / 2;
      const arcHeight = Math.max(
        toSeat.height * 0.28,
        avgBottom - (m.shelf - toSeat.height * 0.22)
      );

      btn.animate(
        [{ transform: formatSeatTransform(fromSeat) }, { transform: formatSeatTransform(toSeat) }],
        {
          duration: 620,
          easing: "cubic-bezier(0.45, 0, 0.25, 1)",
        }
      );

      const arcAnim = arc.animate(
        [
          { transform: "translateY(0) scale(1.08, 0.9)", easing: "cubic-bezier(0.2, 0.7, 0.4, 1)" },
          {
            transform: `translateY(${(-arcHeight).toFixed(1)}px) scale(0.96, 1.06)`,
            offset: 0.48,
            easing: "cubic-bezier(0.6, 0, 0.8, 0.4)",
          },
          { transform: "translateY(0) scale(1.1, 0.88)", offset: 0.86 },
          { transform: "translateY(0) scale(1)" },
        ],
        { duration: 620 }
      );
      arcAnim.onfinish = arcAnim.oncancel = () => {
        isHoppingRef.current = false;
      };
    },
    [showSpeech]
  );

  const wiggleInPlace = useCallback(() => {
    const arc = arcRef.current;
    if (!arc || isHoppingRef.current || isWigglingRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    isWigglingRef.current = true;
    const anim = arc.animate(
      [
        { transform: "none" },
        { transform: "rotate(-6deg) scale(1.05, 0.94)", offset: 0.25 },
        { transform: "rotate(5deg)", offset: 0.55 },
        { transform: "rotate(-2deg)", offset: 0.8 },
        { transform: "none" },
      ],
      { duration: 420, easing: "ease-out" }
    );
    anim.onfinish = anim.oncancel = () => {
      isWigglingRef.current = false;
    };
  }, []);

  const triggerInteraction = useCallback(() => {
    if (isHoppingRef.current) return;
    hasInteractedRef.current = true;
    if (performance.now() < cooldownUntilRef.current) {
      wiggleInPlace();
      showSpeech(pickNextLine(), seatRef.current);
    } else {
      hop(pickNextLine(), true);
    }
  }, [hop, pickNextLine, showSpeech, wiggleInPlace]);

  const hasMetrics = metrics !== null;

  // Welcome hop shortly after Hero settles + periodic playful meow so users notice it easily
  useEffect(() => {
    if (!hasMetrics) return;
    const introTimer = window.setTimeout(() => {
      if (!hasInteractedRef.current && seatRef.current === "t") {
        hop("meow! hover me", false);
      }
    }, 2000);

    return () => window.clearTimeout(introTimer);
  }, [hasMetrics, hop]);

  useEffect(() => {
    if (!speech) return;
    const duration = 2400 + speech.text.length * 60;
    const timer = window.setTimeout(() => setSpeech(null), duration);
    return () => window.clearTimeout(timer);
  }, [speech]);

  useEffect(() => {
    return () => {
      if (returnTimerRef.current !== null) {
        window.clearTimeout(returnTimerRef.current);
      }
    };
  }, []);

  const initialSeat = metrics?.t;

  return (
    <span ref={layerRef} className="wordmark-cat-layer">
      {metrics && initialSeat && (
        <button
          ref={btnRef}
          type="button"
          data-testid="hero-cat-btn"
          data-seat={seat}
          aria-label={
            seat === "t"
              ? "Sumit's desk cat perched on the t. Hover or click to make it jump."
              : "Sumit's desk cat perched on the u. Click to make it jump back."
          }
          onPointerEnter={(e) => {
            if (e.pointerType !== "touch") triggerInteraction();
          }}
          onClick={() => {
            if (performance.now() - lastHopAtRef.current < 720) return;
            triggerInteraction();
          }}
          className="wordmark-cat focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e25531]"
          style={
            {
              width: initialSeat.width,
              height: initialSeat.height,
              "--cat-line": `${Math.max(1.1, initialSeat.height / 70).toFixed(2)}px`,
            } as React.CSSProperties
          }
        >
          <span ref={arcRef} className="wordmark-cat-arc">
            <CalicoCatSprite />
          </span>
        </button>
      )}

      {metrics && speech && (
        <span
          key={speech.n}
          data-testid="cat-speech-bubble"
          className="wordmark-cat-says"
          style={{
            left: speech.x,
            top: speech.y,
            fontSize: Math.max(18, Math.min(24, metrics.fontSize * 0.115)),
            animationDuration: `${2400 + speech.text.length * 60}ms`,
          }}
        >
          {speech.text}
        </span>
      )}

      <span className="sr-only" role="status" aria-live="polite">
        {speech ? `The cat says: ${speech.text}` : ""}
      </span>
    </span>
  );
}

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

  if (variant === "surat") {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src="/images/polaroid-surat.jpg"
        alt="Historic stone monuments and domes in Surat, Gujarat"
        className="w-full h-full object-cover contrast-[1.03] saturate-[0.94]"
      />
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
    return (
      <span
        aria-hidden="true"
        className="hero-org-mark rounded-full overflow-hidden border border-[var(--color-line)] bg-[#f1f0eb] shrink-0"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/exp-1m1b.jpg"
          alt=""
          className="w-full h-full object-cover scale-[1.06]"
        />
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className="hero-org-mark rounded-[8px] overflow-hidden border border-[var(--color-line)] bg-[#000000] shrink-0"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/exp-leapx.png"
        alt=""
        className="w-full h-full object-contain scale-[1.05]"
      />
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
        className="text-[var(--color-ink)] font-medium underline decoration-dotted decoration-[var(--color-ink-dim)] underline-offset-4 hover:text-[var(--color-accent-ink)] hover:decoration-[#e25531] transition-colors"
      >
        {label}
      </a>
      {open && (
        <span
          aria-hidden="true"
          style={{ "--tilt": tilt } as React.CSSProperties}
          className="hero-hoverword-pop pointer-events-none absolute left-1/2 bottom-full mb-3 w-[164px] rounded-[9px] border border-[var(--color-line)] bg-[var(--color-card)] p-2.5 shadow-[0_14px_30px_rgba(36,38,32,0.18)] z-30 block text-left"
        >
          <span className="block text-[9px] uppercase tracking-[0.14em] text-[var(--color-accent-ink)] font-semibold">
            {cardTitle}
          </span>
          <span className="block text-[11px] font-medium text-[var(--color-ink)] mt-0.5 leading-snug">
            {cardSub}
          </span>
        </span>
      )}
    </span>
  );
}

interface HeroSectionProps {
  onJump: (selector: string) => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

export function HeroSection({
  onJump,
  theme,
  onToggleTheme,
}: HeroSectionProps) {
  const { data } = useAdminData();
  const [liftedId, setLiftedId] = useState<string | null>(null);
  const [hoveredPolaroidId, setHoveredPolaroidId] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const wordmarkTextRef = useRef<HTMLSpanElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const mountainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    const mountainEl = mountainRef.current;
    if (!heroEl || !mountainEl) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let rafId = 0;
    let pointerX = 0;
    let pointerY = 0;

    const clearSpotlight = () => {
      cancelAnimationFrame(rafId);
      rafId = 0;
      delete mountainEl.dataset.active;
    };

    const handleMove = (e: PointerEvent) => {
      if (reducedMotion.matches || e.pointerType === "touch") return;
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const rect = heroEl.getBoundingClientRect();
        mountainEl.style.setProperty("--mountain-x", `${pointerX - rect.left}px`);
        mountainEl.style.setProperty("--mountain-y", `${pointerY - rect.top}px`);
        mountainEl.dataset.active = "true";
      });
    };

    heroEl.addEventListener("pointermove", handleMove, { passive: true });
    heroEl.addEventListener("pointerenter", handleMove, { passive: true });
    heroEl.addEventListener("pointerleave", clearSpotlight);
    heroEl.addEventListener("pointercancel", clearSpotlight);
    window.addEventListener("blur", clearSpotlight);
    window.addEventListener("scroll", clearSpotlight, { passive: true });

    return () => {
      clearSpotlight();
      heroEl.removeEventListener("pointermove", handleMove);
      heroEl.removeEventListener("pointerenter", handleMove);
      heroEl.removeEventListener("pointerleave", clearSpotlight);
      heroEl.removeEventListener("pointercancel", clearSpotlight);
      window.removeEventListener("blur", clearSpotlight);
      window.removeEventListener("scroll", clearSpotlight);
    };
  }, []);

  useEffect(() => {
    const update = () => setIsMobile(window.innerWidth < 1024);
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const togglePolaroid = (id: string) => {
    setLiftedId((prev) => {
      const next = prev === id ? null : id;
      soundEngine.play(next ? "lift" : "drop");
      return next;
    });
  };

  const polaroidPositions = [
    { top: "12%", left: "0%", rot: -7 },
    { top: "0%", left: "31%", rot: 3 },
    { top: "14%", right: "0%", rot: -4.5 },
  ];

  return (
    <header
      ref={heroRef}
      id="hero"
      className="hero paper-grain relative overflow-hidden bg-[var(--color-paper)] text-[var(--color-ink)] flex flex-col px-6 sm:px-[5.5%]"
    >
      {/* Samay-matched cursor-revealed Hero alpine backdrop */}
      <div ref={mountainRef} className="hero-mountain" aria-hidden="true" />

      {/* Top Navigation matching samaymaurya.com (.hero-nav) + Dark/Light theme button */}
      <nav
        aria-label="Primary"
        className="hero-nav relative z-10 border-b border-[var(--color-line)] grid grid-cols-[1fr_auto] md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 py-[22px] text-[15px]"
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
              className="hero-nav-link min-h-[32px] inline-flex items-center hover:text-[var(--color-accent-ink)] transition-colors"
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
              className="hero-nav-link min-h-[32px] inline-flex items-center hover:text-[var(--color-accent-ink)] transition-colors"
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
              className="hero-nav-link group min-h-[32px] inline-flex items-center gap-1.5 hover:text-[var(--color-accent-ink)] transition-colors"
            >
              <span>resume</span>
              <DownloadIcon className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-y-0.5" />
            </a>
          </li>
        </ul>

        <div className="flex items-center justify-end gap-3 sm:gap-4 md:col-start-3">
          <button
            type="button"
            onClick={() => {
              soundEngine.play("tab");
              onToggleTheme();
            }}
            aria-pressed={theme === "dark"}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            data-testid="hero-theme-toggle"
            className="min-h-[30px] inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-[var(--color-line)] bg-[var(--color-paper-soft)]/60 text-[11px] font-medium uppercase tracking-[0.12em] text-[var(--color-ink)] hover:border-[var(--color-accent)] hover:text-[var(--color-accent-ink)] transition-colors cursor-pointer"
          >
            {theme === "dark" ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="w-3.5 h-3.5 text-[#e25531]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
              >
                <circle cx="8" cy="8" r="3" />
                <path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 16 16"
                className="w-3.5 h-3.5 text-[#b53c1f]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M13.5 9.8A5.5 5.5 0 0 1 6.2 2.5a5.6 5.6 0 1 0 7.3 7.3Z" />
              </svg>
            )}
            <span className="hidden sm:inline">
              {theme === "dark" ? "Light" : "Dark"}
            </span>
          </button>

          <a
            href={SOCIAL_LINKS.email}
            className="group min-h-[32px] inline-flex items-center gap-1 text-[15px] hover:text-[var(--color-accent-ink)] transition-colors whitespace-nowrap"
          >
            <span>say hey</span>
            <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          </a>
        </div>
      </nav>

      {/* Main Eyebrow + Hero Stage with Absolute Pinboard (.hero-eyebrow + .hero-stage) */}
      <div className="relative z-10 flex flex-col">
        <div className="pt-12 flex items-baseline justify-between gap-6 hero-enter">
            <p className="text-[12px] uppercase tracking-[1.7px] font-medium text-[var(--color-ink)] m-0">
              {data.site.eyebrow}
            </p>
        </div>

        <div className="hero-stage relative min-h-[360px] lg:min-h-[clamp(390px,30vw,510px)] pt-[22px] flex flex-col lg:block justify-between">
          {/* Left Hero Typography ("hey, I'm" + monumental "sumit." with hopping cat) */}
          <div className="relative z-[3] hero-enter">
            <div
              className="hero-intro-wrap relative inline-block cursor-pointer"
              onMouseEnter={() => soundEngine.play("preview")}
            >
              <p
                className="font-serif-editorial italic text-[var(--color-ink)] leading-none tracking-[-0.02em] m-0"
                style={{ fontSize: "clamp(54px, 5.6vw, 100px)" }}
              >
                {data.site.nameLead}
              </p>
              <svg
                aria-hidden="true"
                viewBox="0 0 220 18"
                preserveAspectRatio="none"
                className="hero-squiggle pointer-events-none absolute left-[0.1em] -bottom-[0.32em] w-[78%] h-auto text-[#e25531]"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              >
                <path d="M3 11c18-9 30 8 48 2s28-11 46-3 30 9 47 1 32-8 52 1 18 4 21 3" />
              </svg>
            </div>

            <h1
              className="hero-name relative z-[2] font-semibold text-[var(--color-ink)] select-none leading-[0.80] flex items-baseline w-max mt-[0.25em] -ml-[0.04em]"
              style={{
                fontSize: "clamp(120px, 16.5vw, 300px)",
                letterSpacing: "-0.035em",
              }}
            >
              <span className="relative inline-block">
                <span ref={wordmarkTextRef} className="inline-block">
                  {data.site.name}
                </span>
                <WordmarkCatLayer textRef={wordmarkTextRef} />
              </span>
              <button
                type="button"
                aria-label="Playful smiling period dot"
                onClick={() => {
                  soundEngine.play("preview");
                  onJump("#experience");
                }}
                onMouseEnter={() => soundEngine.play("tab")}
                className="hero-dot relative inline-flex items-center justify-center w-[0.155em] h-[0.155em] rounded-full bg-[#e25531] ml-[0.04em] border-0 p-0 cursor-pointer pointer-events-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-ink)]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 40 40"
                  fill="none"
                  stroke="var(--color-paper)"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  className="hero-dot-face w-full h-full"
                >
                  <circle cx="14" cy="16" r="1.8" fill="var(--color-paper)" stroke="none" />
                  <circle cx="26" cy="16" r="1.8" fill="var(--color-paper)" stroke="none" />
                  <path d="M12 24c2.6 4 13.4 4 16 0" />
                </svg>
              </button>
            </h1>
          </div>

          {/* Right Absolute Overlap Pinboard (.hero-pinboard matching samaymaurya.com) */}
          <div className="hero-pinboard z-[4] hero-enter hero-enter-delay-1 relative mt-10 lg:mt-0 lg:absolute lg:top-[14%] lg:right-0 w-full max-w-[460px] lg:max-w-none lg:w-[clamp(400px,33vw,580px)] lg:aspect-[1.7] mx-auto lg:mx-0 lg:flex-nowrap flex flex-col gap-4 items-center">
            {data.polaroids.map((photo, index) => {
              const isLifted = liftedId === photo.id;
              const isHovered = hoveredPolaroidId === photo.id;
              const pos = polaroidPositions[index] ?? polaroidPositions[0];

              return (
                <figure
                  key={photo.id}
                  onMouseEnter={() => setHoveredPolaroidId(photo.id)}
                  onMouseLeave={() => setHoveredPolaroidId(null)}
                  style={
                    isMobile
                      ? {
                          zIndex: isLifted ? 25 : isHovered ? 15 : index + 1,
                          transform: isLifted
                            ? "translateY(-22px) scale(1.14) rotate(0deg)"
                            : isHovered
                              ? `translateY(-8px) rotate(${pos.rot * 0.35}deg)`
                              : `rotate(${pos.rot}deg)`,
                          boxShadow: isLifted
                            ? "rgba(36, 38, 32, 0.24) 0px 28px 50px, rgba(36, 38, 32, 0.06) 0px 0px 0px 1px"
                            : "rgba(36, 38, 32, 0.12) 0px 12px 30px, rgba(36, 38, 32, 0.04) 0px 0px 0px 1px",
                        }
                      : {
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
                        }
                  }
                  className={`hero-polaroid relative lg:absolute w-[clamp(170px,13.5vw,238px)] bg-[#ffffff] p-[10px] pb-[14px] rounded-[2px] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]`}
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

            {/* Handwritten "that's me" + curved SVG arrow pointing to left portrait Polaroid */}
            <span
              aria-hidden="true"
              className="pointer-events-none hidden sm:inline-flex items-end gap-1.5 font-handwriting text-[clamp(20px,1.6vw,26px)] text-[var(--color-ink)] leading-none absolute -bottom-[11%] left-[12%] -rotate-4"
            >
              <svg
                viewBox="0 0 60 90"
                className="w-10 h-auto mb-2 text-[var(--color-ink)]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M52 86c-22-8-34-26-30-46 2-10 8-20 8-32" />
                <path d="M20 18l10-12 10 12" />
              </svg>
              <span>that&apos;s me</span>
            </span>
          </div>
        </div>

        {/* Mid Editorial Statement & Hoverable Keyword Popups (.hero-foot) */}
        <div className="hero-foot pt-[10px] pb-[36px] border-b border-[var(--color-line)] grid grid-cols-1 md:grid-cols-3 items-end gap-8 hero-enter hero-enter-delay-2">
          <div>
            <p className="font-medium text-[var(--color-ink)] tracking-[-0.02em] leading-[1.45] text-[clamp(20px,1.75vw,27px)] m-0">
              {data.site.statement}
              <br />
              I also like making them{" "}
              <span className="relative inline-block px-1">
                <em className="font-serif-editorial italic font-normal text-[1.15em]">
                  {data.site.statementWork}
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

          <div className="text-[15px] text-[var(--color-ink-dim)] leading-[1.5] max-w-[30ch]">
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
              cardTitle="SWASTIK, UP RADIO & PLANORA"
              cardSub="Production route billing, Cloudflare Workers audio & task workflows"
              tilt="3deg"
              onJump={onJump}
              target="#summit"
            />{" "}
            &amp;{" "}
            <HoverWord
              label="open source"
              cardTitle="ECSOC'26 · RANK #47"
              cardSub="98 merged pull requests across 14 repos · Score 3,097"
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
        <span className="text-[12px] uppercase tracking-[1.7px] text-[var(--color-ink-dim)] shrink-0">
          EXPERIENCES
        </span>

        <ul className="hero-orgs pb-10 sm:pb-0">
          {data.experiences.map((exp, idx) => (
            <li key={exp.name} className="hero-org">
              <ExperienceEmblem index={idx} />
              <div className="flex flex-col leading-tight">
                <span className="hero-org-name">{exp.name}</span>
                <span className="text-[11px] text-[var(--color-ink-dim)] mt-1 tracking-wide">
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
