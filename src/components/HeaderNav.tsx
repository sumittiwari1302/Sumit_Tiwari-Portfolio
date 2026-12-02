"use client";

import React, { useState } from "react";
import { SoundStyle } from "@/lib/sound";
import { CloseIcon, SoundWaveIcon } from "./GeometricIcons";

interface SoundControlsProps {
  isDark: boolean;
  scrolled: boolean;
  soundEnabled: boolean;
  volume: number;
  soundStyle: SoundStyle;
  onToggleSound: () => void;
  onChangeVolume: (v: number) => void;
  onChangeStyle: (s: SoundStyle) => void;
  onPreviewSound: () => void;
}

export function HeaderNav({
  isDark,
  scrolled,
  soundEnabled,
  volume,
  soundStyle,
  onToggleSound,
  onChangeVolume,
  onChangeStyle,
  onPreviewSound,
}: SoundControlsProps) {
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-5 sm:left-6 z-40 flex flex-col items-start gap-2">
      {settingsOpen && (
        <div
          role="dialog"
          aria-label="Sound settings"
          data-testid="sound-popover"
          className="w-[272px] rounded-xl border border-[#d3d3c8] bg-[#f1f0eb] text-[#242620] p-4 shadow-[0_18px_40px_rgba(36,38,32,0.18)]"
        >
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#d3d3c8]">
            <div>
              <p className="font-serif-editorial italic text-lg leading-tight text-[#242620]">
                Make it sound like you.
              </p>
              <p className="text-[11px] text-[#6f7168] mt-0.5">
                Saved for your next visit.
              </p>
            </div>
            <button
              type="button"
              aria-label="Close sound settings"
              onClick={() => setSettingsOpen(false)}
              className="p-1 text-[#6f7168] hover:text-[#242620]"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="py-3 flex flex-col gap-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium">Audio</span>
              <button
                type="button"
                onClick={onToggleSound}
                className="text-xs underline underline-offset-4 text-[#b53c1f]"
              >
                {soundEnabled ? "Turn sound off" : "Turn sound on"}
              </button>
            </div>

            <label className="flex flex-col gap-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-medium">Volume</span>
                <span className="text-[#6f7168]">{volume}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={volume}
                onChange={(e) => onChangeVolume(Number(e.target.value))}
                className="w-full accent-[#b53c1f]"
              />
            </label>

            <fieldset className="flex flex-col gap-1.5">
              <legend className="text-xs font-medium mb-1">Effect style</legend>
              <div className="grid grid-cols-3 gap-1.5">
                {(["Original", "Soft", "Arcade"] as SoundStyle[]).map(
                  (style) => {
                    const active = soundStyle === style;
                    return (
                      <label
                        key={style}
                        className={`text-center py-1.5 rounded-md border text-[11px] font-medium cursor-pointer transition-colors ${
                          active
                            ? "border-[#242620] bg-[#242620] text-[#f1f0eb]"
                            : "border-[#d3d3c8] bg-white/60 text-[#242620] hover:border-[#242620]"
                        }`}
                      >
                        <input
                          type="radio"
                          name="sound-style"
                          value={style}
                          checked={active}
                          onChange={() => onChangeStyle(style)}
                          className="sr-only"
                        />
                        {style}
                      </label>
                    );
                  },
                )}
              </div>
            </fieldset>
          </div>

          <div className="pt-2 border-t border-[#d3d3c8] flex items-center justify-between">
            <button
              type="button"
              onClick={onPreviewSound}
              className="text-xs font-medium text-[#b53c1f] hover:underline"
            >
              Preview ↗
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              className="px-2.5 py-1 rounded-md border border-[#d3d3c8] text-[11px] font-medium hover:border-[#242620]"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {scrolled ? (
        <button
          type="button"
          onClick={() => setSettingsOpen((prev) => !prev)}
          data-testid="sound-collapsed-pill"
          aria-label="Open sound controls"
          className={`w-10 h-10 rounded-full border backdrop-blur-md flex items-center justify-center shadow-sm transition-colors ${
            isDark
              ? "bg-[#1b1918]/90 border-[#383432] text-[#e25531] hover:border-[#e25531]"
              : "bg-[#f1f0eb]/90 border-[#d3d3c8] text-[#e25531] hover:border-[#242620]"
          }`}
        >
          <SoundWaveIcon enabled={soundEnabled} />
        </button>
      ) : (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            data-testid="sound-toggle"
            className="inline-flex items-center gap-2 h-[30px] px-3 rounded-full border border-[#d3d3c8] bg-[#f1f0eb]/90 backdrop-blur-sm text-[#242620] text-[10px] font-medium tracking-wider uppercase hover:border-[#242620] transition-colors"
          >
            <span className={soundEnabled ? "text-[#e25531]" : "text-[#6f7168]"}>
              <SoundWaveIcon enabled={soundEnabled} />
            </span>
            <span>{soundEnabled ? "SOUND ON" : "SOUND OFF"}</span>
          </button>

          <button
            type="button"
            aria-expanded={settingsOpen}
            aria-label="Customize sound"
            data-testid="customize-sound-btn"
            onClick={() => setSettingsOpen((prev) => !prev)}
            className="w-[30px] h-[30px] rounded-full border border-[#d3d3c8] bg-[#f1f0eb] text-[#6f7168] hover:text-[#242620] hover:border-[#242620] flex items-center justify-center transition-colors"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              className="w-3.5 h-3.5"
              fill="none"
            >
              <circle cx="8" cy="8" r="2.2" stroke="currentColor" strokeWidth="1.3" />
              <path
                d="M8 1.5V3M8 13V14.5M1.5 8H3M13 8H14.5M3.4 3.4L4.5 4.5M11.5 11.5L12.6 12.6M12.6 3.4L11.5 4.5M4.5 11.5L3.4 12.6"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
