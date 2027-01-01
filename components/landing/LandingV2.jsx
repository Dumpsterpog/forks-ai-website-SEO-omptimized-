"use client";

// The home page, Nov 2026: colour, 3D objects and the product itself, in place
// of the long feature list. HomeLanding.jsx is the page this replaces and is
// kept as it was, so app/page.js can switch back in one line.
//
// The 3D objects are Microsoft's Fluent Emoji (MIT licence), saved as small
// WebP files in public/emoji. The hero has none since 3 Dec 2026, to keep it plain.

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { goToDashboard } from "@/lib/goToDashboard";
import { trackSignupClick } from "@/lib/track";
import { PRICES } from "@/lib/pricing";
import StudyResourceLinks from "@/components/StudyResourceLinks";
import HeroCanvas from "@/components/HeroCanvas";
import HeroOrbit from "@/components/landing/HeroOrbit";
import AndroidBetaHero from "@/components/AndroidBetaHero";
import Miso from "@/components/maintenance/Miso";
import TutorBoardDemo from "@/components/landing/TutorBoardDemo";
import ReviewWall from "@/components/landing/ReviewWall";
import CreatePopup from "@/components/landing/CreatePopup";
import SiteFooter from "@/components/site/SiteFooter";
import Logo from "@/components/site/Logo";

const MotionDiv = motion.div;

const INK = "#11002e";
const LIME = "#CCFF00";
const PAGE = "#FAFAF5";
const SOFT = "#2A1F40";
const MUTED = "#3B2E52";
const LINE = "#E7E4EE";
// The app's own font, from the file the hero declares (HeroOrbit.jsx), so the
// site and the app read as one (30 Dec 2026, the founder).
const FONT = "'DM Sans', sans-serif";

// The same floors HomeLanding shows, from the admin panel's institutions
// report (1,577 institutions and 92 countries in Oct 2026, shown with a plus).
// Raise them only from a resolved count read off the panel.
const INSTITUTIONS_LABEL = "1,800+";
const COUNTRIES_LABEL = "100+";

// Led by university and medical exams (13 Dec 2026): the strip had opened with
// JEE and NEET and the page read as school-only.
const EXAMS = ["University finals", "USMLE Step 1", "MCAT", "NEET UG", "JEE Main", "A-levels", "SAT", "LSAT", "FE exam", "GCSE", "AP", "Abitur", "Matura"];

const FEATURES = [
  { key: "flashcards", title: "AI flashcards", line: "From a PDF, slides, photos of notes or just a topic.", bg: LIME, ink: INK, img: "card_index_dividers" },
  { key: "tutor", title: "Miso, the AI tutor", line: "Your own PDF, taught on a board, out loud.", bg: "#93A5F0", ink: INK, img: "brain" },
  { key: "papers", title: "Past papers", line: "Sit the real pattern, timed and marked for you.", bg: "#84E8A6", ink: INK, img: "memo" },
  { key: "plan", title: "Exam plan", line: "Every card spread over the days you have left.", bg: INK, ink: "#fff", img: "spiral_calendar" },
];

const FREE_ROWS = ["One AI flashcard deck", "Reviews that quiz you, with no limit", "One mock exam, one mind map and one card Miso explains", "Past papers to sit, free"];
const SCHOLAR_ROWS = ["100 AI decks and notes a month", "Miso teaches your own PDFs, with voice", "Mock exams, mind maps and case studies", "Miso explains every card you get wrong"];

// Hey Anatomy, FORKSAI's 3D anatomy site, shown to medical students in the
// hero only (27 Dec 2026). The pictures are its own models, and their licence
// asks for the credit SiteFooter shows with `anatomyCredit`.
const ANATOMY = "https://heyanatomy.com/?utm_source=forksai&utm_medium=home_hero";

const yearlyMonth = (PRICES.yearly / 12).toFixed(2); // 19.99 a year is 1.67 a month

// A 3D object floating beside the headline. Decorative, so hidden from
// assistive tech and from the pointer (the grid under it still lights up).
function Prop({ name, size, rotate = 0, style, className = "", delay = 0 }) {
  return (
    <img
      src={`/emoji/${name}.webp`}
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      draggable={false}
      className={`lv-prop ${className}`}
      style={{ "--r": `${rotate}deg`, width: size, height: size, animationDelay: `${delay}s`, ...style }}
    />
  );
}

function PillButton({ children, onClick, dark = true, size = "lg", style }) {
  const big = size === "lg";
  return (
    <button
      type="button"
      onClick={onClick}
      className={`lv-pill ${dark ? "lv-pill-dark" : "lv-pill-light"}`}
      style={{ height: big ? 66 : 54, padding: big ? "0 42px" : "0 28px", fontSize: big ? 20 : 17, ...style }}
    >
      {children}
    </button>
  );
}

export default function LandingV2() {
  const [showEarnPrompt, setShowEarnPrompt] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const navRef = useRef(null);

  // Smooth scrolling (Lenis): the wheel and trackpad glide, and the nav's
  // links glide to their section under the nav. Off for reduced motion, and
  // touch keeps the phone's own scrolling. Loaded after the page shows.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let lenis = null;
    let frame = 0;
    let gone = false;
    import("lenis").then(({ default: Lenis }) => {
      if (gone) return;
      lenis = new Lenis({ lerp: 0.1, anchors: { offset: -90 } });
      const tick = (time) => { lenis.raf(time); frame = requestAnimationFrame(tick); };
      frame = requestAnimationFrame(tick);
    });
    return () => { gone = true; cancelAnimationFrame(frame); lenis?.destroy(); };
  }, []);

  // The nav floats as a card once the page scrolls, as on the old page.
  useEffect(() => {
    const onScroll = () => {
      const nav = navRef.current;
      if (!nav) return;
      const up = window.scrollY > 40;
      nav.style.margin = up ? "12px auto" : "0 auto";
      nav.style.maxWidth = up ? "1100px" : "100%";
      nav.style.borderRadius = up ? "16px" : "0";
      nav.style.boxShadow = up ? "0 4px 32px rgba(17,0,46,0.13)" : "none";
      nav.style.background = up ? "rgba(250,250,245,0.93)" : "transparent";
      // Only once it floats: over the hero the blur left a line under the bar.
      nav.style.backdropFilter = nav.style.webkitBackdropFilter = up ? "blur(14px)" : "none";
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Neither button signs in here: both hand over to dashboard.forksai.app,
  // whose onboarding asks for sign-in as late as it can.
  const goSignup = (location) => { trackSignupClick(location, "signup"); goToDashboard({ entry: `home_${location}`, signin: "signup" }); };
  const goLogin = (location) => { trackSignupClick(location, "login"); goToDashboard({ entry: `home_${location}`, signin: "login" }); };
  const dismissEarnPrompt = () => {
    try { localStorage.setItem("forksai_earn_prompt_v1", "1"); } catch { /* private mode */ }
    setShowEarnPrompt(false);
  };

  return (
    <div style={{ background: PAGE, color: INK, fontFamily: FONT, minHeight: "100vh", overflowX: "hidden" }}>
      <AnimatePresence>
        {showEarnPrompt && (
          <MotionDiv className="fixed inset-0 z-60 flex items-center justify-center px-4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={{ background: "rgba(0,0,0,0.5)" }} onClick={dismissEarnPrompt}>
            <MotionDiv onClick={(e) => e.stopPropagation()} initial={{ scale: 0.96, opacity: 0, y: 10 }} animate={{ scale: 1, opacity: 1, y: 0 }} exit={{ scale: 0.96, opacity: 0, y: 10 }} transition={{ type: "spring", stiffness: 320, damping: 26 }} style={{ background: "#fff", borderRadius: 24, maxWidth: 480, width: "100%", padding: 28 }}>
              <h3 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 24, margin: 0 }}>Earn while you study?</h3>
              <p style={{ color: MUTED, fontSize: 15, lineHeight: 1.5, margin: "10px 0 20px" }}>Share FORKSAI with your classmates and earn 20% to 35% of every payment they make, for a year each. The program is invite only: sign in and apply.</p>
              <div style={{ display: "grid", gap: 10 }}>
                {["Open the affiliate program"].map((label, i) => (
                  <button key={label} type="button" onClick={() => { dismissEarnPrompt(); window.location.assign("https://affiliate.forksai.app"); }} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 52, padding: "0 18px", borderRadius: 14, border: 0, cursor: "pointer", background: i ? LIME : INK, color: i ? INK : "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 15 }}>
                    {label}<ArrowRight size={16} />
                  </button>
                ))}
                <button type="button" onClick={dismissEarnPrompt} style={{ height: 44, border: 0, background: "none", color: MUTED, fontFamily: FONT, fontWeight: 600, cursor: "pointer" }}>Not now</button>
              </div>
            </MotionDiv>
          </MotionDiv>
        )}
      </AnimatePresence>

      <CreatePopup open={createOpen} onClose={() => setCreateOpen(false)} onPick={(key) => goSignup(`create_${key}`)} />

      {/* NAV, as on the old page: the logo, mono links, Login and a lime Get Started */}
      <div className="lv-navwrap" style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, padding: "0 24px" }}>
        <nav ref={navRef} aria-label="Main" style={{ transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)" }}>
          <div className="lv-navrow" style={{ padding: "0 24px", display: "flex", justifyContent: "space-between", alignItems: "center", height: 64 }}>
            <Link href="/" className="fk-logo" aria-label="FORKSAI, home" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: '"DM Sans", sans-serif', fontSize: 22, fontWeight: 600, color: "#141414", textDecoration: "none", letterSpacing: "-0.035em" }}>
              <Logo height={32} title="" className="logo-miso" />
            </Link>
            {/* Every href here must match an id still rendered below. */}
            <div className="hidden md:flex items-center gap-8">
              {[["AI tutor", "#tutor"], ["Reviews", "#reviews"], ["Pricing", "#pricing"], ["Free tools", "#free-tools"]].map(([label, href]) => (
                <a key={href} href={href} className="lv-navlink">{label}</a>
              ))}
            </div>
            <div className="lv-navbtns" style={{ display: "flex", alignItems: "center", gap: 12 }}>
              {/* "Become an affiliate" left the bar on 9 Dec 2026: it crowded the
                  buttons. The program is in the footer; its chip over the hero's
                  headline went on 30 Dec 2026. */}
              <button type="button" onClick={() => goLogin("nav")} className="hidden md:block lv-login">Login</button>
              <button type="button" onClick={() => setCreateOpen(true)} aria-haspopup="dialog" aria-expanded={createOpen} className="lv-create">
                <Plus size={16} strokeWidth={2} aria-hidden="true" />Create
              </button>
              <button type="button" onClick={() => goSignup("nav")} className="lv-getstarted">Get started</button>
            </div>
          </div>
        </nav>
      </div>

      {/* HERO: the brain in its ring of study cards (HeroOrbit.jsx), over the
          moving colour grid */}
      <div style={{ position: "relative" }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: "0 0 -90px", pointerEvents: "none", maskImage: "linear-gradient(180deg, #000 78%, transparent)", WebkitMaskImage: "linear-gradient(180deg, #000 78%, transparent)" }}>
        <HeroCanvas />
      </div>
      <HeroOrbit
        institutions={INSTITUTIONS_LABEL} countries={COUNTRIES_LABEL}
        onStart={() => goSignup("hero")}
        onSample={() => document.getElementById("tutor")?.scrollIntoView({ behavior: "smooth" })}
      />
      </div>
      <section style={{ position: "relative" }}>
        {/* Asks who it is for first, so everyone else reads past it. */}
        <div style={{ display: "flex", justifyContent: "center", padding: "0 20px" }}>
          <a href={ANATOMY} className="lv-ana">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/anatomy/skull.webp" alt="" aria-hidden="true" width={381} height={521} draggable={false} />
            <span><strong>Medical student?</strong> Learn the body in 3D on <u>Hey Anatomy</u></span>
          </a>
        </div>

        {/* The product: a screenshot of today's dashboard (25 Nov 2026) until the
            new recording is ready. The old one, /forksgothroughlanding.mp4, is
            still in public/ to swap back:
            <video src="/forksgothroughlanding.mp4" autoPlay muted loop playsInline preload="auto" /> */}
        <div style={{ position: "relative", zIndex: 2, maxWidth: 1100, margin: "64px auto 0", padding: "0 32px 90px" }} className="lv-video-wrap">
          <div style={{ position: "relative", aspectRatio: "16 / 10", borderRadius: 28, background: INK, overflow: "hidden", lineHeight: 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero-dashboard.webp" width={2000} height={1250} alt="The FORKSAI dashboard: today's review with cards due, the daily goal and the study streak, Miso's tip about the exam, and the plan for today" fetchPriority="high" decoding="async" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          </div>
        </div>
      </section>

      {/* FEATURES: four colour cards, one 3D object each */}
      <section id="features" style={{ marginTop: 130, display: "flex", flexDirection: "column", gap: 26 }}>
        <h2 className="lv-h2">Four ways in.<br />One place to study.</h2>
        <div style={{ display: "flex", gap: 20, justifyContent: "center", padding: "20px 24px 10px", flexWrap: "wrap" }}>
          {FEATURES.map((f) => (
            <button key={f.key} type="button" onClick={() => goSignup(`feature_${f.key}`)} className="lv-feat" style={{ background: f.bg, color: f.ink }}>
              <span style={{ fontWeight: 800, fontSize: 30, lineHeight: 1.05, letterSpacing: "-0.02em" }}>{f.title}</span>
              <span style={{ fontSize: 16.5, lineHeight: 1.45, maxWidth: 220 }}>{f.line}</span>
              <img src={`/emoji/${f.img}.webp`} alt="" aria-hidden="true" width={210} height={210} />
            </button>
          ))}
        </div>
      </section>

      {/* THE TUTOR: Miso drawing an action potential, step by step */}
      <section id="tutor" className="lv-sec" style={{ marginTop: 140 }}>
        <div className="lv-tutor">
          <Prop name="light_bulb" size={110} rotate={-12} className="lv-wide" style={{ left: 60, top: 60 }} />
          <Prop name="bullseye" size={110} rotate={10} delay={1} className="lv-wide" style={{ right: 60, top: 70 }} />
          <h2 className="lv-h2" style={{ color: "#fff" }}>Miso teaches it.<br />Out loud, on a board.</h2>
          <p style={{ margin: 0, maxWidth: 620, color: "#C9C1DA", fontSize: "clamp(17px, 1.8vw, 20px)", lineHeight: 1.5 }}>
            Pick a section of your PDF. Miso explains each idea, draws it, works an example and checks you got it.
          </p>
          <div style={{ width: "100%", maxWidth: 960, marginTop: 34 }}>
            <TutorBoardDemo />
          </div>
          <PillButton onClick={() => goSignup("tutor")} dark={false} size="md" style={{ marginTop: 34, background: LIME, borderColor: LIME }}>Try a sample lesson</PillButton>
        </div>
      </section>

      {/* REVIEWS: what students sent us, in their own words */}
      <section id="reviews" className="lv-sec" style={{ marginTop: 140, display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
        <h2 className="lv-h2">Students say it<br />better than we can.</h2>
        <ReviewWall />
      </section>

      {/* PRICING */}
      <section id="pricing" className="lv-sec" style={{ marginTop: 140, display: "flex", flexDirection: "column", alignItems: "center", gap: 40 }}>
        <h2 className="lv-h2">Start free.<br />Go further with Scholar.</h2>
        <div style={{ display: "flex", gap: 20, width: "100%", maxWidth: 900, flexWrap: "wrap" }}>
          <div className="lv-plan" style={{ background: "#fff", border: `2px solid ${LINE}` }}>
            <span style={{ fontWeight: 800, fontSize: 26 }}>Free</span>
            <span className="lv-price">$0</span>
            <ul className="lv-rows" style={{ color: SOFT }}>{FREE_ROWS.map((r) => <li key={r}>{r}</li>)}</ul>
            <PillButton onClick={() => goSignup("pricing_free")} dark={false} size="md" style={{ marginTop: "auto" }}>Start free</PillButton>
          </div>
          <div className="lv-plan" style={{ background: LIME, position: "relative", overflow: "hidden" }}>
            <img src="/emoji/trophy.webp" alt="" aria-hidden="true" width={96} height={96} style={{ position: "absolute", right: 18, top: 18, transform: "rotate(8deg)" }} />
            <span style={{ fontWeight: 800, fontSize: 26 }}>Scholar</span>
            <span style={{ display: "flex", alignItems: "baseline", gap: 8, flexWrap: "wrap" }}>
              <span className="lv-price">${yearlyMonth}</span>
              <span style={{ fontWeight: 500, fontSize: 15.5 }}>a month, billed ${PRICES.yearly} a year</span>
            </span>
            <ul className="lv-rows">{SCHOLAR_ROWS.map((r) => <li key={r}>{r}</li>)}</ul>
            <span style={{ fontSize: 14, color: MUTED }}>Or ${PRICES.monthly} a month. Cancel anytime.</span>
            <PillButton onClick={() => goSignup("pricing_scholar")} size="md" style={{ marginTop: "auto" }}>Get Scholar</PillButton>
          </div>
        </div>
      </section>

      {/* LAST CALL */}
      <section className="lv-sec" style={{ marginTop: 140, marginBottom: 120, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, textAlign: "center" }}>
        <div aria-hidden="true" style={{ display: "flex", alignItems: "flex-end", gap: 10 }}>
          <img src="/emoji/alarm_clock.webp" alt="" width={90} height={90} style={{ transform: "rotate(-10deg)" }} />
          <Miso mood="happy" size={150} title="" />
          <img src="/emoji/graduation_cap.webp" alt="" width={96} height={96} style={{ transform: "rotate(10deg)" }} />
        </div>
        <h2 className="lv-h2" style={{ fontSize: "clamp(44px, 6.5vw, 76px)" }}>Your exam won&apos;t wait.</h2>
        <PillButton onClick={() => goSignup("final")}>Start free</PillButton>
        <div style={{ marginTop: 28 }}><AndroidBetaHero /></div>
      </section>

      {/* FOOTER: the site's one footer, every product page, guide and free tool */}
      <StudyResourceLinks />
      <SiteFooter anatomyCredit font={FONT} />

      <style>{`
        html { scroll-behavior: smooth; }
        html.lenis, html.lenis body { height: auto; }
        .lenis.lenis-smooth { scroll-behavior: auto !important; }
        .lenis.lenis-smooth [data-lenis-prevent] { overscroll-behavior: contain; }
        .lenis.lenis-stopped { overflow: clip; }
        section[id], #free-tools { scroll-margin-top: 84px; }
        .lv-sec { max-width: 1180px; margin-left: auto; margin-right: auto; padding-left: 24px; padding-right: 24px; box-sizing: border-box; }
        .lv-sub { margin: -6px 0 0; max-width: 640px; font-family: ${FONT}; font-weight: 500; font-size: clamp(17px, 2vw, 21px); line-height: 1.45; color: ${SOFT}; text-wrap: balance; }
        .lv-note { margin: -10px 0 0; font-family: ${FONT}; font-weight: 500; font-size: 15px; color: ${SOFT}; }
        .lv-h1 { margin: 0; font-family: ${FONT}; font-weight: 900; font-size: clamp(46px, 8.4vw, 104px); line-height: 0.98; letter-spacing: -0.05em; color: ${INK}; }
        .lv-h2 { margin: 0; font-family: ${FONT}; font-weight: 800; font-size: clamp(38px, 5.2vw, 60px); line-height: 1.05; letter-spacing: -0.028em; text-align: center; color: ${INK}; }
        .lv-navlink { font-family: "DM Sans", sans-serif; font-size: 14.5px; font-weight: 500; letter-spacing: -.01em; color: #26301F; text-decoration: none; padding: 8px 0; transition: color .2s; }
        .lv-navlink:hover { color: #000; }
        .lv-aff { display: inline-flex; align-items: center; gap: 7px; height: 34px; padding: 0 15px; border-radius: 17px; background: #FDFCFA; box-shadow: inset 0 0 0 1px #DEDCD6; color: #141414; font: 500 13.5px/1 "DM Sans", sans-serif; letter-spacing: -.01em; text-decoration: none; transition: background .2s; } .lv-aff:hover { background: #F0EEE8; }
        .lv-ana { display: inline-flex; align-items: center; gap: 12px; margin-top: 2px; padding: 0 22px 0 16px; min-height: 50px; border-radius: 12px; border: 1px solid #DEDCD6; background: #FDFCFA; color: #141414; font-family: "DM Sans", sans-serif; font-weight: 500; font-size: 16px; line-height: 1.3; text-align: left; text-decoration: none; transition: background .2s; }
        .lv-ana:hover { background: #F0EEE8; }
        .lv-ana strong { font-weight: 600; }
        .lv-ana u { font-weight: 600; text-underline-offset: 3px; }
        /* Taller than the pill, so it stands out of the top of it. */
        .lv-ana img { width: 42px; height: auto; margin: -16px 0 -2px; flex-shrink: 0; user-select: none; }
        @media (max-width: 640px) { .lv-ana { font-size: 14.5px; padding: 8px 18px 8px 14px; border-radius: 12px; } }
        .lv-login { font-family: "DM Sans", sans-serif; font-size: 14.5px; font-weight: 500; letter-spacing: -.01em; color: #141414; background: none; border: 0; cursor: pointer; padding: 8px 16px; border-radius: 12px; transition: background .2s; }
        .lv-login:hover { background: rgba(231,224,233,.5); }
        .lv-getstarted { white-space: nowrap; font-family: "DM Sans", sans-serif; font-weight: 500; font-size: 14.5px; letter-spacing: -.01em; background: #141414; color: #fff; border: 0; height: 40px; padding: 0 20px; border-radius: 12px; cursor: pointer; transition: background .2s; }
        .lv-getstarted:hover { background: #333; }
        .lv-create { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; font-family: "DM Sans", sans-serif; font-weight: 500; font-size: 14.5px; letter-spacing: -.01em; background: #FDFCFA; color: #141414; border: 0; box-shadow: inset 0 0 0 1px #DEDCD6; height: 40px; padding: 0 18px 0 14px; border-radius: 12px; cursor: pointer; transition: background .2s; }
        .lv-create:hover { background: #F0EEE8; }
        .lv-getstarted:focus-visible, .lv-create:focus-visible { outline: 2px solid #141414; outline-offset: 3px; }
        .lv-pill { display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; font-family: ${FONT}; font-weight: 800; white-space: nowrap; cursor: pointer; border: 2px solid ${INK}; transition: background .2s, color .2s; }
        .lv-pill-dark { background: ${INK}; color: #fff; }
        .lv-pill-dark:hover { background: #2A1450; }
        .lv-pill-light { background: #fff; color: ${INK}; }
        .lv-pill-light:hover { background: #F3F0FA; }
        .lv-chip { display: inline-flex; align-items: center; height: 36px; padding: 0 15px; border-radius: 999px; background: #fff; border: 1.5px solid ${LINE}; font-weight: 600; font-size: 14.5px; color: ${INK}; }
        .lv-reach { display: flex; flex-direction: column; align-items: center; gap: 14px; margin-top: 18px; }
        .lv-reach-line { margin: 0; font-size: 16px; color: ${MUTED}; }
        .lv-reach-line strong { color: ${INK}; font-weight: 800; }
        .lv-reach-chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; max-width: 820px; }
        @media (max-width: 640px) { .lv-reach-line { font-size: 14.5px; } .lv-chip { height: 32px; padding: 0 12px; font-size: 13.5px; } }
        .lv-feat { flex: 0 0 290px; height: 400px; border-radius: 32px; padding: 30px 26px; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px; position: relative; overflow: hidden; border: 0; cursor: pointer; text-align: left; font-family: ${FONT}; transition: filter .2s; }
        .lv-feat:hover { filter: brightness(0.97); }
        .lv-feat img { position: absolute; right: -18px; bottom: -18px; width: 210px; height: 210px; }
        .lv-tutor { position: relative; border-radius: 40px; background: ${INK}; color: #fff; padding: 76px 48px 56px; overflow: hidden; display: flex; flex-direction: column; align-items: center; gap: 18px; text-align: center; }
        .lv-plan { flex: 1 1 380px; border-radius: 32px; padding: 34px; display: flex; flex-direction: column; gap: 14px; box-sizing: border-box; color: ${INK}; }
        .lv-price { font-weight: 900; font-size: 54px; line-height: 1; letter-spacing: -0.03em; }
        .lv-rows { margin: 6px 0 8px; padding: 0 0 0 18px; display: flex; flex-direction: column; gap: 9px; font-size: 16.5px; line-height: 1.45; }
        .lv-prop { position: absolute; transform: rotate(var(--r)); animation: lv-bob 6s ease-in-out infinite; user-select: none; }
        @keyframes lv-bob { 0%, 100% { transform: translateY(0) rotate(var(--r)); } 50% { transform: translateY(-12px) rotate(var(--r)); } }
        @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } .lv-prop { animation: none; } }
        @media (max-width: 900px) {
          .lv-wide { display: none; }
          .lv-hero-text { padding-top: 96px !important; }
          .lv-tutor { padding: 56px 20px 40px; border-radius: 28px; }
          .tutor-board { flex-direction: column; } .tutor-board > div { flex: none !important; min-width: 0 !important; }
          .tutor-say { flex-direction: row !important; align-items: flex-end; min-width: 0 !important; }
          .tutor-say > div:first-child { min-height: 120px !important; flex: 1; }
        }
        @media (max-width: 640px) {
          .lv-video-wrap { padding: 0 16px 60px !important; margin-top: 44px !important; }
          .lv-feat { flex: 1 1 100%; height: 300px; }
          .lv-feat img { width: 160px; height: 160px; }
          .logo-miso { zoom: 0.8; }
          .lv-navwrap { padding: 0 8px !important; }
          .lv-navrow { padding: 0 8px !important; gap: 8px; }
          .lv-navrow > a { font-size: 20px !important; }
          .lv-navbtns { gap: 8px !important; }
          /* One button in the bar on a phone: Create opened a menu that
             led to the same sign-up, and pushed the bar to two dark pills. */
          .lv-create { display: none !important; }
          .lv-getstarted { padding: 0 14px; font-size: 15px; }
        }
      `}</style>
    </div>
  );
}
