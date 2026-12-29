import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Sparkles, PartyPopper, RotateCcw } from "lucide-react";
import { Reveal } from "./Shared.jsx";
import { GoldenButterfly } from "./Art.jsx";
import { useExperience } from "../context/ExperienceContext.jsx";

/** Points sampled from the word SAHANA, animated from a scattered starfield. */
function buildStarTargets(name, width, height, mobile) {
  const off = document.createElement("canvas");
  off.width = width;
  off.height = height;
  const ctx = off.getContext("2d");
  const fontSize = Math.min(height * 0.72, width / (name.length * 0.72));
  ctx.fillStyle = "#fff";
  ctx.font = `600 ${fontSize}px "Cormorant Garamond", Georgia, serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(name, width / 2, height / 2);

  const img = ctx.getImageData(0, 0, width, height).data;
  const step = mobile ? 4 : 4;
  const points = [];
  for (let y = 0; y < height; y += step) {
    for (let x = 0; x < width; x += step) {
      const a = img[(y * width + x) * 4 + 3];
      if (a > 120 && Math.random() > (mobile ? 0.22 : 0.25)) {
        points.push({ x, y });
      }
    }
  }
  // Cap count for smooth mobile performance
  const max = mobile ? 600 : 950;
  if (points.length > max) {
    const stride = points.length / max;
    return Array.from({ length: max }, (_, i) => points[Math.floor(i * stride)]);
  }
  return points;
}

function StarNameCanvas({ name, reducedMotion, isMobile, replayKey }) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap) return;
    const ctx = canvas.getContext("2d");
    let w = wrap.clientWidth;
    const h = isMobile ? 170 : 230;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.2 : 1.8);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targets = buildStarTargets(name, w, h, isMobile);
    const stars = targets.map((t) => ({
      tx: t.x,
      ty: t.y,
      sx: Math.random() * w,
      sy: Math.random() * h,
      size: 0.9 + Math.random() * 1.5,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() > 0.55,
    }));

    let inView = false;
    let raf = 0;
    const start = performance.now();
    const duration = reducedMotion ? 1 : 2600;

    const observer = new IntersectionObserver(
      (entries) => { inView = entries[0]?.isIntersecting ?? false; },
      { threshold: 0.15 }
    );
    observer.observe(wrap);

    const ease = (t) => 1 - Math.pow(1 - t, 3);

    const render = (now) => {
      raf = requestAnimationFrame(render);
      if (!inView || document.hidden) return;
      ctx.clearRect(0, 0, w, h);
      const p = Math.min(1, (now - start) / duration);
      const e = ease(p);
      const time = now * 0.0012;
      for (const s of stars) {
        const x = s.sx + (s.tx - s.sx) * e;
        const y = s.sy + (s.ty - s.sy) * e;
        const drift = reducedMotion ? 0 : Math.sin(time + s.phase) * (p < 1 ? 3 : 1.1);
        const twinkle = reducedMotion ? 0.9 : 0.55 + 0.45 * Math.sin(time * 2.2 + s.phase);
        ctx.globalAlpha = twinkle * (0.5 + 0.5 * p);
        ctx.fillStyle = s.gold ? "#f9e3a6" : "#fff8e7";
        ctx.shadowColor = "#e7c988";
        ctx.shadowBlur = s.size > 1.8 ? 8 : 4;
        ctx.beginPath();
        ctx.arc(x + drift, y + drift * 0.6, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    };
    raf = requestAnimationFrame(render);

    const onResize = () => {
      const newW = wrap.clientWidth;
      if (Math.abs(newW - w) < 5) return;
      w = newW;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const newTargets = buildStarTargets(name, w, h, isMobile);
      stars.length = 0;
      newTargets.forEach((t) => stars.push({
        tx: t.x, ty: t.y, sx: Math.random() * w, sy: Math.random() * h,
        size: 0.9 + Math.random() * 1.5, phase: Math.random() * Math.PI * 2,
        gold: Math.random() > 0.55,
      }));
    };
    window.addEventListener("resize", onResize, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [name, reducedMotion, isMobile, replayKey]);

  return (
    <div ref={wrapRef} className="w-full max-w-2xl mx-auto">
      <canvas ref={canvasRef} aria-label={`Stars forming the name ${name}`} role="img" />
    </div>
  );
}

export default function Finale() {
  const { content, reducedMotion, isMobile, triggerFx } = useExperience();
  const [replayKey, setReplayKey] = useState(0);
  const [finaleBurst, setFinaleBurst] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const el = document.getElementById("finale");
      if (!el || finaleBurst) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.65) {
        setFinaleBurst(true);
        triggerFx("fireworks", { bursts: reducedMotion ? 0 : 6 });
        triggerFx("butterflies", { count: reducedMotion ? 0 : 12 });
        triggerFx("petals");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [finaleBurst, reducedMotion, triggerFx]);

  return (
    <section
      id="finale"
      className="chapter relative overflow-hidden"
      style={{ background: "radial-gradient(ellipse at 50% 35%, #0b2b3c 0%, #061828 45%, #020912 100%)" }}
    >
      {/* Moon glow & drifting butterflies */}
      <div className="absolute top-[4%] left-1/2 -translate-x-1/2 w-72 h-72 rounded-full bg-gold/10 blur-[100px] pointer-events-none" />
      <motion.div
        className="absolute top-[10%] left-[8%] pointer-events-none opacity-85"
        animate={reducedMotion ? {} : { x: [0, 40, 0], y: [0, -30, 0], rotate: [-8, 8, -8] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      >
        <GoldenButterfly size={74} id="fin-bf1" />
      </motion.div>
      <motion.div
        className="absolute top-[22%] right-[6%] pointer-events-none opacity-80"
        animate={reducedMotion ? {} : { x: [0, -45, 0], y: [0, -25, 0], rotate: [8, -8, 8] }}
        transition={{ duration: 13, delay: 0.6, repeat: Infinity, ease: "easeInOut" }}
      >
        <GoldenButterfly size={64} id="fin-bf2" />
      </motion.div>
      <motion.div
        className="absolute bottom-[16%] left-[14%] pointer-events-none opacity-60"
        animate={reducedMotion ? {} : { x: [0, 30, 0], y: [0, -20, 0] }}
        transition={{ duration: 12, delay: 1.2, repeat: Infinity }}
      >
        <GoldenButterfly size={48} id="fin-bf3" />
      </motion.div>

      <Reveal className="text-center relative z-10 w-full max-w-4xl">
        <p className="eyebrow mb-4">✦ Epilogue · Written in the stars ✦</p>
        <StarNameCanvas name={content.finale.starName} reducedMotion={reducedMotion} isMobile={isMobile} replayKey={replayKey} />
        <div className="hairline-gold max-w-md mx-auto my-6" />
        <p className="font-display italic text-[clamp(1.4rem,3.4vw,2.3rem)] text-ivory/90 leading-snug">
          “{content.finale.quote1}”
        </p>
        <p className="font-serif text-[clamp(1rem,2vw,1.25rem)] text-ivory/65 mt-4">
          “{content.finale.quote2}”
        </p>

        <div className="mt-12">
          <h3 className="font-display text-[clamp(2.5rem,7vw,5rem)] leading-[1.02] gold-text font-medium">
            {content.finale.greeting1}
          </h3>
          <p className="font-display italic text-[clamp(1.6rem,4vw,2.8rem)] text-gold-pale mt-2">
            {content.finale.greeting2}
          </p>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => triggerFx("fireworks", { bursts: reducedMotion ? 0 : 7 })}
            className="btn-gold"
          >
            <PartyPopper className="w-4 h-4" />
            Golden Fireworks
          </button>
          <button
            type="button"
            onClick={() => {
              setReplayKey((k) => k + 1);
              triggerFx("stars");
            }}
            className="btn-ghost"
          >
            <RotateCcw className="w-3.5 h-3.5 text-gold" />
            Replay the Stars
          </button>
        </div>

        <div className="mt-14 flex flex-col items-center gap-2 opacity-60">
          <Sparkles className="w-4 h-4 text-gold" />
          <span className="text-[0.62rem] uppercase tracking-[0.32em] text-ivory/60">
            Made with wonder by {content.friendName} · 01·01·2027
          </span>
        </div>
      </Reveal>
    </section>
  );
}
