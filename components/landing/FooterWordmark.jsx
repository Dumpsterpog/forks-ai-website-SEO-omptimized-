"use client";

import { useEffect, useRef, useState } from "react";

// The big FORKSAI at the foot of the footer, its letters cut out of study
// pictures that change every 2 seconds: a notebook page, a blackboard, a shelf
// of textbooks, a periodic table, flashcards on a desk, a highlighted
// textbook, sticky notes and graph paper. The pictures are FORKSAI's own,
// drawn for this (public/footer-art/), so there is nothing to license.
// They load only when the footer comes near, the turning stops while it is
// off screen, and a visitor who asked for less motion sees one picture.

const ART = ["notebook", "chalkboard", "bookshelf", "periodic", "flashcards", "textbook", "stickies", "graphpaper"].map(
  (n) => `/footer-art/${n}.webp`,
);
const EVERY_MS = 2000;

export default function FooterWordmark({ font = "'DM Sans', sans-serif" }) {
  const ref = useRef(null);
  const [near, setNear] = useState(false);
  const [inView, setInView] = useState(false);
  const [i, setI] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setNear(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setNear(true);
        setInView(e.isIntersecting);
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!near || !inView) return undefined;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return undefined;
    const id = setInterval(() => {
      if (!document.hidden) setI((n) => (n + 1) % ART.length);
    }, EVERY_MS);
    return () => clearInterval(id);
  }, [near, inView]);

  const letters = {
    position: "absolute",
    inset: 0,
    display: "block",
    color: "transparent",
    backgroundSize: "cover",
    backgroundPosition: "center",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
  };

  return (
    <div
      ref={ref}
      role="img"
      aria-label="FORKSAI"
      className="fw-mark"
      style={{
        position: "relative",
        fontFamily: font,
        fontWeight: 900,
        lineHeight: 0.8,
        letterSpacing: "-0.055em",
        textAlign: "center",
        whiteSpace: "nowrap",
        userSelect: "none",
        WebkitUserSelect: "none",
        overflow: "hidden",
        paddingTop: "0.06em",
      }}
    >
      {/* Sizes the box, and is what shows before the pictures load. */}
      <span aria-hidden="true" style={{ display: "block", color: "rgba(255,255,255,0.06)" }}>FORKSAI</span>
      {near &&
        ART.map((src, k) => (
          <span
            key={src}
            aria-hidden="true"
            style={{
              ...letters,
              paddingTop: "0.06em",
              backgroundImage: `url(${src})`,
              opacity: k === i ? 1 : 0,
              transition: "opacity 0.6s ease",
            }}
          >
            FORKSAI
          </span>
        ))}
      <style>{`.fw-mark { font-size: clamp(56px, 17.5vw, 280px); }`}</style>
    </div>
  );
}
