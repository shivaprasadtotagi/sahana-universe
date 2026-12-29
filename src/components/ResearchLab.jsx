import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ScrollText, Sparkles, Send } from "lucide-react";
import { SectionHeading, Reveal } from "./Shared.jsx";
import { MicroscopeArt, CreatureArt, GoldenButterfly, PressedFlower } from "./Art.jsx";
import { useExperience } from "../context/ExperienceContext.jsx";

function JournalArt() {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" aria-hidden="true">
      <rect x="24" y="18" width="72" height="88" rx="5" fill="#0d4236" stroke="#e7c988" strokeWidth="1.5" />
      <rect x="20" y="22" width="10" height="80" rx="3" fill="#c49c55" />
      <rect x="34" y="30" width="52" height="30" rx="2" fill="#e7c988" fillOpacity="0.16" stroke="#e7c988" strokeWidth="0.8" />
      <text x="60" y="48" textAnchor="middle" fill="#f9ebcb" fontSize="8" fontFamily="Cormorant Garamond, serif" fontStyle="italic">Field Notes</text>
      <path d="M40 70 h40 M40 78 h34 M40 86 h38" stroke="#e7c988" strokeWidth="1" opacity="0.6" />
      <circle cx="88" cy="62" r="4" fill="#f9ebcb" opacity="0.85" />
      <path d="M88 62 v10" stroke="#e7c988" strokeWidth="0.8" />
    </svg>
  );
}

function PetriDishArt({ grown }) {
  // Heart-shaped floral bloom using parametric heart curve
  const flowers = Array.from({ length: 14 }, (_, i) => {
    const t = (i / 14) * Math.PI * 2;
    const x = 60 + 16 * Math.pow(Math.sin(t), 3);
    const y = 60 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    return { x, y, rot: (i * 47) % 360 };
  });
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" aria-hidden="true">
      <ellipse cx="60" cy="62" rx="42" ry="40" fill="#0e4b46" fillOpacity="0.35" stroke="#a7e8d5" strokeWidth="1.6" />
      <ellipse cx="60" cy="60" rx="38" ry="36" fill="#125e52" fillOpacity="0.4" stroke="#e7c988" strokeWidth="0.8" opacity="0.75" />
      <path d="M32 42 q12-14 30-14" stroke="#fff" strokeWidth="1.4" opacity="0.35" strokeLinecap="round" />
      {grown ? (
        <g>
          {flowers.map((f, i) => (
            <motion.g
              key={i}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.075, type: "spring", stiffness: 220, damping: 14 }}
              style={{ transformOrigin: `${f.x}px ${f.y}px` }}
            >
              {[0, 72, 144, 216, 288].map((deg) => (
                <ellipse
                  key={deg}
                  cx={f.x}
                  cy={f.y - 4}
                  rx="2.6"
                  ry="5"
                  fill={i % 2 ? "#f0b8c8" : "#f9ebcb"}
                  fillOpacity="0.85"
                  transform={`rotate(${deg + f.rot} ${f.x} ${f.y})`}
                />
              ))}
              <circle cx={f.x} cy={f.y} r="2" fill="#e7c988" />
            </motion.g>
          ))}
          <motion.path
            d="M60 81 C42 68 38 55 48 48 C54 44 59 48 60 52 C61 48 66 44 72 48 C82 55 78 68 60 81Z"
            fill="#e88fa8"
            fillOpacity="0.22"
            stroke="#f0b8c8"
            strokeWidth="1"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.2 }}
          />
        </g>
      ) : (
        <>
          <circle cx="48" cy="50" r="3" fill="#9fe0c2" opacity="0.5" />
          <circle cx="72" cy="66" r="2.5" fill="#e7c988" opacity="0.5" />
          <circle cx="62" cy="76" r="2" fill="#9fe0c2" opacity="0.45" />
          <circle cx="54" cy="68" r="1.6" fill="#f9ebcb" opacity="0.55" />
        </>
      )}
    </svg>
  );
}

function SpecimenJarArt({ opened }) {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="jarGlow">
          <stop stopColor="#f9e3a6" stopOpacity="0.65" /><stop offset="1" stopColor="#f9e3a6" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="70" r="38" fill="url(#jarGlow)" className="animate-pulse-glow" />
      <rect x="36" y="34" width="48" height="70" rx="10" fill="#0d4a41" fillOpacity="0.38" stroke="#a7e8d5" strokeWidth="1.4" />
      <rect x="42" y="22" width="36" height="13" rx="3" fill="#9a7240" stroke="#e7c988" strokeWidth="1" />
      {opened && <rect x="42" y="8" width="36" height="10" rx="3" fill="#9a7240" stroke="#e7c988" strokeWidth="1" transform="rotate(-18 42 8)" />}
      <path d="M42 46 q-4 20 0 44" stroke="#fff" strokeWidth="1.5" opacity="0.3" strokeLinecap="round" />
      <rect x="40" y="78" width="40" height="22" rx="4" fill="#e7c988" fillOpacity="0.15" stroke="#e7c988" strokeWidth="0.7" />
      <text x="60" y="92" textAnchor="middle" fill="#f9ebcb" fontSize="7" fontFamily="Cormorant Garamond, serif" fontStyle="italic">wonders</text>
      {!opened && (
        <>
          <circle cx="54" cy="60" r="2" fill="#fff8e7" className="animate-pulse-glow" />
          <circle cx="68" cy="54" r="1.5" fill="#f9e3a6" className="animate-pulse-glow" />
          <circle cx="62" cy="68" r="1.7" fill="#9fe0c2" className="animate-pulse-glow" />
        </>
      )}
    </svg>
  );
}

const STATIONS = [
  { key: "microscope", label: "Microscope", sub: "Hidden birthday wish" },
  { key: "journal", label: "Research Journal", sub: "A personal letter" },
  { key: "petri", label: "Petri Dish", sub: "Cultured with care" },
  { key: "dna", label: "DNA Strand", sub: "Wishes for 2027" },
  { key: "jar", label: "Specimen Jar", sub: "Release the butterflies" },
];

export default function ResearchLab() {
  const { content, reducedMotion, triggerFx, scrollTo } = useExperience();
  const [active, setActive] = useState(null);
  const [petriGrown, setPetriGrown] = useState(false);
  const [jarOpened, setJarOpened] = useState(false);
  const [published, setPublished] = useState(false);
  const [journalLetter, setJournalLetter] = useState(false);

  const handleStation = (key) => {
    setActive(key);
    if (key === "petri") {
      setPetriGrown(true);
      triggerFx("stars");
    } else if (key === "jar") {
      setJarOpened(true);
      triggerFx("butterflies", { count: reducedMotion ? 0 : 14 });
    } else if (key === "publish") {
      /* handled separately */
    } else {
      triggerFx("stars");
    }
  };

  const activeData = active ? content.lab[active] : null;

  return (
    <section
      id="laboratory"
      className="chapter"
      style={{ background: "linear-gradient(180deg, rgba(4,13,26,0.5) 0%, rgba(8,38,34,0.6) 50%, rgba(4,13,26,0.45) 100%)" }}
    >
      <SectionHeading
        num="05"
        label="Interactive Research Laboratory"
        title="The lab of beautiful discoveries"
        subtitle="Five instruments, five secrets. Explore the bench — every experiment ends in a birthday wish."
      />

      <div className="w-full max-w-6xl mt-14">
        <Reveal>
          <div className="glass-panel rounded-3xl p-5 md:p-9 relative overflow-hidden">
            {/* Lab lighting & shelf */}
            <div className="absolute inset-x-0 top-0 h-32 bg-[radial-gradient(ellipse_at_50%_0%,rgba(249,235,203,0.14),transparent_70%)] pointer-events-none" />
            <div className="absolute inset-x-8 top-[38%] h-[1px] bg-gradient-to-r from-transparent via-gold/20 to-transparent pointer-events-none" />
            <div className="flex items-center justify-between border-b border-gold/20 pb-4 mb-6 relative z-10">
              <span className="font-specimen text-[0.75rem] tracking-[0.2em] text-gold/80">LAB · BENCH 01 / ZOOLOGY</span>
              <span className="text-[0.62rem] uppercase tracking-[0.22em] text-ivory/45 hidden sm:inline">Click an instrument to experiment</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4 relative z-10">
              {STATIONS.map((st, i) => {
                const isActive = active === st.key;
                return (
                  <motion.button
                    key={st.key}
                    type="button"
                    onClick={() => handleStation(st.key)}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.08 }}
                    whileHover={reducedMotion ? {} : { y: -6 }}
                    className={`group relative rounded-2xl p-3 md:p-4 flex flex-col items-center text-center transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-b from-gold/18 to-emerald/30 border border-gold/60 shadow-[0_0_32px_rgba(231,201,136,0.22)]"
                        : "bg-midnight-2/40 border border-gold/15 hover:border-gold/45"
                    }`}
                    aria-label={`Open ${st.label}: ${st.sub}`}
                  >
                    <div className="w-24 h-24 md:w-28 md:h-28 flex items-center justify-center relative">
                      {st.key === "microscope" && <MicroscopeArt size={88} className="max-h-24" />}
                      {st.key === "journal" && <JournalArt />}
                      {st.key === "petri" && <PetriDishArt grown={petriGrown} />}
                      {st.key === "dna" && (
                        <motion.div animate={reducedMotion ? {} : { rotate: [0, 6, -6, 0] }} transition={{ duration: 7, repeat: Infinity }}>
                          <CreatureArt type="dna" size={100} />
                        </motion.div>
                      )}
                      {st.key === "jar" && <SpecimenJarArt opened={jarOpened} />}
                      {st.key === "jar" && jarOpened && !reducedMotion && (
                        <>
                          <motion.div className="absolute -top-3 left-0" initial={{ y: 20, opacity: 0 }} animate={{ y: [-40, -80, -60], x: [-10, -25, -15], opacity: [0, 1, 0] }} transition={{ duration: 3, repeat: Infinity }}>
                            <GoldenButterfly size={30} id="jar-bf1" />
                          </motion.div>
                          <motion.div className="absolute -top-2 right-0" initial={{ y: 20, opacity: 0 }} animate={{ y: [-30, -70, -50], x: [10, 28, 16], opacity: [0, 1, 0] }} transition={{ duration: 3.4, delay: 0.5, repeat: Infinity }}>
                            <GoldenButterfly size={26} id="jar-bf2" />
                          </motion.div>
                        </>
                      )}
                    </div>
                    <span className="font-display text-lg md:text-xl text-gold-pale leading-tight">{st.label}</span>
                    <span className="mt-1 text-[0.6rem] uppercase tracking-[0.14em] text-ivory/50">{st.sub}</span>
                  </motion.button>
                );
              })}
            </div>

            {/* Experiment readout */}
            <AnimatePresence mode="wait">
              {activeData ? (
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="mt-6 rounded-2xl glass-soft p-5 md:p-7 flex flex-col md:flex-row items-start md:items-center gap-4"
                >
                  <div className="p-3 rounded-full border border-gold/40 bg-gold/10 shrink-0">
                    <Sparkles className="w-5 h-5 text-gold" />
                  </div>
                  <div className="flex-1">
                    <p className="eyebrow mb-1.5">{activeData.title}</p>
                    <p className="font-serif italic text-lg md:text-xl text-ivory leading-relaxed">{activeData.text}</p>
                  </div>
                  {active === "journal" && (
                    <button
                      type="button"
                      onClick={() => setJournalLetter(true)}
                      className="btn-ghost shrink-0 !text-[0.65rem]"
                    >
                      <ScrollText className="w-3.5 h-3.5 text-gold" />
                      Open letter
                    </button>
                  )}
                </motion.div>
              ) : (
                <motion.p
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="mt-6 text-center font-serif italic text-ivory/50 text-base"
                >
                  “Every great experiment begins with a question… and a little curiosity.”
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Publish manuscript */}
        <Reveal delay={0.15} className="mt-8 flex flex-col items-center text-center">
          <button
            type="button"
            onClick={() => {
              setPublished(true);
              triggerFx("fireworks", { bursts: reducedMotion ? 0 : 4 });
              triggerFx("petals");
            }}
            className="btn-gold"
          >
            <Send className="w-4 h-4" />
            Publish Birthday Wishes
          </button>
          <AnimatePresence>
            {published && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="mt-6 glass-panel rounded-2xl px-6 py-5 max-w-2xl relative overflow-hidden"
              >
                <motion.div
                  initial={{ scale: 2.2, opacity: 0.8, rotate: -18 }}
                  animate={{ scale: 1, opacity: 0.25, rotate: -12 }}
                  transition={{ duration: 0.8 }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 border-2 border-gold rounded-full px-3 py-1 text-[0.55rem] uppercase tracking-[0.2em] text-gold font-specimen pointer-events-none"
                >
                  Accepted
                </motion.div>
                <div className="flex items-center justify-center gap-3 text-gold mb-2">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="eyebrow">Peer-reviewed · 5/5 stars</span>
                </div>
                <p className="font-display text-xl md:text-2xl text-gold-pale italic">
                  {content.lab.publishSuccess}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </Reveal>
      </div>

      {/* Letter modal from research journal */}
      <AnimatePresence>
        {journalLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-midnight/85 backdrop-blur-md"
            onClick={() => setJournalLetter(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="field-paper max-w-xl w-full rounded-md p-7 md:p-10 relative max-h-[85vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setJournalLetter(false)}
                className="absolute top-4 right-4 text-[#6b5230] text-sm font-sans hover:text-[#3a2713]"
                aria-label="Close letter"
              >
                ✕
              </button>
              <div className="handwriting text-2xl mb-3">{content.letter.salutation}</div>
              {content.letter.paragraphs.map((p, i) => (
                <p key={i} className="font-serif text-[#32281c] leading-relaxed mb-4">{p}</p>
              ))}
              <p className="font-serif font-semibold text-[#3a2713]">{content.letter.closing}</p>
              <p className="handwriting text-2xl mt-4 text-right">{content.letter.signature}</p>
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    setJournalLetter(false);
                    scrollTo("letter");
                  }}
                  className="btn-ghost !border-[#8b6d3d]/60 !bg-[#0c3a2f]/10 !text-[#3a2713]"
                >
                  Visit the sealed letter →
                </button>
              </div>
              <div className="absolute bottom-3 right-6 opacity-40 pointer-events-none">
                <PressedFlower className="w-16 h-20" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
