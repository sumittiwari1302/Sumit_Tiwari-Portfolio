# Sumit Tiwari — Personal Portfolio

An interactive editorial portfolio built with **Next.js 16**, **TypeScript**, **Tailwind CSS v4**, **Three.js / React Three Fiber**, **GSAP ScrollTrigger**, and **Lenis** smooth scroll. Designed around a warm dual-register aesthetic switching between parchment paper (`#f1f0eb`) and obsidian dark (`#141212`) with vermilion (`#e25531` / `#b53c1f`) accents.

## Features & Sections

- **Terracotta Blueprint Preloader** — Typographic `X-HEIGHT` / `BASELINE` / `DESCENDER` guides with animated grain (`texture-crawl`), progress counter, and smooth curtain exit.
- **Interactive Hero Stage** — Monumental `DM Sans` wordmark paired with `Instrument Serif` & `Caveat` handwritten details, continuous & hover-triggered jumping calico cat, interactive smiling period dot, hoverable keyword cards, stacked click-to-lift Polaroid pinboard, seamless alpine mountain backdrop, and `EXPERIENCES` strip.
- **360° 3D VR Headset Transition (`IntroThreeStage`)** — Scroll-choreographed 4-beat typography sharpen leading into an interactive sculpted Three.js / `@react-three/fiber` VR headset (`<Environment><Lightformer>` studio lighting) with an expanding obsidian lens iris portal (`data-progress-iris`).
- **01 / Featured Work Horizontal Rail** — Scroll-pinned horizontal track with 3D concave visor perspective curves, bordered discipline pills, 2:1 visual showcase stages (`Nirogi G-One AI`, `Swastik Cabs Platform`, `ECSoC'26 Open Source`, `PW LeapX Web Platform`), and a `More work` archive slide.
- **Sticky Mountain Summit & 02 / UI Snippets** — Cursor-tracked radial spotlight over a misty Himalayan summit, orange leader pins, category-filtered interactive UI showcase cards, and a native accessible `<dialog>` lightbox with keyboard navigation.
- **03 / About Me Chrome Explorer** — Authentic single-row dark Chrome window (`about me`, `work log`, `journeys`, `not UR type` synthesized playlist player, documentary 35mm `gallery`, and `+` search tab) with closable background tabs and desktop scroll-pinned progression.
- **Telemetry & Tactile Web Audio** — Fixed right-edge SVG pencil scroll-progress tracker (`PencilProgress`) switching ink polarity across dark/light sections, plus a Web Audio API sound synthesizer (`Original` / `Soft` / `Arcade` presets & volume control).
- **K2 Outro & Footer** — Word-by-word `BlurLiftText` reveal above an architectural `K2 · 8,611 M` elevation drawing and contact links.

## Folder Structure

```text
sumit-tiwari-portfolio/
├── DESIGN.md                        # Extracted palette, typography, radii & motion tokens
├── next.config.ts                   # Next.js configuration
├── postcss.config.js                # Tailwind CSS v4 PostCSS setup
├── package.json
├── public/
│   └── images/                      # Portraits, Polaroid film stills, mountain artwork & VR fallback
│       ├── gallery-desk.jpg
│       ├── gallery-hackathon.jpg
│       ├── hero-mountains.jpg
│       ├── polaroid-desk.jpg
│       ├── polaroid-hills.jpg
│       ├── sumit-portrait.jpg
│       ├── summit-mountains.jpg
│       └── vr-headset.png
└── src/
    ├── app/
    │   ├── favicon.ico
    │   ├── globals.css              # Design tokens, custom cursors, keyframe animations & layout rules
    │   ├── layout.tsx               # Google Fonts (DM Sans, Instrument Serif, Caveat) & metadata
    │   └── page.tsx                 # Root page entrypoint
    ├── components/
    │   ├── AboutBrowserSection.tsx  # Scroll-pinned multi-tab Chrome explorer
    │   ├── BlurLiftText.tsx         # Scroll-scrubbed word-by-word blur-lift reveal
    │   ├── FeaturedWorkRail.tsx     # Horizontal scroll rail & 2:1 showcase stages
    │   ├── GeometricIcons.tsx       # Crisp SVG UI & equalizer icons
    │   ├── HeaderNav.tsx            # Fixed floating sound controls & settings popover
    │   ├── HeroSection.tsx          # Editorial Hero, Polaroid pinboard, cat & Experiences bar
    │   ├── IntroThreeStage.tsx      # 4-beat scroll transition & iris zoom portal
    │   ├── OutroFooter.tsx          # Centered BlurLift outro, K2 line art & footer
    │   ├── PencilProgress.tsx       # Fixed SVG pencil scroll progress indicator
    │   ├── PortfolioShell.tsx       # Lenis + ScrollTrigger orchestration & dark-zone detection
    │   ├── Preloader.tsx            # Terracotta blueprint loader
    │   ├── SummitSnippetsSection.tsx# Mountain arrival spotlight, UI snippets & dialog modal
    │   └── VrHeadsetCanvas.tsx      # R3F sculpted VR headset & studio Lightformer rig
    ├── data/
    │   └── portfolio.ts             # Experiences, Featured Work, UI Snippets, Work Log & Links
    └── lib/
        └── sound.ts                 # Synthesized Web Audio feedback engine + localStorage prefs
```

## Tech Stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript 5
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`), custom CSS tokens
- **3D & Motion:** Three.js, `@react-three/fiber`, `@react-three/drei`, GSAP (`ScrollTrigger`), Lenis
- **Audio:** Zero-dependency Web Audio API synth engine (`src/lib/sound.ts`)

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Type-check & lint
npx tsc --noEmit && npm run lint

# Build for production
npx next build --webpack

# Start production server
npm run start -- --port 3005
```

Open [http://localhost:3005](http://localhost:3005) (or [http://localhost:3000](http://localhost:3000) in `dev`) to view the site.

## Contact

- **GitHub:** [github.com/sumittiwari1302](https://github.com/sumittiwari1302)
- **LinkedIn:** [linkedin.com/in/sumittiwari1302](https://www.linkedin.com/in/sumittiwari1302/)
- **Email:** sumittiwari1302@gmail.com
