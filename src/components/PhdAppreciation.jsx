import React from "react";
import { motion } from "framer-motion";
import { BookOpen, FlaskConical, Sparkles } from "lucide-react";
import { SectionHeading, Reveal, Parallax, ConstellationMotif } from "./Shared.jsx";
import { MicroscopeArt, CreatureArt } from "./Art.jsx";
import { useExperience } from "../context/ExperienceContext.jsx";

function ResearchNotebook() {
  return (
    <svg viewBox="0 0 240 180" className="w-full drop-shadow-[0_24px_40px_rgba(0,0,0,0.5)]" aria-hidden="true">
      <defs>
        <linearGradient id="pageL" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#f4ead3" /><stop offset="1" stopColor="#dcc9a4" />
        </linearGradient>
        <linearGradient id="pageR" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#efe3c8" /><stop offset="1" stopColor="#d2bd96" />
        </linearGradient>
      </defs>
      {/* Cover edge */}
      <path d="M10 20 L120 28 L230 20 L230 162 L120 170 L10 162Z" fill="#0c3a2f" stroke="#c49c55" strokeWidth="1.5" />
      {/* Open pages */}
      <path d="M18 24 Q68 18 118 30 L118 162 Q68 150 18 156Z" fill="url(#pageL)" />
      <path d="M122 30 Q172 18 222 24 L222 156 Q172 150 122 162Z" fill="url(#pageR)" />
      <path d="M120 30 V162" stroke="#8b6d3d" strokeWidth="2" />
      {/* Left page ruled lines & sketch */}
      {[48, 62, 76, 90, 104, 118, 132, 146].map((y) => (
        <line key={y} x1="30" y1={y} x2="106" y2={y + 2} stroke="#8b6d3d" strokeWidth="0.6" opacity="0.45" />
      ))}
      <ellipse cx="66" cy="84" rx="18" ry="12" stroke="#5c4a2d" strokeWidth="0.9" fill="none" />
      <circle cx="66" cy="84" r="5" stroke="#5c4a2d" strokeWidth="0.8" fill="#e7c988" fillOpacity="0.4" />
      <path d="M48 84 q-10-8-12 0 q2 8 12 0 M84 84 q10-8 12 0 q-2 8-12 0" stroke="#5c4a2d" strokeWidth="0.8" fill="none" />
      {/* Right page notes */}
      {[48, 62, 76, 90, 104, 118, 132, 146].map((y) => (
        <line key={y} x1="134" y1={y + 2} x2="210" y2={y} stroke="#8b6d3d" strokeWidth="0.6" opacity="0.45" />
      ))}
      <path d="M138 54 q14-6 28 0 t28 0 M138 96 q18-4 34 0 t30-2" stroke="#5c4324" strokeWidth="1.1" opacity="0.7" fill="none" />
      <text x="138" y="142" fill="#6b5230" fontSize="10" fontFamily="Caveat, cursive">notes on wonder ✦</text>
      {/* Pressed leaf bookmark */}
      <path d="M205 16 l8 62 -6 -4 -6 4Z" fill="#9d6c48" opacity="0.75" />
    </svg>
  );
}

export default function PhdAppreciation() {
  const { content, reducedMotion } = useExperience();
  const { phd } = content;

  return (
    <section
      id="scholar"
      className="chapter overflow-hidden"
      style={{ background: "linear-gradient(180deg, rgba(4,13,26,0.4) 0%, rgba(6,37,29,0.55) 48%, rgba(4,13,26,0.35) 100%)" }}
    >
      <ConstellationMotif className="absolute top-0 left-[-40px] w-64 opacity-30 pointer-events-none" />
      <SectionHeading num="04" label="A Tribute to Dedication" title={phd.heading} />

      <div className="w-full max-w-6xl mt-14 grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-10 items-center">
        {/* Cinematic desk tableau */}
        <Reveal className="relative min-h-[340px] md:min-h-[430px] flex items-center justify-center">
          <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_45%,rgba(231,201,136,0.18),transparent_65%)] blur-2xl" />
          <Parallax speed={35} className="absolute left-[2%] top-[6%] w-[42%]">
            <motion.div animate={reducedMotion ? {} : { y: [0, -12, 0], rotate: [-3, 3, -3] }} transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}>
              <MicroscopeArt size={225} className="mx-auto" />
            </motion.div>
          </Parallax>
          <Parallax speed={-35} className="absolute right-[0%] bottom-[4%] w-[64%]">
            <motion.div animate={reducedMotion ? {} : { rotate: [-2, 2, -2], y: [0, -8, 0] }} transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}>
              <ResearchNotebook />
            </motion.div>
          </Parallax>
          {/* Floating DNA strands */}
          <motion.div
            className="absolute right-[2%] top-[4%] opacity-70"
            animate={reducedMotion ? {} : { y: [0, -18, 0], rotate: [0, 8, 0] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          >
            <CreatureArt type="dna" size={86} />
          </motion.div>
          <motion.div
            className="absolute left-[4%] bottom-[2%] opacity-45"
            animate={reducedMotion ? {} : { y: [0, 14, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          >
            <CreatureArt type="microbe" size={68} />
          </motion.div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-[85%] h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
        </Reveal>

        {/* Appreciation message */}
        <Reveal delay={0.15}>
          <div className="glass-panel rounded-3xl p-7 md:p-11 relative overflow-hidden">
            <div className="absolute -top-16 -right-16 w-56 h-56 bg-emerald-light/25 blur-3xl rounded-full" />
            <div className="flex items-center gap-3 mb-7">
              <span className="p-2.5 rounded-full border border-gold/35 bg-gold/10">
                <FlaskConical className="w-4 h-4 text-gold" />
              </span>
              <span className="eyebrow">For the late nights & bright discoveries</span>
            </div>
            <p className="font-serif text-[clamp(1.08rem,2vw,1.32rem)] leading-[1.85] text-ivory/90">
              {phd.message1}
            </p>
            <div className="hairline-gold my-7 max-w-xs" />
            <p className="font-serif italic text-[clamp(1.05rem,1.9vw,1.25rem)] leading-[1.85] text-gold-pale/90">
              {phd.message2}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {["Successful experiments", "Accepted papers", "Peaceful thesis writing"].map((tag) => (
                <span key={tag} className="px-3.5 py-1.5 rounded-full border border-gold/25 bg-emerald-deep/40 text-[0.65rem] uppercase tracking-[0.14em] text-ivory/75 inline-flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3 text-gold/80" /> {tag}
                </span>
              ))}
            </div>
            <div className="mt-7 flex items-center gap-2 text-gold/55 text-[0.62rem] uppercase tracking-[0.28em]">
              <BookOpen className="w-3.5 h-3.5" /> Dedicated to Sahana, PhD Research Scholar in Zoology
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
