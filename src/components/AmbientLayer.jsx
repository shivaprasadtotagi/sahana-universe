import React, { useEffect, useRef, useState } from "react";
import { FireflySprite, FallingLeaf, FernFrond } from "./Art.jsx";
import { useExperience } from "../context/ExperienceContext.jsx";

/** DOM-based fireflies, drifting leaves, and constellation filigree. */
export default function AmbientLayer() {
  const { reducedMotion, isMobile, entered } = useExperience();
  const [fireflies, setFireflies] = useState([]);
  const [leaves, setLeaves] = useState([]);

  useEffect(() => {
    const fCount = isMobile ? 16 : 30;
    const lCount = isMobile ? 4 : 8;
    setFireflies(
      Array.from({ length: fCount }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        size: 10 + Math.random() * 16,
        dx: (Math.random() - 0.5) * 90,
        dy: -30 - Math.random() * 90,
        duration: 9 + Math.random() * 11,
        delay: -Math.random() * 14,
        opacity: 0.35 + Math.random() * 0.55,
      }))
    );
    setLeaves(
      Array.from({ length: lCount }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        size: 16 + Math.random() * 16,
        duration: 16 + Math.random() * 14,
        delay: -Math.random() * 20,
        opacity: 0.16 + Math.random() * 0.18,
      }))
    );
  }, [isMobile]);

  return (
    <div className="fixed inset-0 z-[2] pointer-events-none overflow-hidden" aria-hidden="true">
      {/* Emerald & midnight nebula washes */}
      <div
        className="absolute -top-40 -left-40 w-[70vw] h-[70vw] rounded-full blur-[120px] opacity-30"
        style={{ background: "radial-gradient(circle, #12543f 0%, transparent 70%)" }}
      />
      <div
        className="absolute bottom-[-30vh] right-[-20vw] w-[70vw] h-[70vw] rounded-full blur-[130px] opacity-25"
        style={{ background: "radial-gradient(circle, #c49c55 0%, transparent 70%)" }}
      />

      {/* DOM fireflies with organic drift */}
      {!reducedMotion &&
        fireflies.map((f) => (
          <div
            key={`ff-${f.id}`}
            className="absolute will-change-transform"
            style={{
              left: f.left,
              top: f.top,
              opacity: f.opacity,
              animation: `firefly-drift ${f.duration}s ease-in-out ${f.delay}s infinite alternate`,
              ["--dx"]: `${f.dx}px`,
              ["--dy"]: `${f.dy}px`,
            }}
          >
            <FireflySprite size={f.size} />
          </div>
        ))}

      {/* Falling leaves */}
      {!reducedMotion &&
        leaves.map((l) => (
          <div
            key={`leaf-${l.id}`}
            className="absolute -top-20 will-change-transform"
            style={{
              left: l.left,
              opacity: l.opacity,
              animation: `leaf-fall ${l.duration}s linear ${l.delay}s infinite`,
            }}
          >
            <FallingLeaf
              style={{ width: l.size, height: l.size * 1.5 }}
              color={l.id % 2 ? "#9ec29e" : "#c8a96a"}
            />
          </div>
        ))}

      {/* Corner botanical filigree once inside */}
      <FernFrond className="absolute -left-6 bottom-[-10px] w-28 md:w-40 opacity-30 hidden md:block" opacity={0.45} />
      <FernFrond className="absolute -right-6 top-[18%] w-28 md:w-40 opacity-25 hidden md:block rotate-180" opacity={0.4} />

      {/* Fixed atmospheric texture */}
      <div className="grain-overlay" />
      <div className="vignette-overlay" />

      <style>{`
        @keyframes firefly-drift {
          0% { transform: translate3d(0, 0, 0) scale(0.85); opacity: 0.25; }
          50% { opacity: 0.95; }
          100% { transform: translate3d(var(--dx), var(--dy), 0) scale(1.15); opacity: 0.35; }
        }
        @keyframes leaf-fall {
          0% { transform: translate3d(0, -5vh, 0) rotate(0deg); }
          33% { transform: translate3d(40px, 35vh, 0) rotate(110deg); }
          66% { transform: translate3d(-30px, 70vh, 0) rotate(230deg); }
          100% { transform: translate3d(25px, 112vh, 0) rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

/** Custom desktop cursor halo that responds to hover over interactive elements. */
export function CustomCursor() {
  const haloRef = useRef(null);
  const dotRef = useRef(null);
  const { reducedMotion } = useExperience();

  useEffect(() => {
    if (reducedMotion || window.matchMedia("(hover: none)").matches) return;
    const halo = haloRef.current;
    const dot = dotRef.current;
    if (!halo || !dot) return;
    let x = -100, y = -100, hx = -100, hy = -100;
    let raf = 0;

    const onMove = (e) => {
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate3d(${x - 2.5}px, ${y - 2.5}px, 0)`;
      const interactive = e.target?.closest?.("button, a, input, textarea, [data-interactive]");
      halo.classList.toggle("is-active", Boolean(interactive));
    };
    const loop = () => {
      hx += (x - hx) * 0.16;
      hy += (y - hy) * 0.16;
      const size = halo.classList.contains("is-active") ? 70 : 42;
      halo.style.transform = `translate3d(${hx - size / 2}px, ${hy - size / 2}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;
  return (
    <>
      <div ref={haloRef} className="cursor-halo" />
      <div ref={dotRef} className="cursor-dot" />
    </>
  );
}
