import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ImagePlus, Pencil, Check } from "lucide-react";
import { SectionHeading, Reveal } from "./Shared.jsx";
import { PressedFlower, FernFrond, GoldenButterfly } from "./Art.jsx";
import { useExperience, fileToDataUrl } from "../context/ExperienceContext.jsx";

function Polaroid({ item, onUpload, onCaptionChange, tilt, reducedMotion }) {
  const inputRef = useRef(null);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(item.caption);
  const [busy, setBusy] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    try {
      const dataUrl = await fileToDataUrl(file);
      onUpload(item.id, dataUrl);
    } catch (err) {
      console.warn("Upload failed:", err);
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, rotate: tilt - 3 }}
      whileInView={{ opacity: 1, y: 0, rotate: tilt }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      whileHover={reducedMotion ? {} : { rotate: 0, y: -8, scale: 1.02 }}
      className="relative bg-[#fbf7ec] p-2.5 pb-10 rounded-[3px] shadow-[0_18px_45px_rgba(20,14,6,0.38)] border border-[#d9cbb0] max-w-[260px] w-full mx-auto"
    >
      {/* Washi tape corner */}
      <span
        className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-5 bg-[#e7c988]/55 rotate-[-3deg] shadow-sm"
        style={{ backdropFilter: "blur(1px)" }}
      />
      <input ref={inputRef} type="file" accept="image/*" className="hidden" onChange={handleFile} />
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="relative w-full aspect-[4/5] overflow-hidden bg-gradient-to-br from-[#d8e2d4] via-[#e6dcc2] to-[#c9d6c6] flex flex-col items-center justify-center text-[#4c5c4b] group"
        aria-label={`Upload photograph for ${item.caption}`}
        title="Click to upload Sahana's photograph"
      >
        {item.src ? (
          <img src={item.src} alt={item.caption} className="w-full h-full object-cover" />
        ) : (
          <>
            <FernFrond className="absolute -left-4 bottom-0 w-20 opacity-40" color="#6e8c6a" />
            <FernFrond className="absolute -right-4 top-0 w-20 opacity-30 rotate-180" color="#6e8c6a" />
            <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
              <ImagePlus className="w-7 h-7 opacity-70 group-hover:scale-110 transition-transform" />
              <span className="font-specimen text-[0.72rem] uppercase tracking-[0.16em]">Photo placeholder</span>
              <span className="font-hand text-base leading-tight opacity-80">{item.note}</span>
              <span className="mt-1 text-[0.6rem] uppercase tracking-[0.18em] opacity-65 border-b border-current">
                {busy ? "Preparing…" : "Click to upload"}
              </span>
            </div>
          </>
        )}
        <span className="absolute bottom-2 right-2 p-1.5 rounded-full bg-[#fbf7ec]/85 opacity-0 group-hover:opacity-100 transition-opacity shadow">
          <ImagePlus className="w-3.5 h-3.5 text-[#5c4324]" />
        </span>
      </button>

      <div className="mt-2.5 flex items-end justify-between gap-2 px-1">
        <div className="min-w-0 flex-1">
          {editing ? (
            <div className="flex items-center gap-1">
              <input
                autoFocus
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    onCaptionChange(item.id, draft);
                    setEditing(false);
                  }
                  if (e.key === "Escape") {
                    setDraft(item.caption);
                    setEditing(false);
                  }
                }}
                className="w-full bg-white/70 border border-[#8b6d3d]/50 rounded px-1.5 py-0.5 font-hand text-lg text-[#4a361f] outline-none"
              />
              <button
                type="button"
                onClick={() => {
                  onCaptionChange(item.id, draft);
                  setEditing(false);
                }}
                aria-label="Save caption"
                className="text-[#5c4324]"
              >
                <Check className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => {
                setDraft(item.caption);
                setEditing(true);
              }}
              className="group flex items-center gap-1.5 text-left w-full"
              title="Edit caption"
            >
              <span className="handwriting text-[1.25rem] truncate">{item.caption}</span>
              <Pencil className="w-3 h-3 opacity-0 group-hover:opacity-70 shrink-0" />
            </button>
          )}
          <span className="block font-specimen text-[0.55rem] tracking-[0.18em] uppercase text-[#8b7554] mt-0.5">
            {item.date}
          </span>
        </div>
      </div>
    </motion.div>
  );
}

export default function MemoryGallery() {
  const { content, reducedMotion, setGalleryItem, triggerFx } = useExperience();
  const photos = content.gallery;
  const spreads = Math.ceil(photos.length / 2);
  const [page, setPage] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (next) => {
    if (next < 0 || next >= spreads) return;
    setDirection(next > page ? 1 : -1);
    setPage(next);
    triggerFx("stars");
  };

  const current = photos.slice(page * 2, page * 2 + 2);

  return (
    <section
      id="gallery"
      className="chapter overflow-hidden"
      style={{ background: "radial-gradient(ellipse at 50% 40%, rgba(16,64,52,0.42), rgba(4,13,26,0.6) 75%)" }}
    >
      <SectionHeading
        num="06"
        label="The Naturalist's Field Journal"
        title="Pressed moments & memories"
        subtitle="An album waiting for Sahana's own photographs. Click any frame to add a memory — or edit its handwritten caption."
      />

      <Reveal delay={0.1} className="w-full max-w-5xl mt-14">
        <div className="relative">
          {/* Open journal book */}
          <div className="field-paper rounded-lg p-5 md:p-10 relative border border-[#9c8050]/50">
            <div className="absolute inset-3 border border-[#8b6d3d]/25 pointer-events-none" />
            {/* Center spine */}
            <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-transparent via-[#8b6d3d]/25 to-transparent pointer-events-none" />
            <div className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-[1px] w-[2px] bg-[#7c5f36]/35 pointer-events-none" />

            <div className="flex items-center justify-between border-b border-[#8b6d3d]/40 pb-3 mb-6 relative z-10">
              <span className="font-specimen text-[0.7rem] md:text-[0.8rem] tracking-[0.2em] text-[#6b5230]">
                FIELD JOURNAL · SAHANA
              </span>
              <span className="handwriting text-lg text-[#6b5230]">Page {page + 1} of {spreads}</span>
            </div>

            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={page}
                custom={direction}
                initial={{ opacity: 0, rotateY: direction * 22, x: direction * 40 }}
                animate={{ opacity: 1, rotateY: 0, x: 0 }}
                exit={{ opacity: 0, rotateY: direction * -22, x: direction * -40 }}
                transition={{ duration: reducedMotion ? 0.01 : 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{ perspective: 1400 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center min-h-[420px] relative z-10"
              >
                {current.map((item, i) => (
                  <div key={item.id} className={`relative flex items-center justify-center ${i === 1 ? "md:pt-8" : ""}`}>
                    <Polaroid
                      item={item}
                      tilt={i === 0 ? -3.5 : 3}
                      reducedMotion={reducedMotion}
                      onUpload={(id, src) => {
                        setGalleryItem(id, { src });
                        triggerFx("stars");
                      }}
                      onCaptionChange={(id, caption) => setGalleryItem(id, { caption })}
                    />
                  </div>
                ))}
                {/* Pressed flowers & annotations on the page */}
                <PressedFlower className="absolute -bottom-2 left-0 w-16 h-20 opacity-60 pointer-events-none rotate-12" />
                <div className="absolute bottom-3 right-1 handwriting text-base -rotate-3 pointer-events-none opacity-70 hidden sm:block">
                  collected with love ✦
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="mt-8 flex items-center justify-center gap-5 relative z-10">
              <button
                type="button"
                onClick={() => go(page - 1)}
                disabled={page === 0}
                className="btn-ghost !p-2.5 disabled:opacity-30 !border-[#8b6d3d]/50 !bg-[#0c3a2f]/10 !text-[#3a2713]"
                aria-label="Previous journal page"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <div className="flex items-center gap-2">
                {Array.from({ length: spreads }, (_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Go to page ${i + 1}`}
                    className={`w-2 h-2 rounded-full transition-all ${i === page ? "bg-[#8b6d3d] scale-125" : "bg-[#8b6d3d]/35"}`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => go(page + 1)}
                disabled={page === spreads - 1}
                className="btn-ghost !p-2.5 disabled:opacity-30 !border-[#8b6d3d]/50 !bg-[#0c3a2f]/10 !text-[#3a2713]"
                aria-label="Next journal page"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <motion.div
            className="absolute -top-10 -right-6 pointer-events-none opacity-80"
            animate={reducedMotion ? {} : { y: [0, -10, 0], rotate: [-5, 5, -5] }}
            transition={{ duration: 6, repeat: Infinity }}
          >
            <GoldenButterfly size={64} id="gallery-bf" />
          </motion.div>
        </div>
        <p className="mt-6 text-center text-[0.62rem] uppercase tracking-[0.26em] text-gold/55">
          No invented photographs · Every frame is ready for your real memories
        </p>
      </Reveal>
    </section>
  );
}
