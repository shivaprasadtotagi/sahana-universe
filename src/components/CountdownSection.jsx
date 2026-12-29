import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, PartyPopper } from "lucide-react";
import { SectionHeading, Reveal, ConstellationMotif } from "./Shared.jsx";
import { GoldenButterfly } from "./Art.jsx";
import { useExperience } from "../context/ExperienceContext.jsx";

function getRemaining(target) {
  const diff = Math.max(0, target - Date.now());
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor((diff % 86400000) / 3600000),
    minutes: Math.floor((diff % 3600000) / 60000),
    seconds: Math.floor((diff % 60000) / 1000),
    done: diff <= 0,
  };
}

const UNITS = [
  { key: "days", label: "Days" },
  { key: "hours", label: "Hours" },
  { key: "minutes", label: "Minutes" },
  { key: "seconds", label: "Seconds" },
];

export default function CountdownSection() {
  const { content, targetTime, celebration, setCelebration, triggerFx, reducedMotion } = useExperience();
  const [time, setTime] = useState(() => getRemaining(targetTime));
  const [preview, setPreview] = useState(false);
  const firedRef = useRef(false);

  const fireCelebration = () => {
    if (firedRef.current) return;
    firedRef.current = true;
    triggerFx("fireworks", { bursts: reducedMotion ? 0 : 7 });
    triggerFx("butterflies", { count: reducedMotion ? 0 : 16 });
    triggerFx("petals");
  };

  useEffect(() => {
    const tick = () => {
      const next = getRemaining(targetTime);
      setTime(next);
      if (next.done) {
        setCelebration(true);
        fireCelebration();
      }
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetTime, setCelebration]);

  const showGreeting = celebration || preview;

  const handlePreview = () => {
    setPreview(true);
    fireCelebration();
  };

  return (
    <section
      id="countdown"
      className="chapter"
      style={{ background: "linear-gradient(180deg, rgba(4,13,26,0.35) 0%, rgba(6,37,29,0.45) 50%, rgba(4,13,26,0.25) 100%)" }}
    >
      <ConstellationMotif className="absolute top-12 right-[-20px] w-52 md:w-72 opacity-45 pointer-events-none" />
      <ConstellationMotif className="absolute bottom-16 left-[-30px] w-48 md:w-64 opacity-30 pointer-events-none rotate-180" />

      <SectionHeading
        num="01"
        label="The Midnight Threshold"
        title={showGreeting ? content.countdown.greetingTitle : "When the year begins…"}
        subtitle={
          showGreeting
            ? content.countdown.greetingQuote
            : "A countdown to January 1, 2027 — midnight IST, where one celebration becomes two."
        }
      />

      <AnimatePresence mode="wait">
        {!showGreeting ? (
          <motion.div
            key="counting"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }}
            transition={{ duration: 0.8 }}
            className="relative z-10 w-full max-w-4xl mt-14"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-5">
              {UNITS.map((u, i) => (
                <Reveal key={u.key} delay={i * 0.1}>
                  <div className="glass-panel rounded-2xl px-4 py-7 md:py-9 text-center relative overflow-hidden group">
                    <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
                    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 w-32 h-24 bg-gold/10 blur-2xl group-hover:bg-gold/20 transition-colors" />
                    <motion.span
                      key={time[u.key]}
                      initial={reducedMotion ? false : { opacity: 0.45, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35 }}
                      className="block font-display text-[clamp(2.8rem,7.5vw,5.2rem)] leading-none font-medium gold-text tabular-nums"
                    >
                      {String(time[u.key]).padStart(2, "0")}
                    </motion.span>
                    <span className="mt-3 block text-[0.65rem] md:text-[0.72rem] uppercase tracking-[0.35em] text-ivory/55">
                      {u.label}
                    </span>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-10 flex flex-col items-center gap-5">
              <p className="font-serif italic text-ivory/60 text-base md:text-lg text-center">
                “The forest is holding its breath for midnight.”
              </p>
              <button type="button" onClick={handlePreview} className="btn-ghost">
                <Sparkles className="w-3.5 h-3.5 text-gold" />
                Preview the Midnight Moment
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="celebrate"
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-3xl mt-12 text-center"
          >
            <div className="glass-panel rounded-3xl p-8 md:p-14 relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(231,201,136,0.18),transparent_65%)]" />
              <motion.div
                className="flex justify-center mb-4"
                animate={reducedMotion ? {} : { y: [0, -10, 0], rotate: [-3, 3, -3] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                <GoldenButterfly size={86} id="celebrate-bf" />
              </motion.div>
              <p className="eyebrow mb-4">✦ Midnight has arrived · January 1, 2027 ✦</p>
              <h3 className="font-display text-[clamp(2.4rem,6.5vw,4.6rem)] leading-[1.05] gold-text font-medium">
                {content.countdown.greetingTitle}
              </h3>
              <p className="font-display italic text-[clamp(1.5rem,3.6vw,2.4rem)] text-ivory mt-2">
                {content.countdown.greetingSubtitle}
              </p>
              <div className="hairline-gold my-6 max-w-sm mx-auto" />
              <p className="font-serif text-lg md:text-xl text-ivory/80 max-w-xl mx-auto">
                “{content.countdown.greetingQuote}”
              </p>
              {preview && !celebration && (
                <p className="mt-6 text-[0.65rem] uppercase tracking-[0.22em] text-gold/60">
                  A preview of the midnight surprise
                </p>
              )}
              <div className="mt-8 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => triggerFx("fireworks", { bursts: reducedMotion ? 0 : 5 })}
                  className="btn-gold !py-3 !px-6 !text-[0.7rem]"
                >
                  <PartyPopper className="w-4 h-4" />
                  More Fireworks
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
