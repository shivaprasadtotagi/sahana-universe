import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useExperience } from "../context/ExperienceContext.jsx";

/** Cinematic fade + rise on scroll, respecting reduced motion. */
export function Reveal({ children, delay = 0, y = 36, className = "", once = true }) {
  const { reducedMotion } = useExperience();
  if (reducedMotion) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.15 }}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** Elegant chapter header with roman-style numeral and gold hairlines. */
export function SectionHeading({ num, label, title, subtitle, align = "center", className = "" }) {
  return (
    <Reveal className={`w-full max-w-3xl ${align === "center" ? "text-center mx-auto" : ""} ${className}`}>
      <div className={`flex items-center gap-4 mb-5 ${align === "center" ? "justify-center" : "justify-start"}`}>
        <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-gold/70" />
        <span className="eyebrow">{num ? `${num} · ` : ""}{label}</span>
        <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-gold/70" />
      </div>
      {title && (
        <h2 className="font-display text-[clamp(2.6rem,6.5vw,5.2rem)] leading-[1.02] font-medium tracking-tight text-ivory">
          {title}
        </h2>
      )}
      {subtitle && (
        <p className="mt-5 font-serif italic text-[clamp(1.05rem,2vw,1.35rem)] text-ivory/70 leading-relaxed">
          {subtitle}
        </p>
      )}
      <div className="hairline-gold mt-8 max-w-md mx-auto opacity-60" />
    </Reveal>
  );
}

/** Scroll-driven parallax container. */
export function Parallax({ children, speed = 60, className = "", style = {} }) {
  const ref = useRef(null);
  const { reducedMotion } = useExperience();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-speed, speed]);
  return (
    <motion.div ref={ref} style={{ ...style, y: reducedMotion ? 0 : y }} className={className}>
      {children}
    </motion.div>
  );
}

/** Subtle twinkling constellation line motif. */
export function ConstellationMotif({ className = "", color = "#e7c988" }) {
  return (
    <svg viewBox="0 0 260 160" className={className} fill="none" aria-hidden="true">
      <path d="M18 118 L62 74 L112 96 L156 38 L206 58 L242 20" stroke={color} strokeWidth="0.7" opacity="0.35" strokeDasharray="3 5" />
      <path d="M62 74 L90 26 L156 38 M112 96 L138 140 L206 110" stroke={color} strokeWidth="0.5" opacity="0.2" />
      {[[18,118],[62,74],[112,96],[156,38],[206,58],[242,20],[90,26],[138,140],[206,110]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2.4 : 1.5} fill="#fff6de" opacity="0.85" className="animate-pulse-glow" style={{ animationDelay: `${i * 0.4}s` }} />
      ))}
    </svg>
  );
}
