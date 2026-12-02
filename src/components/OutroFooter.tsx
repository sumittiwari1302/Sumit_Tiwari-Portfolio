"use client";

import React from "react";
import { SOCIAL_LINKS } from "@/data/portfolio";
import { BlurLiftText } from "./BlurLiftText";
import { ArrowUpRightIcon } from "./GeometricIcons";

export function OutroFooter() {
  return (
    <footer className="paper-grain bg-[#f1f0eb] text-[#242620] border-t border-[#d3d3c8]">
      {/* Full Centered Blur-Lift Outro + K2 Mountain Sketch matching samaymaurya.com */}
      <div className="mx-auto max-w-[1440px] px-6 sm:px-16 lg:px-20 pt-24 sm:pt-32 pb-16 flex flex-col items-center text-center">
        <div className="max-w-4xl">
          <BlurLiftText
            text="that's all from my side. now back to shipping."
            italicWord="shipping"
            italicClassName="text-[#b53c1f]"
            className="font-semibold text-4xl sm:text-6xl lg:text-[84px] leading-[1.05] tracking-[-0.03em] text-[#242620]"
          />
        </div>

        {/* Fine Architectural K2 / Alpine Line Drawing + Elevation Spec */}
        <div className="mt-14 w-full max-w-[680px] flex flex-col items-center">
          <div className="w-full flex items-center justify-between text-[9.5px] uppercase tracking-[0.2em] text-[#6f7168] mb-2">
            <span>DEATH ZONE — ABOVE 8,000 M</span>
            <span>K2 · 8,611 M</span>
          </div>
          <svg
            aria-hidden="true"
            viewBox="0 0 680 120"
            className="w-full h-auto"
            fill="none"
          >
            <line
              x1="0"
              y1="38"
              x2="680"
              y2="38"
              stroke="#d3d3c8"
              strokeWidth="0.9"
              strokeDasharray="3 4"
            />
            <path
              d="M20 114 L120 76 L185 92 L270 36 L338 14 L415 58 L490 46 L575 88 L660 114"
              stroke="#6f7168"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M338 14 L322 44 M338 14 L356 48 M270 36 L256 62"
              stroke="#b53c1f"
              strokeWidth="1"
              strokeLinecap="round"
            />
            <circle cx="338" cy="14" r="3" fill="#e25531" className="ck-pulse" />
          </svg>
          <span className="font-serif-editorial italic text-sm text-[#6f7168] mt-1">
            someday, k2.
          </span>
        </div>
      </div>

      {/* Edge-to-Edge Horizontal Divider + Footer Row matching samaymaurya.com */}
      <div className="w-full border-t border-[#d3d3c8]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-16 lg:px-20 py-14 flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div>
            <h2 className="footer-title font-serif-editorial italic text-5xl sm:text-[72px] leading-none text-[#242620]">
              until next commit.
            </h2>
            <p className="text-sm text-[#6f7168] mt-4 max-w-md">
              Building clinical AI systems, reliable full-stack applications,
              and interactive interfaces from Pune, India.
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#experience"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#242620] text-[#f1f0eb] text-xs font-medium hover:bg-[#b53c1f] transition-colors"
              >
                <span>resume</span>
                <ArrowUpRightIcon />
              </a>
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#d3d3c8] text-xs font-medium text-[#242620] hover:border-[#242620] transition-colors"
              >
                <span>GitHub</span>
                <ArrowUpRightIcon />
              </a>
              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#d3d3c8] text-xs font-medium text-[#242620] hover:border-[#242620] transition-colors"
              >
                <span>LinkedIn</span>
                <ArrowUpRightIcon />
              </a>
            </div>

            <a
              href={SOCIAL_LINKS.email}
              className="font-serif-editorial italic text-2xl sm:text-3xl text-[#242620] underline underline-offset-4 decoration-[#d3d3c8] hover:decoration-[#b53c1f] hover:text-[#b53c1f] transition-colors"
            >
              sumittiwari1302@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Legal Baseline */}
      <div className="w-full border-t border-[#d3d3c8]">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-16 lg:px-20 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[#6f7168]">
          <span>© 2026 Sumit Tiwari · Pune, India</span>
          <span>B.Tech CS &amp; AI · Full-Stack &amp; Clinical AI</span>
        </div>
      </div>
    </footer>
  );
}
