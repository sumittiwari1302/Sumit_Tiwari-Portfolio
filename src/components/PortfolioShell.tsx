"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { soundEngine, SoundStyle } from "@/lib/sound";
import { Preloader } from "./Preloader";
import { PencilProgress } from "./PencilProgress";
import { HeaderNav } from "./HeaderNav";
import { HeroSection } from "./HeroSection";
import { IntroThreeStage } from "./IntroThreeStage";
import { FeaturedWorkRail } from "./FeaturedWorkRail";
import { SummitSnippetsSection } from "./SummitSnippetsSection";
import { AboutBrowserSection } from "./AboutBrowserSection";
import { DynamicExtendedSections } from "./DynamicExtendedSections";
import { OutroFooter } from "./OutroFooter";
import { useAdminData } from "@/context/AdminContext";

gsap.registerPlugin(ScrollTrigger);

export function PortfolioShell() {
  const { data, isAuthenticated } = useAdminData();
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsPreviewMode(
        new URLSearchParams(window.location.search).get("preview") === "1"
      );
    }
  }, []);

  useEffect(() => {
    if (data.theme?.accentColor) {
      document.documentElement.style.setProperty(
        "--color-accent",
        data.theme.accentColor
      );
    }
  }, [data.theme]);

  const lenisRef = useRef<Lenis | null>(null);
  const [preloaderExiting, setPreloaderExiting] = useState(false);
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [scrolledPastTop, setScrolledPastTop] = useState(false);
  const [isDarkZone, setIsDarkZone] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [volume, setVolume] = useState(75);
  const [soundStyle, setSoundStyle] = useState<SoundStyle>("Original");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const prefs = soundEngine.load();
    setSoundEnabled(prefs.enabled);
    setVolume(prefs.volume);
    setSoundStyle(prefs.style);

    try {
      const savedTheme = window.localStorage.getItem("sumit-portfolio-theme");
      if (savedTheme === "dark" || savedTheme === "light") {
        setTheme(savedTheme);
        document.documentElement.dataset.theme = savedTheme;
      } else {
        document.documentElement.dataset.theme = "light";
      }
    } catch {
      document.documentElement.dataset.theme = "light";
    }
  }, []);

  const handleToggleTheme = useCallback(() => {
    soundEngine.play("click");
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = next;
      try {
        window.localStorage.setItem("sumit-portfolio-theme", next);
      } catch {
        // Ignore storage errors
      }
      return next;
    });
  }, []);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  }, []);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lenis: Lenis | null = null;
    const onTick = (time: number) => {
      lenis?.raf(time * 1000);
    };

    if (!prefersReduced) {
      lenis = new Lenis({
        duration: 1.15,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
    }

    const updateTelemetry = () => {
      const nextScrolled = window.scrollY > 140;
      setScrolledPastTop((prev) => (prev === nextScrolled ? prev : nextScrolled));

      const midY = window.innerHeight * 0.45;
      const work = document.getElementById("work");
      const intro = document.querySelector<HTMLElement>("section.intro");
      const summitStage = document.querySelector<HTMLElement>(
        ".summit-arrival-stage",
      );

      let dark = false;
      if (work) {
        const r = work.getBoundingClientRect();
        if (r.top <= midY && r.bottom >= midY) dark = true;
      }
      if (!dark && intro) {
        const r = intro.getBoundingClientRect();
        const p = Math.max(
          0,
          Math.min(
            1,
            -r.top / Math.max(1, intro.offsetHeight - window.innerHeight),
          ),
        );
        if (r.top <= midY && r.bottom >= midY && p >= 0.8) dark = true;
      }
      if (!dark && summitStage) {
        const r = summitStage.getBoundingClientRect();
        const stage = Number.parseFloat(
          summitStage.style.getPropertyValue("--stage") || "0",
        );
        if (r.top <= midY && r.bottom >= midY && stage < 0.38) dark = true;
      }
      setIsDarkZone((prev) => (prev === dark ? prev : dark));
    };

    updateTelemetry();
    window.addEventListener("scroll", updateTelemetry, { passive: true });
    window.addEventListener("resize", updateTelemetry);

    const refreshId = window.setTimeout(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    }, 300);

    document.fonts?.ready.then(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    });

    return () => {
      window.clearTimeout(refreshId);
      window.removeEventListener("scroll", updateTelemetry);
      window.removeEventListener("resize", updateTelemetry);
      if (lenis) {
        gsap.ticker.remove(onTick);
        lenis.destroy();
        lenisRef.current = null;
      }
    };
  }, []);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    soundEngine.setEnabled(next);
    setSoundEnabled(next);
  };

  const handleChangeVolume = (v: number) => {
    soundEngine.setVolume(v);
    setVolume(v);
  };

  const handleChangeStyle = (s: SoundStyle) => {
    soundEngine.setStyle(s);
    setSoundStyle(s);
  };

  const handleJump = useCallback((selector: string) => {
    soundEngine.play("click");
    const target = document.querySelector<HTMLElement>(selector);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({ behavior: "auto" });
    }
  }, []);

  return (
    <div
      data-theme={theme}
      data-preloader-exiting={preloaderExiting ? "true" : "false"}
      data-preloader-done={preloaderDone ? "true" : "false"}
    >
      <a
        href="#main-content"
        className="visually-hidden fixed top-3 left-3 z-50 px-3 py-2 rounded-md bg-[var(--color-ink)] text-[var(--color-paper)] text-xs"
      >
        Skip to main content
      </a>

      <Preloader
        onStartExit={() => setPreloaderExiting(true)}
        onComplete={handlePreloaderComplete}
      />

      <PencilProgress isDark={isDarkZone || theme === "dark"} />

      <HeaderNav
        isDark={isDarkZone || theme === "dark"}
        scrolled={scrolledPastTop}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        soundEnabled={soundEnabled}
        volume={volume}
        soundStyle={soundStyle}
        onToggleSound={handleToggleSound}
        onChangeVolume={handleChangeVolume}
        onChangeStyle={handleChangeStyle}
        onPreviewSound={() => soundEngine.play("preview")}
      />

      <main id="main-content" tabIndex={-1}>
        <HeroSection
          onJump={handleJump}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />
        <IntroThreeStage onSkipToWork={() => handleJump("#work")} theme={theme} />
        <FeaturedWorkRail onSkipAhead={() => handleJump("#summit")} />
        <SummitSnippetsSection theme={theme} />
        <AboutBrowserSection />
        <DynamicExtendedSections />
      </main>

      {isPreviewMode && isAuthenticated && (
        <div className="fixed top-4 right-4 z-50 flex items-center gap-3 rounded-full bg-amber-500 text-black px-4 py-2 text-xs font-semibold shadow-lg">
          <span>Live Preview (Draft)</span>
          <a
            href="/cms"
            className="rounded-full bg-black text-white px-3 py-1 hover:opacity-85"
          >
            Back to CMS
          </a>
        </div>
      )}

      <OutroFooter />
    </div>
  );
}
