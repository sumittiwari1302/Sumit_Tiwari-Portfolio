"use client";

import React, { useEffect, useRef } from "react";

interface PencilProgressProps {
  isDark: boolean;
}

export function PencilProgress({ isDark }: PencilProgressProps) {
  const asideRef = useRef<HTMLElement>(null);
  const drawnLineRef = useRef<SVGLineElement>(null);
  const remainLineRef = useRef<SVGLineElement>(null);
  const pencilBodyRef = useRef<SVGGElement>(null);
  const percentTextRef = useRef<SVGTextElement>(null);
  const checkMarkRef = useRef<SVGPathElement>(null);
  const progressbarRef = useRef<HTMLDivElement>(null);

  const ink = isDark ? "#f1f0eb" : "#242620";
  const guide = isDark ? "#7e7c74" : "#b8b6aa";
  const paper = isDark ? "#141212" : "#f1f0eb";
  const mark = isDark ? "#e25531" : "#b53c1f";

  useEffect(() => {
    const trackHeight = 180;

    const update = () => {
      const doc = document.documentElement;
      const scrollable = Math.max(1, doc.scrollHeight - window.innerHeight);
      const clamped = Math.max(0, Math.min(1, window.scrollY / scrollable));
      const percent = Math.round(clamped * 100);
      const tipY = 18 + clamped * (trackHeight - 28);

      asideRef.current?.style.setProperty(
        "--pencil-progress",
        clamped.toFixed(4),
      );
      if (drawnLineRef.current) {
        drawnLineRef.current.setAttribute("y2", tipY.toFixed(2));
      }
      if (remainLineRef.current) {
        remainLineRef.current.setAttribute("y1", tipY.toFixed(2));
      }
      if (pencilBodyRef.current) {
        pencilBodyRef.current.setAttribute(
          "transform",
          `translate(0, ${(tipY - 18).toFixed(2)})`,
        );
      }
      if (percentTextRef.current) {
        percentTextRef.current.textContent = `${percent}%`;
      }
      if (checkMarkRef.current) {
        checkMarkRef.current.style.opacity = percent >= 99 ? "1" : "0";
      }
      if (progressbarRef.current) {
        progressbarRef.current.setAttribute("aria-valuenow", String(percent));
      }
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <aside
      ref={asideRef}
      aria-label="Reading progress pencil"
      data-dark={isDark ? "true" : "false"}
      data-testid="pencil-progress"
      style={
        {
          "--pencil-ink": ink,
          "--pencil-guide": guide,
          "--pencil-paper": paper,
          "--pencil-mark": mark,
          right: "15px",
          width: "28px",
          height: "221px",
        } as React.CSSProperties
      }
      className="pencil-progress fixed top-1/2 -translate-y-1/2 z-40 pointer-events-none select-none hidden sm:flex items-center justify-center transition-colors duration-300"
    >
      <div
        ref={progressbarRef}
        role="progressbar"
        aria-label="Scroll progress"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={0}
        className="w-full h-full flex items-center justify-center"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 28 221"
          className="w-full h-full overflow-visible"
          fill="none"
        >
          <line
            ref={drawnLineRef}
            x1="14"
            y1="18"
            x2="14"
            y2="18"
            stroke={mark}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <line
            ref={remainLineRef}
            x1="14"
            y1="18"
            x2="14"
            y2="180"
            stroke={guide}
            strokeWidth="1"
            strokeDasharray="2 3"
          />
          {[18, 58, 98, 138, 178].map((y) => (
            <line
              key={y}
              x1="19"
              y1={y}
              x2="24"
              y2={y}
              stroke={guide}
              strokeWidth="1"
            />
          ))}

          <g ref={pencilBodyRef} transform="translate(0, 0)">
            <rect
              x="10.5"
              y="0"
              width="7"
              height="4"
              rx="1"
              fill={mark}
              stroke={ink}
              strokeWidth="0.9"
            />
            <rect
              x="10.5"
              y="4"
              width="7"
              height="3.5"
              fill={guide}
              stroke={ink}
              strokeWidth="0.9"
            />
            <rect
              x="10.5"
              y="7.5"
              width="7"
              height="16"
              fill={paper}
              stroke={ink}
              strokeWidth="1"
            />
            <line
              x1="14"
              y1="8"
              x2="14"
              y2="23"
              stroke={guide}
              strokeWidth="0.7"
            />
            <polygon
              points="10.5,23.5 17.5,23.5 14,31"
              fill={paper}
              stroke={ink}
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <polygon points="12.8,28.2 15.2,28.2 14,31" fill={mark} />
          </g>

          <text
            ref={percentTextRef}
            x="14"
            y="206"
            textAnchor="middle"
            fill={ink}
            fontSize="8.5"
            fontFamily="monospace"
          >
            0%
          </text>
          <path
            ref={checkMarkRef}
            d="M10.5 215 L13 217.5 L18 212"
            stroke={mark}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ opacity: 0, transition: "opacity 200ms ease" }}
          />
        </svg>
      </div>
    </aside>
  );
}
