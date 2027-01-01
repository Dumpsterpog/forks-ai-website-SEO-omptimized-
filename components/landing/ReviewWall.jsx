"use client";

// The reviews students sent in, as a wall of cards: most white, a few in the
// hero's colours so the wall reads as one piece with the page. Filters by the
// language the review was written in, and opens to all of them on request.

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStill } from "@/lib/useStill";
import { REVIEWS, LANGS } from "@/components/landing/reviews";

const INK = "#11002e";
const LIME = "#CCFF00";
const LINE = "#E7E4EE";
const MUTED = "#5B4F72";
const FONT = "'DM Sans', sans-serif";
const FIRST = 9;

// Card colours, in turn: a coloured card every few, never two side by side.
const TONES = [
  { bg: "#fff", border: LINE, avatar: INK, avatarInk: LIME },
  { bg: LIME, border: LIME, avatar: INK, avatarInk: LIME },
  { bg: "#fff", border: LINE, avatar: "#93A5F0", avatarInk: INK },
  { bg: "#fff", border: LINE, avatar: "#84E8A6", avatarInk: INK },
  { bg: "#93A5F0", border: "#93A5F0", avatar: INK, avatarInk: "#fff" },
  { bg: "#fff", border: LINE, avatar: LIME, avatarInk: INK },
  { bg: "#84E8A6", border: "#84E8A6", avatar: INK, avatarInk: LIME },
  { bg: "#fff", border: LINE, avatar: INK, avatarInk: LIME },
];

const initials = (name) => name.replace(/[^\p{L}\s]/gu, "").trim().split(/\s+/).map((w) => w[0]).join("").slice(0, 2).toUpperCase();

const MotionLi = motion.li;

export default function ReviewWall() {
  const reduce = useStill();
  const [lang, setLang] = useState("all");
  const [open, setOpen] = useState(false);

  const counts = useMemo(() => REVIEWS.reduce((c, r) => ({ ...c, [r.lang]: (c[r.lang] || 0) + 1, all: c.all + 1 }), { all: 0 }), []);
  const list = lang === "all" ? REVIEWS : REVIEWS.filter((r) => r.lang === lang);
  const shown = open ? list : list.slice(0, FIRST);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 28, width: "100%" }}>
      <div role="group" aria-label="Show reviews written in" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8 }}>
        {LANGS.filter((l) => counts[l.key]).map((l) => {
          const on = lang === l.key;
          return (
            <button
              key={l.key}
              type="button"
              aria-pressed={on}
              onClick={() => { setLang(l.key); setOpen(false); }}
              className="rw-filter"
              style={{ background: on ? INK : "#fff", color: on ? "#fff" : INK, borderColor: on ? INK : LINE }}
            >
              {l.label}
              <span style={{ opacity: 0.6, fontWeight: 600 }}>{counts[l.key]}</span>
            </button>
          );
        })}
      </div>

      <ul className="rw-wall" aria-live="polite">
        <AnimatePresence initial={false}>
          {shown.map((r, i) => {
            const t = TONES[i % TONES.length];
            return (
              <MotionLi
                key={`${lang}-${r.name}`}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                transition={{ duration: 0.32, delay: reduce ? 0 : Math.min(i, FIRST) * 0.03 }}
                className="rw-card"
                style={{ background: t.bg, borderColor: t.border }}
              >
                <figure style={{ margin: 0 }}>
                  <blockquote lang={r.lang} style={{ margin: 0, fontSize: 17, lineHeight: 1.55, fontWeight: 500, color: INK }}>
                    {r.text}
                  </blockquote>
                  <figcaption style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 18 }}>
                    <span aria-hidden="true" style={{ width: 40, height: 40, borderRadius: "50%", background: t.avatar, color: t.avatarInk, display: "grid", placeItems: "center", fontWeight: 800, fontSize: 14, flexShrink: 0 }}>{initials(r.name)}</span>
                    <span style={{ display: "flex", flexDirection: "column", minWidth: 0 }}>
                      <span style={{ fontWeight: 700, fontSize: 15, color: INK }}>{r.name}</span>
                      {r.tag && <span style={{ fontSize: 13.5, color: t.bg === "#fff" ? MUTED : INK, opacity: t.bg === "#fff" ? 1 : 0.75 }}>{r.tag}</span>}
                    </span>
                  </figcaption>
                </figure>
              </MotionLi>
            );
          })}
        </AnimatePresence>
      </ul>

      {list.length > FIRST && (
        <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="rw-more">
          {open ? "Show fewer" : `Show all ${list.length} reviews`}
        </button>
      )}

      <p style={{ margin: 0, fontSize: 14, color: MUTED, textAlign: "center" }}>
        {counts.all} reviews students sent us, shown as they wrote them.
      </p>

      <style>{`
        .rw-filter { display: inline-flex; align-items: center; gap: 8px; height: 42px; padding: 0 18px; border-radius: 999px; border: 2px solid; font-family: ${FONT}; font-weight: 700; font-size: 15px; cursor: pointer; transition: background .2s, color .2s, border-color .2s; }
        .rw-wall { list-style: none; margin: 0; padding: 0; width: 100%; columns: 3 300px; column-gap: 18px; }
        .rw-card { break-inside: avoid; margin: 0 0 18px; padding: 26px 26px 22px; border-radius: 24px; border: 2px solid; display: flex; flex-direction: column; font-family: ${FONT}; }
        .rw-more { height: 54px; padding: 0 30px; border-radius: 999px; border: 2px solid ${INK}; background: #fff; color: ${INK}; font-family: ${FONT}; font-weight: 800; font-size: 16px; cursor: pointer; transition: background .2s; }
        .rw-more:hover { background: #F3F0FA; }
      `}</style>
    </div>
  );
}
