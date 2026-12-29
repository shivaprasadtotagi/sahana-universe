import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { SectionHeading, Reveal, Parallax } from "./Shared.jsx";
import { CreatureArt, GoldenButterfly } from "./Art.jsx";
import { useExperience } from "../context/ExperienceContext.jsx";

const ORDER = ["butterfly", "owl", "firefly", "turtle", "jellyfish", "bird", "whale", "dna", "microbe"];

export default function ZoologistUniverse() {
  const { content, reducedMotion, triggerFx } = useExperience();
  const [selected, setSelected] = useState("butterfly");
  const creature = content.creatures[selected] || content.creatures.butterfly;

  const handleSelect = (key) => {
    setSelected(key);
    triggerFx("stars");
  };

  return (
    <section
      id="universe"
      className="chapter"
      style={{ background: "radial-gradient(ellipse at 50% 45%, rgba(10,58,45,0.55), rgba(4,13,26,0.4) 70%)" }}
    >
      <SectionHeading
        num="02"
        label="The Zoologist's Universe"
        title="A kingdom of wonders"
        subtitle="Every creature carries a wish. Touch one to hear what the animal kingdom has to say to Sahana."
      />

      <div className="w-full max-w-6xl mt-14 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-center">
        {/* Constellation grid of living specimens */}
        <Reveal>
          <div className="glass-soft rounded-3xl p-4 md:p-6 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-45 bg-[radial-gradient(circle_at_30%_20%,rgba(231,201,136,0.12),transparent_55%)]" />
            <div className="grid grid-cols-3 gap-2.5 md:gap-4 relative z-10">
              {ORDER.map((key, i) => {
                const c = content.creatures[key];
                const active = selected === key;
                return (
                  <motion.button
                    key={key}
                    type="button"
                    onClick={() => handleSelect(key)}
                    whileHover={reducedMotion ? {} : { scale: 1.04, y: -4 }}
                    whileTap={{ scale: 0.97 }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: i * 0.05 }}
                    className={`group relative aspect-square rounded-2xl flex flex-col items-center justify-center p-2 transition-all duration-300 ${
                      active
                        ? "bg-gradient-to-br from-gold/20 to-emerald/40 border border-gold/70 shadow-[0_0_34px_rgba(231,201,136,0.28)]"
                        : "bg-emerald-deep/35 border border-gold/15 hover:border-gold/45 hover:bg-emerald/35"
                    }`}
                    aria-label={`Reveal wish from ${c.label}`}
                  >
                    {active && (
                      <motion.span
                        layoutId="creature-ring"
                        className="absolute inset-0 rounded-2xl border border-gold/50 pointer-events-none"
                        transition={{ type: "spring", stiffness: 260, damping: 25 }}
                      />
                    )}
                    <div className={reducedMotion ? "" : "transition-transform duration-500 group-hover:scale-110"}>
                      <CreatureArt type={key} size={72} />
                    </div>
                    <span className="mt-1 text-[0.62rem] md:text-[0.7rem] tracking-[0.12em] uppercase text-ivory/70 group-hover:text-gold-pale truncate max-w-full">
                      {c.label}
                    </span>
                  </motion.button>
                );
              })}
            </div>
            <p className="mt-4 text-center text-[0.62rem] uppercase tracking-[0.3em] text-gold/55">
              ✦ Tap any specimen to reveal its message ✦
            </p>
          </div>
        </Reveal>

        {/* Live specimen reading */}
        <Reveal delay={0.15}>
          <div className="glass-panel rounded-3xl p-7 md:p-10 min-h-[340px] md:min-h-[420px] flex flex-col justify-center relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-48 h-48 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
            <AnimatePresence mode="wait">
              <motion.div
                key={selected}
                initial={{ opacity: 0, y: 18, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -14, filter: "blur(4px)" }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 text-center"
              >
                <div className="flex justify-center mb-4">
                  <motion.div
                    animate={reducedMotion ? {} : { y: [0, -9, 0] }}
                    transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <CreatureArt type={selected} size={150} />
                  </motion.div>
                </div>
                <p className="eyebrow">{creature.latin}</p>
                <h3 className="font-display text-3xl md:text-4xl text-gold-pale mt-2">{creature.label}</h3>
                <div className="hairline-gold my-6 max-w-[180px] mx-auto" />
                <p className="font-serif italic text-[clamp(1.25rem,2.6vw,1.75rem)] text-ivory leading-relaxed">
                  “{creature.message}”
                </p>
                <div className="mt-7 flex items-center justify-center gap-2 text-[0.62rem] uppercase tracking-[0.28em] text-gold/60">
                  <Sparkles className="w-3.5 h-3.5" /> Field observation
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>

      {/* Floating specimen silhouettes & butterfly */}
      <Parallax speed={45} className="pointer-events-none absolute left-[4%] top-[18%] opacity-30 hidden xl:block">
        <GoldenButterfly size={70} id="uni-bf" />
      </Parallax>
    </section>
  );
}
