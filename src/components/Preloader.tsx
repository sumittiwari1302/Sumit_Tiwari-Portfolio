"use client";

import React, { useEffect, useState } from "react";

interface PreloaderProps {
  onStartExit?: () => void;
  onComplete: () => void;
}

export function Preloader({ onStartExit, onComplete }: PreloaderProps) {
  const [progress, setProgress] = useState(0);
  const [exiting, setExiting] = useState(false);
  const [unmounted, setUnmounted] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setProgress(100);
      setExiting(true);
      const t = window.setTimeout(() => {
        setUnmounted(true);
        onComplete();
      }, 100);
      return () => window.clearTimeout(t);
    }

    let assetsReady = false;
    const img = new window.Image();
    img.src = "/images/vr-headset.png";

    Promise.all([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise<void>((resolve) => {
        if (img.complete) resolve();
        else {
          img.onload = () => resolve();
          img.onerror = () => resolve();
        }
      }),
    ]).then(() => {
      assetsReady = true;
    });

    let rafId = 0;
    const startTime = performance.now();
    const minDuration = 1050;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const baseTarget = Math.min(92, (elapsed / minDuration) * 92);
      const canFinish = (assetsReady && elapsed > 850) || elapsed > 1450;

      setProgress((prev) => {
        if (canFinish) {
          const next = Math.min(100, prev + Math.max(4, (100 - prev) * 0.25));
          return next >= 99.4 ? 100 : next;
        }
        return Math.max(prev, baseTarget);
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [onComplete]);

  useEffect(() => {
    if (progress < 100) return;
    const t1 = window.setTimeout(() => {
      setExiting(true);
      onStartExit?.();
    }, 180);
    const t2 = window.setTimeout(() => {
      setUnmounted(true);
      onComplete();
    }, 700);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [progress >= 100]);

  if (unmounted) return null;

  const pct = Math.round(progress);
  const padded = String(pct).padStart(3, "0");

  return (
    <div
      data-testid="preloader"
      aria-live="polite"
      className={`fixed inset-0 z-50 bg-[#c95233] text-white flex flex-col justify-between px-6 py-7 sm:px-12 sm:py-9 overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
        exiting ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[10%] paper-grain loader-texture opacity-75"
      />
      {/* Top Corners */}
      <div className="flex items-start justify-between text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/80">
        <div>
          <div className="font-semibold text-white">SUMIT TIWARI</div>
          <div>FROM PUNE TO PRODUCTION</div>
        </div>
        <div className="text-right">
          <div className="font-semibold text-white">VISITOR NO. 01</div>
          <div>GLAD YOU DROPPED BY</div>
        </div>
      </div>

      {/* Center Typographic Construction Blueprint: sumit. */}
      <div className="my-auto flex items-center justify-center relative">
        <div className="relative w-full max-w-[920px] py-10 flex items-center justify-center">
          {/* Horizontal Construction Lines */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[23%] border-t border-white/25"
          >
            <span className="text-[8px] uppercase tracking-widest text-white/60 block -mt-3.5 pl-2">
              X-HEIGHT
            </span>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[71%] border-t border-white/30"
          >
            <span className="text-[8px] uppercase tracking-widest text-white/60 block -mt-3.5 pl-2">
              BASELINE
            </span>
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-[85%] border-t border-white/20"
          >
            <span className="text-[8px] uppercase tracking-widest text-white/50 block -mt-3.5 pl-2">
              DESCENDER
            </span>
          </div>

          {/* Diagonal & Vertical Construction Guides */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 260"
            className="pointer-events-none absolute inset-0 w-full h-full opacity-30"
            fill="none"
          >
            <line x1="250" y1="20" x2="250" y2="240" stroke="#ffffff" strokeWidth="0.8" />
            <line x1="590" y1="20" x2="590" y2="240" stroke="#ffffff" strokeWidth="0.8" />
            <line x1="220" y1="230" x2="360" y2="30" stroke="#ffffff" strokeWidth="0.8" />
            <circle cx="660" cy="160" r="34" stroke="#ffffff" strokeWidth="0.8" />
          </svg>

          {/* Wordmark + Outlined Stroke Fill + Ringed Dark Period */}
          <div className="relative select-none font-semibold tracking-[-0.04em] leading-none text-[84px] sm:text-[148px] md:text-[180px] flex items-baseline">
            <div className="relative">
              <span
                aria-hidden="true"
                className="text-transparent"
                style={{ WebkitTextStroke: "1.2px rgba(255,255,255,0.42)" }}
              >
                sumit
              </span>
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 overflow-hidden text-white whitespace-nowrap transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              >
                sumit
              </span>
            </div>

            <span className="relative inline-flex items-center justify-center ml-1.5">
              <span
                aria-hidden="true"
                className="block w-[0.22em] h-[0.22em] rounded-full bg-[#1a1816] ring-1 ring-white/40 ring-offset-4 ring-offset-[#c95233] transition-transform duration-300"
                style={{ transform: pct >= 95 ? "scale(1)" : "scale(0.65)" }}
              />
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Corners */}
      <div className="flex items-end justify-between">
        <div
          data-testid="preloader-counter"
          className="text-5xl sm:text-7xl font-normal tracking-tight tabular-nums leading-none"
        >
          {padded}%
        </div>
        <div className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-white/80 text-right">
          AI SYSTEMS &amp; FULL-STACK ENGINEER
        </div>
      </div>
    </div>
  );
}
