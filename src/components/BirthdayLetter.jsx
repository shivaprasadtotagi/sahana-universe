import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MailOpen, Heart, RotateCcw } from "lucide-react";
import { SectionHeading, Reveal } from "./Shared.jsx";
import { PressedFlower, GoldenButterfly } from "./Art.jsx";
import { useExperience } from "../context/ExperienceContext.jsx";

export default function BirthdayLetter() {
  const { content, reducedMotion, triggerFx } = useExperience();
  const [opened, setOpened] = useState(false);
  const { letter } = content;

  const open = () => {
    setOpened(true);
    triggerFx("stars");
    triggerFx("butterflies", { count: reducedMotion ? 0 : 8 });
  };

  return (
    <section
      id="letter"
      className="chapter"
      style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(8,42,38,0.55), rgba(4,13,26,0.7) 75%)" }}
    >
      <SectionHeading
        num="08"
        label="A Personal Note"
        title="A letter, sealed in gold"
        subtitle="Written for Sahana, from a friend who wanted the whole universe to pause for a moment."
      />

      <div className="w-full max-w-3xl mt-12 flex flex-col items-center">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="envelope"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: -30 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <button
                type="button"
                onClick={open}
                aria-label="Break the wax seal and open the birthday letter"
                className="group relative w-[300px] h-[205px] sm:w-[390px] sm:h-[255px] focus-visible:outline-gold"
              >
                {/* Soft glow */}
                <div className="absolute -inset-8 rounded-full bg-gold/10 blur-3xl group-hover:bg-gold/20 transition-colors" />
                {/* Envelope body */}
                <div className="absolute inset-0 rounded-sm bg-gradient-to-br from-[#efe3c8] to-[#d5c09a] border border-[#9c8050]/70 shadow-[0_28px_65px_rgba(0,0,0,0.55)] overflow-visible">
                  {/* Inner V fold */}
                  <svg viewBox="0 0 390 255" className="absolute inset-0 w-full h-full" aria-hidden="true">
                    <path d="M0 255 L195 125 L390 255Z" fill="#e6d6b6" stroke="#b59a6b" strokeWidth="1" />
                    <path d="M0 0 L195 140 L390 0Z" fill="#f3e8cf" stroke="#b59a6b" strokeWidth="1" />
                    <path d="M0 0 L195 125 L390 0" fill="none" stroke="#c49c55" strokeWidth="0.8" opacity="0.7" />
                  </svg>
                  {/* Top flap */}
                  <motion.svg
                    viewBox="0 0 390 255"
                    className="absolute inset-0 w-full h-full origin-top"
                    animate={{ rotateX: 0 }}
                    whileHover={reducedMotion ? {} : { rotateX: -8 }}
                    style={{ transformPerspective: 900 }}
                    aria-hidden="true"
                  >
                    <path d="M0 0 L195 140 L390 0Z" fill="#f7eed9" stroke="#a98a58" strokeWidth="1.2" />
                  </motion.svg>
                  {/* Addressed line */}
                  <div className="absolute bottom-6 left-0 right-0 text-center">
                    <span className="handwriting text-2xl md:text-3xl text-[#5c4324]">For Sahana ✦</span>
                  </div>
                  {/* Golden wax seal */}
                  <motion.span
                    animate={reducedMotion ? {} : { scale: [1, 1.04, 1] }}
                    transition={{ duration: 3.5, repeat: Infinity }}
                    className="absolute left-1/2 top-[52%] -translate-x-1/2 -translate-y-1/2 w-[68px] h-[68px] rounded-full flex items-center justify-center shadow-[0_8px_24px_rgba(60,35,10,0.55)] border-2 border-[#f0d08b]/60"
                    style={{ background: "radial-gradient(circle at 32% 28%, #f5dc9e, #c49c55 55%, #8e6327 100%)" }}
                  >
                    <span className="font-specimen text-3xl text-[#5a3c16] drop-shadow-sm">S</span>
                  </motion.span>
                  {/* Corner filigree */}
                  <span className="absolute top-3 left-3 w-5 h-5 border-t border-l border-[#a98a58]" />
                  <span className="absolute top-3 right-3 w-5 h-5 border-t border-r border-[#a98a58]" />
                  <span className="absolute bottom-3 left-3 w-5 h-5 border-b border-l border-[#a98a58]" />
                  <span className="absolute bottom-3 right-3 w-5 h-5 border-b border-r border-[#a98a58]" />
                </div>
              </button>
              <button type="button" onClick={open} className="btn-gold mt-9">
                <MailOpen className="w-4 h-4" />
                Break the Seal & Read
              </button>
              <p className="mt-4 text-[0.62rem] uppercase tracking-[0.28em] text-gold/55">
                From Shivaprasad · 01·01·2027
              </p>
            </motion.div>
          ) : (
            <motion.div
              key="letter"
              initial={{ opacity: 0, y: 60, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="field-paper relative w-full rounded-md p-8 md:p-14 border border-[#9c8050]/60"
            >
              <div className="absolute inset-3 border border-[#8b6d3d]/30 pointer-events-none" />
              <div className="absolute -top-8 right-4 opacity-70 pointer-events-none">
                <GoldenButterfly size={64} id="letter-bf" />
              </div>
              <div className="absolute bottom-4 right-6 opacity-55 pointer-events-none">
                <PressedFlower className="w-20 h-24" />
              </div>

              <div className="relative z-10">
                <div className="flex items-center justify-between border-b border-[#8b6d3d]/45 pb-4 mb-8">
                  <span className="font-specimen text-[0.68rem] tracking-[0.25em] text-[#7a5b30]">
                    PERSONAL CORRESPONDENCE · 01 JAN 2027
                  </span>
                  <Heart className="w-4 h-4 text-[#a06b55]" />
                </div>

                <p className="handwriting text-3xl md:text-4xl mb-6">{letter.salutation}</p>
                <div className="space-y-5 font-serif text-[1.08rem] md:text-[1.22rem] leading-[1.9] text-[#30281c]">
                  {letter.paragraphs.map((p, i) => (
                    <motion.p
                      key={i}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.25 + i * 0.2, duration: 0.7 }}
                    >
                      {p}
                    </motion.p>
                  ))}
                </div>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.0 }}
                  className="font-serif font-semibold text-lg md:text-xl text-[#3a2713] mt-7"
                >
                  {letter.closing}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.2 }}
                  className="handwriting text-3xl md:text-4xl mt-5 text-right"
                >
                  {letter.signature}
                </motion.p>
                <div className="mt-10 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setOpened(false)}
                    className="btn-ghost !border-[#8b6d3d]/60 !bg-[#0c3a2f]/10 !text-[#3a2713]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Seal the envelope again
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
