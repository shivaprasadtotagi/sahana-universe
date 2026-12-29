import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, ImagePlus, Trash2, RotateCcw, Check, SlidersHorizontal } from "lucide-react";
import { useExperience, fileToDataUrl } from "../context/ExperienceContext.jsx";
import { DEFAULT_CONTENT } from "../data/content.js";

function Field({ label, value, onChange, multiline = false }) {
  return (
    <label className="block mb-4">
      <span className="block text-[0.62rem] uppercase tracking-[0.2em] text-gold/80 mb-1.5">{label}</span>
      {multiline ? (
        <textarea
          rows={3}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg bg-midnight/60 border border-gold/25 px-3 py-2 text-sm text-ivory font-serif focus:border-gold/70 outline-none resize-y"
        />
      ) : (
        <input
          type="text"
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-lg bg-midnight/60 border border-gold/25 px-3 py-2 text-sm text-ivory font-serif focus:border-gold/70 outline-none"
        />
      )}
    </label>
  );
}

export default function CustomizeDrawer({ open, onClose }) {
  const { content, updateContent, setGalleryItem, resetContent } = useExperience();
  const [tab, setTab] = useState("photos");
  const [savedFlash, setSavedFlash] = useState(false);
  const inputRefs = useRef({});

  const flash = () => {
    setSavedFlash(true);
    setTimeout(() => setSavedFlash(false), 1200);
  };

  const edit = (path, value) => {
    updateContent(path, value);
    flash();
  };

  const handlePhoto = async (id, file) => {
    if (!file) return;
    try {
      const src = await fileToDataUrl(file);
      setGalleryItem(id, { src });
      flash();
    } catch (err) {
      console.warn(err);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-midnight/75 backdrop-blur-sm flex justify-end"
          onClick={onClose}
        >
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#061b22]/95 border-l border-gold/30 flex flex-col shadow-2xl"
            aria-label="Customize birthday content"
          >
            <div className="flex items-center justify-between px-6 py-5 border-b border-gold/20">
              <div className="flex items-center gap-2.5">
                <SlidersHorizontal className="w-4 h-4 text-gold" />
                <h2 className="font-display text-2xl text-gold-pale">Customize the Gift</h2>
              </div>
              <button type="button" onClick={onClose} aria-label="Close customize panel" className="btn-ghost !p-2">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex gap-2 px-6 pt-4 pb-3 border-b border-gold/15">
              {[
                { id: "photos", label: "Photographs" },
                { id: "messages", label: "Messages" },
                { id: "letter", label: "Letter" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`px-3 py-1.5 rounded-full text-[0.65rem] uppercase tracking-[0.14em] transition-colors ${
                    tab === t.id ? "bg-gold/25 border border-gold/60 text-gold-pale" : "border border-gold/20 text-ivory/55 hover:text-gold"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {tab === "photos" && (
                <>
                  <p className="text-xs text-ivory/55 mb-5 leading-relaxed">
                    Upload Sahana's real photographs into the Polaroid frames. Images are resized and saved in this browser only.
                  </p>
                  {content.gallery.map((item, i) => (
                    <div key={item.id} className="glass-soft rounded-xl p-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-16 rounded overflow-hidden bg-emerald-deep/60 border border-gold/25 flex items-center justify-center shrink-0">
                          {item.src ? (
                            <img src={item.src} alt={item.caption} className="w-full h-full object-cover" />
                          ) : (
                            <ImagePlus className="w-5 h-5 text-gold/60" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="block text-[0.6rem] uppercase tracking-[0.18em] text-gold/70">Frame {i + 1}</span>
                          <input
                            type="text"
                            value={item.caption}
                            onChange={(e) => setGalleryItem(item.id, { caption: e.target.value })}
                            className="w-full mt-1 bg-transparent border-b border-gold/25 font-hand text-lg text-ivory outline-none focus:border-gold"
                            aria-label={`Caption for frame ${i + 1}`}
                          />
                        </div>
                        <div className="flex flex-col gap-1.5">
                          <button
                            type="button"
                            onClick={() => inputRefs.current[item.id]?.click()}
                            className="btn-ghost !px-2.5 !py-1.5 !text-[0.6rem]"
                            title="Upload photograph"
                          >
                            <ImagePlus className="w-3.5 h-3.5" />
                          </button>
                          {item.src && (
                            <button
                              type="button"
                              onClick={() => setGalleryItem(item.id, { src: "" })}
                              className="btn-ghost !px-2.5 !py-1.5 !text-[0.6rem]"
                              title="Remove photograph"
                            >
                              <Trash2 className="w-3.5 h-3.5 text-rose-300" />
                            </button>
                          )}
                        </div>
                        <input
                          ref={(el) => { inputRefs.current[item.id] = el; }}
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handlePhoto(item.id, e.target.files?.[0])}
                        />
                      </div>
                    </div>
                  ))}
                </>
              )}

              {tab === "messages" && (
                <>
                  <Field label="Birthday greeting" value={content.countdown.greetingTitle} onChange={(v) => edit("countdown.greetingTitle", v)} />
                  <Field label="New Year greeting" value={content.countdown.greetingSubtitle} onChange={(v) => edit("countdown.greetingSubtitle", v)} />
                  <Field label="Midnight tagline" value={content.countdown.greetingQuote} onChange={(v) => edit("countdown.greetingQuote", v)} multiline />
                  <p className="eyebrow !text-[0.6rem] mt-6 mb-3">Animal wishes</p>
                  {Object.entries(DEFAULT_CONTENT.creatures).map(([key, def]) => (
                    <Field
                      key={key}
                      label={def.label}
                      value={content.creatures[key]?.message}
                      onChange={(v) => edit(`creatures.${key}.message`, v)}
                      multiline
                    />
                  ))}
                  <Field label="Cake wish surprise" value={content.cake.wishSurprise} onChange={(v) => edit("cake.wishSurprise", v)} multiline />
                  <Field label="Publication message" value={content.lab.publishSuccess} onChange={(v) => edit("lab.publishSuccess", v)} />
                </>
              )}

              {tab === "letter" && (
                <>
                  <Field label="Salutation" value={content.letter.salutation} onChange={(v) => edit("letter.salutation", v)} />
                  {content.letter.paragraphs.map((p, i) => (
                    <Field
                      key={i}
                      label={`Paragraph ${i + 1}`}
                      value={p}
                      onChange={(v) => {
                        const next = [...content.letter.paragraphs];
                        next[i] = v;
                        edit("letter.paragraphs", next);
                      }}
                      multiline
                    />
                  ))}
                  <Field label="Closing" value={content.letter.closing} onChange={(v) => edit("letter.closing", v)} />
                  <Field label="Signature" value={content.letter.signature} onChange={(v) => edit("letter.signature", v)} />
                  <Field label="PhD tribute · Paragraph 1" value={content.phd.message1} onChange={(v) => edit("phd.message1", v)} multiline />
                  <Field label="PhD tribute · Paragraph 2" value={content.phd.message2} onChange={(v) => edit("phd.message2", v)} multiline />
                </>
              )}
            </div>

            <div className="px-6 py-4 border-t border-gold/20 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  if (window.confirm("Reset all messages and photographs to the original gift?")) {
                    resetContent();
                    flash();
                  }
                }}
                className="btn-ghost !text-[0.62rem]"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset all
              </button>
              <span className="flex items-center gap-1.5 text-[0.62rem] uppercase tracking-[0.16em] text-gold/75">
                <Check className={`w-3.5 h-3.5 transition-opacity ${savedFlash ? "opacity-100" : "opacity-40"}`} />
                {savedFlash ? "Saved" : "Auto-saved"}
              </span>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
