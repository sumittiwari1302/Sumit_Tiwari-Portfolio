# Design System — Samay Maurya (Adapted for Sumit Tiwari)

## 1. Context & Mission
Implementation-ready, token-driven editorial portfolio design system matching the exact visual hierarchy, dual-register surfaces, typography, shadows, radii, and motion timings of `samaymaurya.com`, adapted authentically for Sumit Tiwari.

## 2. Exact Extracted Foundations & Semantic Tokens

### Typography
- `--font-primary`: `DM Sans, system-ui, sans-serif`
- `--font-serif`: `Instrument Serif, Georgia, serif`
- `--font-hand`: `Caveat, cursive`
- Base: `16px`, weight `400`, line-height `24.8px` (`1.55`)
- Scale: `9px` (`xs`), `11px` (`sm`), `12px` (`md`), `13px` (`lg`), `13.5px` (`xl`), `14px` (`2xl`), `15px` (`3xl`), `16px` (`4xl`), plus monumental display `clamp(120px, 16.5vw, 300px)` (`-0.035em` tracking, `0.8` line-height)

### Color Registers
- **Light Paper Register:**
  - `--color-paper`: `#f1f0eb`
  - `--color-ink`: `#242620` (`color.text.secondary`)
  - `--color-ink-dim`: `#6f7168` (`color.text.tertiary`)
  - `--color-line`: `#d3d3c8`
  - `--color-accent-ink`: `#b53c1f`
- **Dark Void Register (`.dark-register`):**
  - `--color-void`: `#141212`
  - `--color-surface-base`: `#000000`
  - `--color-surface-strong`: `#1f1f1f`
  - `--color-void-line`: `#2a2a2a`
  - `--color-text-primary`: `#ffffff`
  - `--color-text-inverse`: `#bdc1c6`
  - `--color-accent`: `#e25531`

### Spacing, Radii, Shadows & Motion
- **Spacing Scale:** `2px`, `4px`, `5px`, `5.6px`, `6px`, `10px`, `11px`, `13px`
- **Border Radii:** `6px` (`xs`), `7.2px` (`sm`), `9px` (`md`), `14.4px` (`lg`), `45px` (`xl`), `50px` (`2xl`), `999px` (`pill`)
- **Shadows:**
  - `--shadow-1`: `rgba(255, 255, 255, 0.08) 0px 0px 0px 1px`
  - `--shadow-2`: `rgb(211, 211, 200) 0px 1px 0px 0px, rgba(36, 38, 32, 0.06) 0px 4px 10px 0px`
  - `--shadow-3`: `rgba(36, 38, 32, 0.12) 0px 12px 30px 0px, rgba(36, 38, 32, 0.04) 0px 0px 0px 1px`
  - `--shadow-4`: `rgba(36, 38, 32, 0.65) 0px 14px 30px -18px`
- **Motion Durations:** `150ms`, `160ms`, `180ms`, `200ms`, `240ms`, `280ms`, `300ms`, `420ms`

## 3. Accessibility & Quality Rules
- Target: WCAG 2.2 AA with keyboard-first navigation (`Tab`, arrow keys on `tablist`, `Escape` on native `<dialog>`).
- Explicit `:focus-visible` rings (`2.5px solid`, `3px` offset) in both light and dark registers.
- `@media (prefers-reduced-motion: reduce)` preserves final visible states (`opacity: 1`, `filter: none`, `transform: none`).
