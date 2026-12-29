import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, Flame, RotateCcw } from "lucide-react";
import { SectionHeading, Reveal } from "./Shared.jsx";
import { GoldenButterfly } from "./Art.jsx";
import { useExperience } from "../context/ExperienceContext.jsx";

function CakeArt({ lit, reducedMotion }) {
  const candleX = [104, 132, 160, 188, 216];
  return (
    <svg viewBox="0 0 320 270" className="w-full max-w-[420px] mx-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)]" aria-hidden="true">
      <defs>
        <linearGradient id="cakeTier" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#fff9ea" /><stop offset="0.55" stopColor="#f0e2c6" /><stop offset="1" stopColor="#d4bd94" />
        </linearGradient>
        <linearGradient id="cakeTier2" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#165442" /><stop offset="0.6" stopColor="#0b382d" /><stop offset="1" stopColor="#06231c" />
        </linearGradient>
        <linearGradient id="candle" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#c49c55" /><stop offset="0.45" stopColor="#f9ebcb" /><stop offset="1" stopColor="#b8893f" />
        </linearGradient>
        <radialGradient id="flameGlow">
          <stop stopColor="#fffbe8" /><stop offset="0.4" stopColor="#f9d98a" stopOpacity="0.9" /><stop offset="1" stopColor="#f9d98a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Silver-gold cake stand */}
      <ellipse cx="160" cy="248" rx="118" ry="12" fill="#c49c55" fillOpacity="0.25" />
      <path d="M60 236 h200 l-14 10 H74Z" fill="url(#candle)" stroke="#fff2cf" strokeWidth="0.8" />
      <path d="M150 246 h20 v10 h-20Z" fill="#c49c55" />
      <ellipse cx="160" cy="256" rx="48" ry="5" fill="url(#candle)" />

      {/* Bottom tier */}
      <path d="M48 192 C48 180 272 180 272 192 L268 232 C268 240 52 240 52 232Z" fill="url(#cakeTier2)" stroke="#e7c988" strokeWidth="1.5" />
      <ellipse cx="160" cy="192" rx="112" ry="16" fill="#f4e8ce" stroke="#e7c988" strokeWidth="1.2" />
      <path d="M52 224 q108 18 216 0" stroke="#e7c988" strokeWidth="1.2" opacity="0.7" fill="none" />
      {Array.from({ length: 13 }, (_, i) => (
        <circle key={i} cx={62 + i * 16.3} cy={218 + Math.sin(i * 0.5) * 3} r="3.2" fill="#f9ebcb" opacity="0.85" />
      ))}

      {/* Middle tier */}
      <path d="M80 148 C80 138 240 138 240 148 L236 192 C236 200 84 200 84 192Z" fill="url(#cakeTier)" stroke="#c49c55" strokeWidth="1.2" />
      <ellipse cx="160" cy="148" rx="80" ry="13" fill="#faf2df" stroke="#e7c988" strokeWidth="1" />
      <path d="M86 180 q74 14 148 0" stroke="#c49c55" strokeWidth="0.9" opacity="0.6" fill="none" />

      {/* Top tier */}
      <path d="M108 114 C108 106 212 106 212 114 L208 150 C208 156 112 156 112 150Z" fill="url(#cakeTier2)" stroke="#e7c988" strokeWidth="1.2" />
      <ellipse cx="160" cy="114" rx="52" ry="10" fill="#f8eed7" stroke="#e7c988" strokeWidth="1" />

      {/* Floral garlands */}
      {[[72, 196], [112, 202], [160, 206], [206, 202], [246, 196], [98, 154], [160, 160], [222, 154], [126, 120], [194, 120]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse key={deg} cx="0" cy="-4" rx="2.6" ry="5" fill={i % 2 ? "#f0b8c8" : "#f9ebcb"} fillOpacity="0.9" transform={`rotate(${deg})`} />
          ))}
          <circle r="2.2" fill="#e7c988" />
        </g>
      ))}
      <FernFrondWrapper x="60" y="176" rotate={-28} />
      <FernFrondWrapper x="258" y="176" rotate={28} />

      {/* Golden candles */}
      {candleX.map((x, i) => (
        <g key={x}>
          <rect x={x - 3.5} y={i === 2 ? 62 : 68} width="7" height={i === 2 ? 48 : 42} rx="2" fill="url(#candle)" stroke="#fff2cf" strokeWidth="0.5" />
          <path d={`M${x - 3.5} ${i === 2 ? 68 : 74} l3.5 4 3.5 -4 M${x - 3.5} ${i === 2 ? 86 : 92} l3.5 4 3.5 -4`} stroke="#8b6d3d" strokeWidth="0.8" fill="none" />
          <line x1={x} y1={i === 2 ? 60 : 66} x2={x} y2={i === 2 ? 63 : 69} stroke="#5c4324" strokeWidth="1" />
          <AnimatePresence>
            {lit ? (
              <motion.g
                key="flame"
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.2, y: -8 }}
                style={{ transformOrigin: `${x}px ${i === 2 ? 58 : 64}px` }}
              >
                <circle cx={x} cy={i === 2 ? 54 : 60} r="15" fill="url(#flameGlow)" className="animate-pulse-glow" />
                <motion.path
                  d={`M${x} ${i === 2 ? 42 : 48} C${x + 6} ${i === 2 ? 52 : 58} ${x + 4} ${i === 2 ? 60 : 66} ${x} ${i === 2 ? 60 : 66} C${x - 4} ${i === 2 ? 60 : 66} ${x - 6} ${i === 2 ? 52 : 58} ${x} ${i === 2 ? 42 : 48}Z`}
                  fill="#fff4ce"
                  animate={reducedMotion ? {} : { scaleY: [1, 1.16, 0.94, 1], scaleX: [1, 0.9, 1.08, 1] }}
                  transition={{ duration: 0.9 + i * 0.12, repeat: Infinity }}
                  style={{ transformOrigin: `${x}px ${i === 2 ? 60 : 66}px` }}
                />
              </motion.g>
            ) : (
              <motion.g key="smoke" initial={{ opacity: 0, y: 0 }} animate={{ opacity: [0, 0.5, 0], y: [-4, -32], x: [0, 6] }} transition={{ duration: 2.6, delay: i * 0.1, repeat: Infinity }}>
                <path d={`M${x} ${i === 2 ? 56 : 62} q-5 -8 2 -14 t-2 -14`} stroke="#d9cfb8" strokeWidth="1.2" fill="none" strokeLinecap="round" />
              </motion.g>
            )}
          </AnimatePresence>
        </g>
      ))}
    </svg>
  );
}

function FernFrondWrapper({ x, y, rotate }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`} opacity="0.75">
      <path d="M0 30 Q6 10 14 -10" stroke="#9ec29e" strokeWidth="1.2" fill="none" />
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M${2 + i * 3} ${26 - i * 9} q-10 -2 -12 -8 q8 0 12 5 M${3 + i * 3} ${23 - i * 9} q10 -4 12 -10 q-8 2 -12 7`} fill="#9ec29e" opacity="0.65" />
      ))}
    </g>
  );
}

export default function WishCake() {
  const { content, reducedMotion, triggerFx } = useExperience();
  const [lit, setLit] = useState(true);
  const [wished, setWished] = useState(false);

  const makeWish = () => {
    setLit(false);
    setWished(true);
    triggerFx("fireworks", { bursts: reducedMotion ? 0 : 6 });
    triggerFx("stars");
    triggerFx("butterflies", { count: reducedMotion ? 0 : 10 });
  };

  const relight = () => {
    setLit(true);
    setWished(false);
    triggerFx("stars");
  };

  return (
    <section
      id="cake"
      className="chapter"
      style={{ background: "radial-gradient(ellipse at 50% 55%, rgba(18,70,54,0.45), rgba(4,13,26,0.65) 75%)" }}
    >
      <SectionHeading
        num="07"
        label="A Moment Just for You"
        title="Make a birthday wish"
        subtitle="Close your eyes, think of something wonderful, and let the golden candles carry your wish into 2027."
      />

      <div className="w-full max-w-3xl mt-10 flex flex-col items-center text-center">
        <Reveal className="relative w-full flex justify-center">
          <div className="absolute w-[360px] h-[360px] rounded-full bg-[radial-gradient(circle,rgba(231,201,136,0.18),transparent_70%)] blur-2xl" />
          <motion.div
            animate={reducedMotion ? {} : { y: [0, -8, 0] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 w-full"
          >
            <CakeArt lit={lit} reducedMotion={reducedMotion} />
          </motion.div>
          <motion.div
            className="absolute top-4 left-[6%] z-20 pointer-events-none"
            animate={reducedMotion ? {} : { y: [0, -14, 0], rotate: [-6, 8, -6] }}
            transition={{ duration: 6, repeat: Infinity }}
          >
            <GoldenButterfly size={62} id="cake-bf1" />
          </motion.div>
          <motion.div
            className="absolute top-12 right-[4%] z-20 pointer-events-none"
            animate={reducedMotion ? {} : { y: [0, -12, 0], rotate: [6, -8, 6] }}
            transition={{ duration: 7, delay: 0.8, repeat: Infinity }}
          >
            <GoldenButterfly size={48} id="cake-bf2" />
          </motion.div>
        </Reveal>

        <Reveal delay={0.12} className="mt-6 flex flex-col items-center gap-5">
          <button type="button" onClick={lit ? makeWish : relight} className="btn-gold">
            {lit ? <Flame className="w-4 h-4" /> : <RotateCcw className="w-4 h-4" />}
            {lit ? "Make a Wish" : "Light the Candles Again"}
          </button>

          <AnimatePresence mode="wait">
            {wished ? (
              <motion.div
                key="surprise"
                initial={{ opacity: 0, y: 20, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7 }}
                className="glass-panel rounded-2xl px-6 md:px-10 py-6 max-w-xl"
              >
                <div className="flex items-center justify-center gap-2 text-gold mb-3">
                  <Sparkles className="w-4 h-4" />
                  <span className="eyebrow">Your wish is on its way ✦</span>
                </div>
                <p className="font-display italic text-[clamp(1.35rem,3vw,2rem)] text-gold-pale leading-snug">
                  “{content.cake.wishSurprise}”
                </p>
              </motion.div>
            ) : (
              <motion.p key="hint" exit={{ opacity: 0 }} className="font-serif italic text-ivory/50 text-base">
                Five golden candles · one extraordinary wish
              </motion.p>
            )}
          </AnimatePresence>
        </Reveal>
      </div>
    </section>
  );
}
