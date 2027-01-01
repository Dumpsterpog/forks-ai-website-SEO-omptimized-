"use client";

// The nav's Create button opens this: everything a student can make, each one
// a way into the dashboard. Every choice goes to dashboard.forksai.app, which
// signs them in as late as it can, and is logged as its own signup click so
// the admin panel shows which tool brought people in.
//
// AI Podcasts is not here: it was taken out of the app on 9 Nov 2026 and its
// address now opens the dashboard.

import { useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";

const INK = "#11002e";
const LIME = "#CCFF00";
const LINE = "#E7E4EE";
const MUTED = "#5B4F72";
const FONT = "'DM Sans', sans-serif";

const GROUPS = [
  {
    head: "Let AI make it",
    items: [
      { key: "ai_flashcards", title: "AI flashcards", line: "Upload a PDF, slides or photos of notes. The deck builds itself.", img: "card_index_dividers", bg: LIME },
      { key: "ai_notes", title: "AI notes", line: "Turn a chapter into clear notes in the style you like.", img: "memo", bg: "#84E8A6" },
      { key: "ai_tutor", title: "AI tutor", line: "Miso teaches your PDF on a board, out loud.", img: "brain", bg: "#93A5F0" },
    ],
  },
  {
    head: "Make it yourself",
    items: [
      { key: "manual_flashcards", title: "Flashcards", line: "Write your own deck, card by card.", img: "page_facing_up", bg: "#fff" },
      { key: "manual_notes", title: "Notes", line: "Write your own notes from scratch.", img: "spiral_notepad", bg: "#fff" },
    ],
  },
];

const MotionDiv = motion.div;

export default function CreatePopup({ open, onClose, onPick }) {
  const reduce = useReducedMotion();
  const firstRef = useRef(null);
  const panelRef = useRef(null);

  // Escape closes; the page behind stays still; focus starts on the first
  // choice, stays inside the pop-up, and goes back to Create on close.
  useEffect(() => {
    if (!open) return undefined;
    const back = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => firstRef.current?.focus(), 30);
    const onKey = (e) => {
      if (e.key === "Escape") { e.preventDefault(); onClose(); return; }
      if (e.key !== "Tab" || !panelRef.current) return;
      const els = panelRef.current.querySelectorAll("button");
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      back?.focus?.();
    };
  }, [open, onClose]);

  let n = 0;
  return (
    <>
      <AnimatePresence>
        {open && (
          <MotionDiv
            key="scrim"
            className="cp-scrim"
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
          >
            <MotionDiv
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="cp-title"
              className="cp-panel"
              initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 32 }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16 }}>
                <div>
                  <h2 id="cp-title" style={{ margin: 0, fontWeight: 800, fontSize: "clamp(26px, 3vw, 34px)", letterSpacing: "-0.03em", lineHeight: 1.1 }}>What do you want to make?</h2>
                  <p style={{ margin: "8px 0 0", fontSize: 16, color: MUTED }}>Free to start. You&apos;ll sign in with Google on the next screen.</p>
                </div>
                <button type="button" onClick={onClose} aria-label="Close" className="cp-close"><X size={20} aria-hidden="true" /></button>
              </div>

              {GROUPS.map((g) => (
                <section key={g.head} aria-label={g.head} style={{ marginTop: 26 }}>
                  <h3 style={{ margin: "0 0 12px", fontWeight: 700, fontSize: 17 }}>{g.head}</h3>
                  <div className={`cp-grid cp-grid-${g.items.length}`}>
                    {g.items.map((it) => {
                      const i = n++;
                      return (
                        <button
                          key={it.key}
                          ref={i === 0 ? firstRef : undefined}
                          type="button"
                          onClick={() => onPick(it.key)}
                          className="cp-tile"
                          style={{ background: it.bg, borderColor: it.bg === "#fff" ? LINE : it.bg }}
                        >
                          <img src={`/emoji/${it.img}.webp`} alt="" aria-hidden="true" width={72} height={72} className="cp-img" />
                          <span style={{ display: "flex", flexDirection: "column", gap: 4, minWidth: 0 }}>
                            <span style={{ fontWeight: 800, fontSize: 19, letterSpacing: "-0.01em" }}>{it.title}</span>
                            <span style={{ fontSize: 14.5, lineHeight: 1.45, color: it.bg === "#fff" ? MUTED : INK, opacity: it.bg === "#fff" ? 1 : 0.8 }}>{it.line}</span>
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))}
            </MotionDiv>
          </MotionDiv>
        )}
      </AnimatePresence>
        <style>{`
          .cp-scrim { position: fixed; inset: 0; z-index: 80; background: rgba(17,0,46,0.32); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); display: grid; place-items: center; padding: 24px; overflow-y: auto; }
          .cp-panel { width: 100%; max-width: 820px; background: #FAFAF5; color: ${INK}; border-radius: 32px; padding: 34px; box-sizing: border-box; font-family: ${FONT}; }
          .cp-close { flex-shrink: 0; width: 44px; height: 44px; border-radius: 50%; border: 2px solid ${LINE}; background: #fff; color: ${INK}; display: grid; place-items: center; cursor: pointer; transition: background .2s; }
          .cp-close:hover { background: #F3F0FA; }
          .cp-grid { display: grid; gap: 12px; }
          .cp-grid-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
          .cp-grid-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .cp-tile { display: flex; flex-direction: column; align-items: flex-start; gap: 14px; text-align: left; padding: 20px; border-radius: 24px; border: 2px solid; color: ${INK}; font-family: ${FONT}; cursor: pointer; transition: filter .2s, border-color .2s; }
          .cp-tile:hover { filter: brightness(0.97); }
          .cp-tile:focus-visible, .cp-close:focus-visible { outline: 3px solid ${INK}; outline-offset: 3px; }
          .cp-grid-2 .cp-tile { flex-direction: row; align-items: center; }
          .cp-grid-2 .cp-img { width: 56px; height: 56px; }
          .cp-img { flex-shrink: 0; }
          @media (max-width: 680px) {
            .cp-scrim { place-items: end center; padding: 0; }
            .cp-panel { border-radius: 28px 28px 0 0; padding: 24px 18px 28px; max-height: 92vh; overflow-y: auto; }
            .cp-grid-3, .cp-grid-2 { grid-template-columns: 1fr; }
            .cp-tile { flex-direction: row !important; align-items: center !important; padding: 14px 16px; border-radius: 20px; }
            .cp-img { width: 52px !important; height: 52px !important; }
          }
        `}</style>
    </>
  );
}
