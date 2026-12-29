import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX, SlidersHorizontal, Accessibility, ChevronUp } from "lucide-react";
import { CHAPTERS } from "../data/content.js";
import { useExperience } from "../context/ExperienceContext.jsx";

/** Sound / reduced-motion / customize controls, always reachable. */
export function FloatingControls({ onOpenCustomize }) {
  const { entered, soundOn, toggleSound, reducedMotion, setMotionOverride } = useExperience();
  return (
    <div className={`fixed z-[80] flex items-center gap-2 transition-opacity duration-700 ${entered ? "opacity-100" : "opacity-90"} top-4 right-4 md:top-6 md:right-6`}>
      <button
        type="button"
        onClick={toggleSound}
        className="btn-ghost !p-2.5"
        title={soundOn ? "Mute ambient forest sounds" : "Play ambient forest sounds"}
        aria-label={soundOn ? "Mute ambient forest sounds" : "Play ambient forest sounds"}
      >
        {soundOn ? <Volume2 className="w-4 h-4 text-gold" /> : <VolumeX className="w-4 h-4" />}
        <span className="hidden md:inline text-[0.65rem]">{soundOn ? "Sound on" : "Sound off"}</span>
      </button>
      <button
        type="button"
        onClick={() => setMotionOverride(!reducedMotion)}
        className="btn-ghost !p-2.5"
        title={reducedMotion ? "Enable full motion" : "Reduce motion"}
        aria-label={reducedMotion ? "Enable full motion" : "Reduce motion"}
      >
        <Accessibility className={`w-4 h-4 ${reducedMotion ? "text-gold" : ""}`} />
      </button>
      {entered && (
        <button
          type="button"
          onClick={onOpenCustomize}
          className="btn-ghost !p-2.5"
          title="Edit messages & upload photographs"
          aria-label="Edit messages and upload photographs"
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span className="hidden md:inline text-[0.65rem]">Customize</span>
        </button>
      )}
    </div>
  );
}

/** Chapter navigation rail (desktop) & minimal bottom pill (mobile). */
export function SectionNav() {
  const { entered, scrollTo, isMobile } = useExperience();
  const [active, setActive] = useState("countdown");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!entered) return;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const intersecting = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) intersecting.set(e.target.id, e.intersectionRatio);
          else intersecting.delete(e.target.id);
        });
        const top = [...intersecting.entries()].sort((a, b) => b[1] - a[1])[0];
        if (top) setActive(top[0]);
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0, 0.1, 0.25, 0.5] }
    );

    // The prologue exits with a cinematic transition before the chapters mount,
    // so wait for the chapter nodes before attaching observers.
    let attachTimer = 0;
    const attach = () => {
      const nodes = CHAPTERS.slice(1).map(({ id }) => document.getElementById(id)).filter(Boolean);
      if (nodes.length > 0) {
        nodes.forEach((el) => observer.observe(el));
      } else {
        attachTimer = setTimeout(attach, 120);
      }
    };
    attach();

    return () => {
      window.removeEventListener("scroll", onScroll);
      clearTimeout(attachTimer);
      observer.disconnect();
    };
  }, [entered]);

  if (!entered) return null;

  const current = CHAPTERS.find((c) => c.id === active) || CHAPTERS[1];

  return (
    <>
      {/* Top progress hairline */}
      <motion.div
        className="fixed top-0 left-0 h-[2px] z-[85] bg-gradient-to-r from-emerald-light via-gold to-gold-pale"
        style={{ width: `${progress * 100}%` }}
      />

      {!isMobile ? (
        <nav
          aria-label="Chapters"
          className="fixed left-5 md:left-7 top-1/2 -translate-y-1/2 z-[80] hidden md:flex flex-col items-start gap-3.5"
        >
          {CHAPTERS.slice(1).map((ch) => {
            const isActive = active === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => scrollTo(ch.id)}
                className="group flex items-center gap-3 text-left"
                aria-label={`Go to ${ch.label}`}
              >
                <span
                  className={`block rounded-full transition-all duration-300 ${
                    isActive ? "w-2.5 h-2.5 bg-gold shadow-[0_0_12px_#e7c988]" : "w-1.5 h-1.5 bg-ivory/30 group-hover:bg-gold/80"
                  }`}
                />
                <span
                  className={`text-[0.62rem] tracking-[0.22em] uppercase transition-all duration-300 ${
                    isActive ? "text-gold opacity-100 translate-x-0" : "text-ivory/45 opacity-0 -translate-x-2 group-hover:opacity-80 group-hover:translate-x-0"
                  }`}
                >
                  {ch.num} {ch.label}
                </span>
              </button>
            );
          })}
        </nav>
      ) : (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-[80] flex items-center gap-2 px-3 py-2 rounded-full glass-soft max-w-[92vw]">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {CHAPTERS.slice(1).map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => scrollTo(ch.id)}
                aria-label={`Go to ${ch.label}`}
                className={`w-2 h-2 rounded-full transition-all shrink-0 ${active === ch.id ? "bg-gold scale-125 shadow-[0_0_8px_#e7c988]" : "bg-ivory/30"}`}
              />
            ))}
          </div>
          <span className="text-[0.6rem] uppercase tracking-[0.16em] text-gold/85 pl-1 border-l border-gold/25 whitespace-nowrap">
            {current.label}
          </span>
        </div>
      )}

      {/* Back-to-top button */}
      {progress > 0.12 && !isMobile && (
        <button
          type="button"
          onClick={() => scrollTo("countdown")}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-[80] btn-ghost !p-3 rounded-full"
        >
          <ChevronUp className="w-4 h-4 text-gold" />
        </button>
      )}
    </>
  );
}
