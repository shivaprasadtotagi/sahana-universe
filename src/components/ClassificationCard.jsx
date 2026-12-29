import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Feather, Microscope, Sparkles } from "lucide-react";
import { SectionHeading, Reveal } from "./Shared.jsx";
import { GoldenButterfly, PressedFlower } from "./Art.jsx";
import { useExperience } from "../context/ExperienceContext.jsx";

const TAXONOMY = [
  { rank: "Kingdom", key: "kingdom", note: "Boundless." },
  { rank: "Phylum", key: "phylum", note: "Rarely at rest." },
  { rank: "Class", key: "class", note: "Doctorate in progress ✦" },
  { rank: "Order", key: "order", note: "Always reaching further." },
  { rank: "Family", key: "family", note: "Irreplaceable." },
  { rank: "Genus", key: "genus", note: "The one and only." },
  { rank: "Species", key: "species", note: "No duplicate exists." },
];

export default function ClassificationCard() {
  const { content, reducedMotion, triggerFx } = useExperience();
  const c = content.classification;
  const [showNotes, setShowNotes] = useState(true);
  const [activeRow, setActiveRow] = useState(null);

  return (
    <section
      id="classification"
      className="chapter"
      style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(18,70,58,0.38), rgba(4,13,26,0.5) 75%)" }}
    >
      <SectionHeading
        num="03"
        label="Museum Exhibit · Taxonomy of Wonder"
        title="The Scientific Classification of Sahana"
        subtitle="A rigorously unscientific, deeply affectionate identification card — preserved for the archives."
      />

      <Reveal delay={0.1} className="w-full max-w-5xl mt-14">
        {/* Museum spotlight & display case */}
        <div className="relative glass-panel rounded-[28px] p-4 md:p-8 overflow-hidden">
          <div className="absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_at_50%_0%,rgba(249,235,203,0.16),transparent_70%)] pointer-events-none" />
          <div className="absolute inset-x-10 top-0 h-[1px] bg-gradient-to-r from-transparent via-gold/70 to-transparent" />

          {/* Engraved brass plaque */}
          <div className="flex flex-col items-center mb-6">
            <div className="px-6 py-2 rounded-sm border border-gold/40 bg-gradient-to-r from-[#3c2f19]/70 via-[#6b5229]/60 to-[#3c2f19]/70 shadow-inner">
              <span className="font-specimen text-[0.72rem] md:text-[0.85rem] tracking-[0.25em] text-gold-pale">
                {c.specimenNo}
              </span>
            </div>
          </div>

          {/* Vintage specimen paper */}
          <div className="specimen-paper relative rounded-lg p-6 md:p-10 lg:p-12 border border-[#8b6d3d]/50">
            {/* Corner brass brackets */}
            {["top-3 left-3", "top-3 right-3", "bottom-3 left-3", "bottom-3 right-3"].map((pos) => (
              <span key={pos} className={`absolute ${pos} w-6 h-6 border border-gold-deep/70 pointer-events-none`} style={{ borderTopWidth: 2, borderLeftWidth: 2 }} />
            ))}
            <div className="absolute inset-3 border border-[#8b6d3d]/35 pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 md:gap-12">
              {/* Taxonomic table */}
              <div>
                <div className="flex items-center justify-between border-b-2 border-[#5c472b]/60 pb-3 mb-5">
                  <span className="font-specimen text-lg md:text-xl tracking-wide text-[#3c2c19]">Taxonomia Sahanae</span>
                  <span className="font-hand text-lg text-[#7c5b2e] -rotate-3">v. 2027</span>
                </div>

                <dl className="divide-y divide-[#8b6d3d]/30">
                  {TAXONOMY.map((row, i) => (
                    <div
                      key={row.rank}
                      className="group relative py-2.5 md:py-3 flex items-baseline gap-3 md:gap-5 cursor-default"
                      onMouseEnter={() => setActiveRow(i)}
                      onMouseLeave={() => setActiveRow(null)}
                      onClick={() => {
                        setActiveRow(activeRow === i ? null : i);
                        triggerFx("stars");
                      }}
                    >
                      <dt className="w-24 md:w-32 shrink-0 font-specimen text-[0.7rem] md:text-[0.8rem] uppercase tracking-[0.12em] text-[#7a5b30]">
                        {row.rank}
                      </dt>
                      <span className="text-[#a38451] text-xs">—</span>
                      <dd className={`font-serif text-lg md:text-[1.35rem] transition-colors ${i === 5 || i === 6 ? "italic font-semibold text-[#3a2713]" : "text-[#2e2418]"}`}>
                        {c[row.key]}
                      </dd>
                      <AnimatePresence>
                        {activeRow === i && (
                          <motion.span
                            initial={{ opacity: 0, x: -6 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0 }}
                            className="handwriting absolute right-0 top-1/2 -translate-y-1/2 text-base md:text-lg -rotate-2 hidden sm:block"
                          >
                            ↳ {row.note}
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 pt-4 border-t-2 border-[#5c472b]/50 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="block font-specimen text-[0.68rem] uppercase tracking-[0.16em] text-[#7a5b30]">
                      Conservation Status
                    </span>
                    <span className="mt-1.5 inline-block px-3 py-1 rounded-full border border-[#8b6d3d]/70 bg-[#e7c988]/30 font-serif italic text-[#3d2a12] text-base">
                      {c.conservation}
                    </span>
                  </div>
                  <div>
                    <span className="block font-specimen text-[0.68rem] uppercase tracking-[0.16em] text-[#7a5b30]">
                      Special Adaptations
                    </span>
                    <p className="mt-1 font-serif text-[#2f261a] text-sm md:text-base">{c.adaptations}</p>
                  </div>
                </div>
                <div className="mt-4">
                  <span className="block font-specimen text-[0.68rem] uppercase tracking-[0.16em] text-[#7a5b30]">
                    Natural Habitat
                  </span>
                  <p className="mt-1 font-serif text-[#2f261a] text-sm md:text-base">{c.habitat}</p>
                </div>
              </div>

              {/* Illustration plate + handwritten annotations */}
              <div className="relative flex flex-col items-center justify-between border-t lg:border-t-0 lg:border-l border-[#8b6d3d]/40 pt-6 lg:pt-0 lg:pl-10">
                <div className="relative w-full max-w-[240px] aspect-square flex items-center justify-center">
                  <div className="absolute inset-3 rounded-full border border-dashed border-[#8b6d3d]/45" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(231,201,136,0.3),transparent_65%)]" />
                  <motion.div
                    animate={reducedMotion ? {} : { y: [0, -8, 0], rotate: [-2, 2, -2] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="relative"
                  >
                    <GoldenButterfly size={145} id="specimen-bf" glow={false} />
                  </motion.div>
                  <span className="absolute bottom-0 font-specimen text-[0.6rem] tracking-[0.2em] text-[#7a5b30]">
                    Fig. 01 · Sahanaa mirabilis
                  </span>
                </div>

                <div className="w-full mt-6 space-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowNotes((v) => !v);
                      triggerFx("stars");
                    }}
                    className="flex items-center gap-2 text-left font-specimen text-[0.7rem] uppercase tracking-[0.18em] text-[#6b4f28] hover:text-[#3d2a12] transition-colors"
                  >
                    <Feather className="w-3.5 h-3.5" />
                    {showNotes ? "Hide curator's notes" : "Reveal curator's notes"}
                  </button>
                  <AnimatePresence>
                    {showNotes && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        {c.annotations.map((note, idx) => (
                          <motion.p
                            key={idx}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className={`handwriting text-[1.02rem] md:text-[1.15rem] leading-snug py-0.5 ${idx % 2 ? "ml-4 rotate-1" : "-rotate-1"}`}
                          >
                            ✎ {note}
                          </motion.p>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                <div className="relative w-20 h-24 mt-4 opacity-60 self-end">
                  <PressedFlower className="w-full h-full" color="#a88448" />
                </div>
              </div>
            </div>

            {/* Red wax-style archive stamp */}
            <div className="absolute bottom-6 right-6 md:bottom-8 md:right-10 w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-[#9a523e]/60 flex flex-col items-center justify-center rotate-[-14deg] opacity-75 pointer-events-none">
              <Sparkles className="w-4 h-4 text-[#9a523e]" />
              <span className="font-specimen text-[0.55rem] tracking-[0.12em] text-[#9a523e] mt-1 text-center leading-tight">
                ARCHIVED<br />01·01·27
              </span>
            </div>
          </div>

          <div className="mt-5 flex items-center justify-center gap-2 text-[0.62rem] uppercase tracking-[0.3em] text-gold/60">
            <Microscope className="w-3.5 h-3.5" /> Interactive specimen · Click any taxonomic row
          </div>
        </div>
      </Reveal>
    </section>
  );
}
