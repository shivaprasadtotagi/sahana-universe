import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX, Sparkles } from "lucide-react";
import { GoldenButterfly, ForestSilhouette, FernFrond } from "./Art.jsx";
import { useExperience } from "../context/ExperienceContext.jsx";

/** Magical prologue: midnight forest, storytelling lines, and the guiding butterfly. */
export default function OpeningScreen() {
  const { content, reducedMotion, soundOn, toggleSound, enterUniverse } = useExperience();
  const [butterflyDone, setButterflyDone] = useState(reducedMotion);
  const [line, setLine] = useState(0);

  useEffect(() => {
    if (reducedMotion) {
      setLine(3);
      setButterflyDone(true);
      return;
    }
    const t1 = setTimeout(() => setLine(1), 900);
    const t2 = setTimeout(() => setLine(2), 2400);
    const t3 = setTimeout(() => setLine(3), 4100);
    const t4 = setTimeout(() => setButterflyDone(true), 4600);
    return () => [t1, t2, t3, t4].forEach(clearTimeout);
  }, [reducedMotion]);

  const lines = [content.opening.line1, content.opening.line2, content.opening.line3];

  return (
    <section
      id="opening"
      className="relative min-h-[100svh] w-full overflow-hidden flex flex-col items-center justify-center px-6 text-center"
      style={{ background: "radial-gradient(ellipse at 50% 28%, #0c3440 0%, #071c27 45%, #030b16 100%)" }}
    >
      {/* Moon & halo */}
      <div className="absolute top-[2.5%] left-1/2 -translate-x-1/2 pointer-events-none">
        <div className="w-28 h-28 md:w-40 md:h-40 rounded-full bg-gold/10 blur-3xl animate-pulse-glow" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-ivory/95 via-gold-pale/75 to-gold/35 shadow-[0_0_70px_rgba(249,235,203,0.5)]" />
        </div>
      </div>

      {/* Parallax-ish forest layers */}
      <motion.div
        className="absolute inset-x-0 bottom-[18%] h-[42vh] pointer-events-none"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 0.8 }}
        transition={{ duration: 2.2 }}
      >
        <ForestSilhouette layer="back" className="w-full h-full" />
      </motion.div>
      <motion.div
        className="absolute inset-x-0 bottom-[8%] h-[36vh] pointer-events-none"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 0.92 }}
        transition={{ duration: 2.4, delay: 0.2 }}
      >
        <ForestSilhouette layer="mid" className="w-full h-full" />
      </motion.div>
      <div className="absolute inset-x-0 bottom-0 h-[26vh] pointer-events-none">
        <ForestSilhouette layer="front" className="w-full h-full" />
      </div>
      <FernFrond className="absolute -left-8 bottom-0 w-36 md:w-60 opacity-40 animate-sway" />
      <FernFrond className="absolute -right-10 bottom-0 w-36 md:w-60 opacity-35 animate-sway -scale-x-100" />

      {/* Night sky stars */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 45 }, (_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-gold-pale animate-pulse-glow"
            style={{
              left: `${(i * 37.3) % 100}%`,
              top: `${(i * 19.7) % 60}%`,
              width: i % 5 === 0 ? 2 : 1,
              height: i % 5 === 0 ? 2 : 1,
              opacity: 0.25 + (i % 6) * 0.1,
              animationDelay: `${(i % 9) * 0.5}s`,
            }}
          />
        ))}
      </div>

      {/* Small top-left monogram & sound toggle */}
      <div className="absolute top-5 left-5 md:top-7 md:left-8 flex items-center gap-3 z-10">
        <span className="font-specimen text-gold/80 text-sm tracking-[0.25em]">S · 01·01·27</span>
      </div>
      <button
        type="button"
        onClick={toggleSound}
        className="btn-ghost !p-2.5 absolute top-4 right-4 md:top-6 md:right-6 z-20"
        aria-label={soundOn ? "Mute nature sounds" : "Enable soft nature sounds"}
        title={soundOn ? "Mute soft nature sounds" : "Play soft nature sounds"}
      >
        {soundOn ? <Volume2 className="w-4 h-4 text-gold" /> : <VolumeX className="w-4 h-4" />}
      </button>

      {/* Storytelling lines */}
      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center gap-5 md:gap-7 mt-12">
        <span className="eyebrow tracking-[0.42em] opacity-80">A midnight story · Chapter Zero</span>

        {lines.map((text, i) => (
          <motion.p
            key={i}
            initial={{ opacity: 0, y: 24, filter: "blur(6px)" }}
            animate={line > i ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 24, filter: "blur(6px)" }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className={
              i === 2
                ? "font-display italic text-[clamp(1.6rem,4.4vw,3.1rem)] leading-[1.18] gold-text max-w-2xl"
                : i === 1
                ? "font-serif text-[clamp(1.05rem,2.4vw,1.55rem)] text-ivory/85 leading-relaxed"
                : "font-sans text-[clamp(0.9rem,1.7vw,1.1rem)] tracking-wide text-ivory/70"
            }
          >
            {text}
          </motion.p>
        ))}

        {/* The golden butterfly's flight */}
        <div className="relative h-28 w-full max-w-xl flex items-center justify-center my-2">
          <motion.div
            className="absolute"
            initial={{ x: reducedMotion ? 0 : "-46vw", y: reducedMotion ? 0 : 70, rotate: -18, opacity: 0 }}
            animate={
              reducedMotion
                ? { x: 0, y: -10, rotate: 0, opacity: 1 }
                : {
                    x: ["-46vw", "-22vw", "4vw", "22vw", "0vw"],
                    y: [70, -35, 30, -50, -10],
                    rotate: [-18, 14, -10, 16, 0],
                    opacity: [0, 1, 1, 1, 1],
                  }
            }
            transition={{ duration: 4.4, times: [0, 0.25, 0.5, 0.75, 1], ease: "easeInOut" }}
            onAnimationComplete={() => setButterflyDone(true)}
          >
            <GoldenButterfly size={92} id="intro-bf" />
          </motion.div>
          {/* Faint luminous flight trail */}
          {!reducedMotion && (
            <div className="absolute inset-x-0 top-1/2 h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent blur-[1px]" />
          )}
        </div>

        {/* Enter button revealed by the butterfly */}
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.94 }}
          animate={butterflyDone ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 18, scale: 0.94 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center gap-4"
        >
          <button type="button" onClick={enterUniverse} className="btn-gold text-[0.8rem] md:text-[0.85rem]">
            <Sparkles className="w-4 h-4" />
            {content.opening.cta}
          </button>
          <span className="text-[0.65rem] tracking-[0.25em] uppercase text-ivory/40">
            {soundOn ? "Forest ambience playing" : "Turn on soft nature sounds anytime"}
          </span>
        </motion.div>
      </div>

      {/* Scroll hint at bottom */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-45 pointer-events-none">
        <span className="text-[0.58rem] uppercase tracking-[0.35em]">Jan 01 · 2027 · IST</span>
        <span className="w-[1px] h-8 bg-gradient-to-b from-gold/70 to-transparent" />
      </div>
    </section>
  );
}
