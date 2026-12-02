"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface BlurLiftTextProps {
  text: string;
  italicWord?: string;
  italicClassName?: string;
  className?: string;
}

export function BlurLiftText({
  text,
  italicWord,
  italicClassName = "text-[#b53c1f]",
  className = "",
}: BlurLiftTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const words = text.split(" ");

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReduced) {
      wordRefs.current.forEach((span) => {
        if (!span) return;
        span.style.opacity = "1";
        span.style.filter = "none";
        span.style.transform = "none";
      });
      return;
    }

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: "top 92%",
      end: "top 62%",
      refreshPriority: -1,
      scrub: true,
      onUpdate: (self) => {
        const progress = self.progress;
        const count = Math.max(1, wordRefs.current.length);
        wordRefs.current.forEach((span, idx) => {
          if (!span) return;
          const start = (idx / count) * 0.65;
          const local = Math.max(0, Math.min(1, (progress - start) / 0.35));
          const opacity = 0.12 + local * 0.88;
          const blur = (1 - local) * 5;
          const translateY = (1 - local) * 0.16;

          span.style.opacity = opacity.toFixed(3);
          span.style.filter =
            blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none";
          span.style.transform =
            translateY > 0.002
              ? `translateY(${translateY.toFixed(3)}em)`
              : "none";
        });
      },
    });

    return () => {
      trigger.kill();
    };
  }, [words.length]);

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,]/g, "");
        const isItalic =
          italicWord && clean.toLowerCase() === italicWord.toLowerCase();

        return (
          <React.Fragment key={`${word}-${idx}`}>
            <span
              ref={(node) => {
                wordRefs.current[idx] = node;
              }}
              style={{
                opacity: 0.12,
                filter: "blur(5px)",
                transform: "translateY(0.16em)",
              }}
              className={`blur-lift-word ${
                isItalic ? `font-serif-editorial italic ${italicClassName}` : ""
              }`}
            >
              {word}
            </span>
            {idx < words.length - 1 ? " " : ""}
          </React.Fragment>
        );
      })}
    </p>
  );
}
