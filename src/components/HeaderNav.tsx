"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { SoundStyle } from "@/lib/sound";
import { CloseIcon, SoundWaveIcon } from "./GeometricIcons";

interface SoundControlsProps {
  isDark: boolean;
  scrolled: boolean;
  theme: "light" | "dark";
  onToggleTheme: () => void;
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
  theme,
  onToggleTheme,
  soundEnabled,
  volume,
  soundStyle,
  onToggleSound,
  onChangeVolume,
  onChangeStyle,
  onPreviewSound,
}: SoundControlsProps) {
  const router = useRouter();
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <div className="fixed bottom-4 left-4 sm:bottom-5 sm:left-6 z-40 flex flex-col items-start gap-2">
      {settingsOpen && (
        <div
          role="dialog"
          aria-label="Sound settings"
          data-testid="sound-popover"
          className="w-[272px] rounded-xl border border-[var(--color-line)] bg-[var(--color-paper)] text-[var(--color-ink)] p-4 shadow-[0_18px_40px_rgba(36,38,32,0.22)]"
        >
          <div className="flex items-start justify-between gap-2 pb-3 border-b border-[var(--color-line)]">
            <div>
              <p className="font-serif-editorial italic text-lg leading-tight text-[var(--color-ink)]">
                Make it sound like you.
              </p>
              <p className="text-[11px] text-[var(--color-ink-dim)] mt-0.5">
                Saved for your next visit.
              </p>
            </div>
            <button
              type="button"
              aria-label="Close sound settings"
              onClick={() => setSettingsOpen(false)}
              className="p-1 text-[var(--color-ink-dim)] hover:text-[var(--color-ink)]"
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
                className="text-xs underline underline-offset-4 text-[var(--color-accent-ink)]"
              >
                {soundEnabled ? "Turn sound off" : "Turn sound on"}
              </button>
            </div>

            <label className="flex flex-col gap-1.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-medium">Volume</span>
                <span className="text-[var(--color-ink-dim)]">{volume}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={volume}
                onChange={(e) => onChangeVolume(Number(e.target.value))}
                className="w-full accent-[#e25531]"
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
                            ? "border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-paper)]"
                            : "border-[var(--color-line)] bg-[var(--color-paper-soft)] text-[var(--color-ink)] hover:border-[var(--color-ink)]"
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

          <div className="pt-2 border-t border-[var(--color-line)] flex items-center justify-between">
            <button
              type="button"
              onClick={onPreviewSound}
              className="text-xs font-medium text-[var(--color-accent-ink)] hover:underline"
            >
              Preview ↗
            </button>
            <button
              type="button"
              onClick={() => setSettingsOpen(false)}
              className="px-2.5 py-1 rounded-md border border-[var(--color-line)] text-[11px] font-medium hover:border-[var(--color-ink)]"
            >
              Done
            </button>
          </div>
        </div>
      )}

      {scrolled ? (
        <div className="flex items-center gap-1.5">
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

          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={theme === "dark"}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            data-testid="floating-theme-toggle"
            className={`w-10 h-10 rounded-full border backdrop-blur-md flex items-center justify-center shadow-sm transition-colors cursor-pointer ${
              isDark
                ? "bg-[#1b1918]/90 border-[#383432] text-[#f1f0eb] hover:border-[#e25531]"
                : "bg-[#f1f0eb]/90 border-[#d3d3c8] text-[#242620] hover:border-[#242620]"
            }`}
          >
            {theme === "dark" ? (
              <svg aria-hidden="true" viewBox="0 0 16 16" className="w-4 h-4 text-[#e25531]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
                <circle cx="8" cy="8" r="3" />
                <path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 16 16" className="w-4 h-4 text-[#242620]" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13.5 9.8A5.5 5.5 0 0 1 6.2 2.5a5.6 5.6 0 1 0 7.3 7.3Z" />
              </svg>
            )}
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onToggleSound}
            aria-pressed={soundEnabled}
            data-testid="sound-toggle"
            className="inline-flex items-center gap-2 h-[30px] px-3 rounded-full border border-[var(--color-line)] bg-[var(--color-paper)]/90 backdrop-blur-sm text-[var(--color-ink)] text-[10px] font-medium tracking-wider uppercase hover:border-[var(--color-ink)] transition-colors"
          >
            <span className={soundEnabled ? "text-[#e25531]" : "text-[var(--color-ink-dim)]"}>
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
            className="w-[30px] h-[30px] rounded-full border border-[var(--color-line)] bg-[var(--color-paper)] text-[var(--color-ink-dim)] hover:text-[var(--color-ink)] hover:border-[var(--color-ink)] flex items-center justify-center transition-colors"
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

          <button
            type="button"
            onClick={onToggleTheme}
            aria-pressed={theme === "dark"}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            data-testid="bottom-theme-toggle"
            className="inline-flex items-center gap-1.5 h-[30px] px-3 rounded-full border border-[var(--color-line)] bg-[var(--color-paper)]/90 backdrop-blur-sm text-[var(--color-ink)] text-[10px] font-medium tracking-wider uppercase hover:border-[var(--color-accent)] transition-colors cursor-pointer"
          >
            {theme === "dark" ? (
              <>
                <svg aria-hidden="true" viewBox="0 0 16 16" className="w-3 h-3 text-[#e25531]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                  <circle cx="8" cy="8" r="2.8" />
                  <path d="M8 1.6v1.4M8 13v1.4M1.6 8H3M13 8h1.4M3.5 3.5l1 1M11.5 11.5l1 1M12.5 3.5l-1 1M4.5 11.5l-1 1" />
                </svg>
                <span>LIGHT</span>
              </>
            ) : (
              <>
                <svg aria-hidden="true" viewBox="0 0 16 16" className="w-3 h-3 text-[#b53c1f]" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13.5 9.8A5.5 5.5 0 0 1 6.2 2.5a5.6 5.6 0 1 0 7.3 7.3Z" />
                </svg>
                <span>DARK</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => router.push("/cms")}
            className="w-[30px] h-[30px] rounded-full border border-[var(--color-line)] bg-[var(--color-paper)] text-[var(--color-ink-dim)] hover:text-[#e25531] hover:border-[#e25531] flex items-center justify-center transition-colors"
            aria-label="Open admin CMS"
          >
            <svg aria-hidden="true" viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="1" y="1" width="14" height="14" rx="2" ry="2" />
              <path d="M7 11H3M3 11V9M11 11H15M15 11V9" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
