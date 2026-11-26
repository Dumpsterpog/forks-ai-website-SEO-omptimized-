"use client";

// The home page, Nov 2026: colour, 3D objects and the product itself, in place
// of the long feature list. HomeLanding.jsx is the page this replaces and is
// kept as it was, so app/page.js can switch back in one line.
//
// The 3D objects are Microsoft's Fluent Emoji (MIT licence), saved as small
// WebP files in public/emoji. The pencil and the A+ paper are drawn here.

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Globe, MessageCircle, AtSign, Plus } from "lucide-react";
import { goToDashboard } from "@/lib/goToDashboard";
import { trackSignupClick } from "@/lib/track";
import { PRICES } from "@/lib/pricing";
import StudyResourceLinks from "@/components/StudyResourceLinks";
import FooterFreeTools from "@/components/FooterFreeTools";
import HeroCanvas from "@/components/HeroCanvas";
import AndroidBetaHero from "@/components/AndroidBetaHero";
import Miso from "@/components/maintenance/Miso";
import TutorBoardDemo from "@/components/landing/TutorBoardDemo";
import ReviewWall from "@/components/landing/ReviewWall";
import CreatePopup from "@/components/landing/CreatePopup";
import FooterWordmark from "@/components/landing/FooterWordmark";

const MotionDiv = motion.div;

const INK = "#11002e";
const LIME = "#CCFF00";
const PAGE = "#FAFAF5";
const SOFT = "#2A1F40";
const MUTED = "#3B2E52";
const LINE = "#E7E4EE";
const FONT = "'Lexend', sans-serif";
const MONO = "'JetBrains Mono', monospace";

// The same floors HomeLanding shows, from the admin panel's institutions
// report (1,577 institutions and 92 countries in Oct 2026, shown with a plus).
// Raise them only from a resolved count read off the panel.
const INSTITUTIONS_LABEL = "1,800+";
const COUNTRIES_LABEL = "100+";

const EXAMS = ["JEE Main", "NEET UG", "USMLE Step 1", "MCAT", "A-levels", "GCSE", "Abitur", "Matura", "AP", "University finals"];

const FEATURES = [
  { key: "flashcards", title: "AI flashcards", line: "From a PDF, slides, photos of notes or just a topic.", bg: LIME, ink: INK, img: "card_index_dividers" },
  { key: "tutor", title: "Miso, the AI tutor", line: "Your own PDF, taught on a board, out loud.", bg: "#93A5F0", ink: INK, img: "brain" },
  { key: "papers", title: "Past papers", line: "Sit the real pattern, timed and marked for you.", bg: "#84E8A6", ink: INK, img: "memo" },
  { key: "plan", title: "Exam plan", line: "Every card spread over the days you have left.", bg: INK, ink: "#fff", img: "spiral_calendar" },
];

const FREE_ROWS = ["One AI flashcard deck every week", "Reviews that quiz you, with no limit", "A taste of the AI tutor and mock exams", "Past papers to sit, free"];
const SCHOLAR_ROWS = ["100 AI decks and notes a month", "Miso teaches your own PDFs, with voice", "Mock exams, mind maps and case studies", "Miso explains every card you get wrong"];

const yearlyMonth = (PRICES.yearly / 12).toFixed(2); // 14.99 a year is 1.25 a month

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

function Pencil({ style, className }) {
  return (
    <svg aria-hidden="true" width="200" height="200" viewBox="0 0 230 230" className={`lv-prop ${className || ""}`} style={{ "--r": "0deg", ...style }}>
      <g transform="rotate(32 115 115)">
        <rect x="95" y="10" width="40" height="160" rx="6" fill="#FFD43B" stroke={INK} strokeWidth="3" />
        <rect x="95" y="10" width="40" height="28" rx="6" fill="#FF8FB1" stroke={INK} strokeWidth="3" />
        <path d="M95 170h40l-20 44z" fill="#FFF6E5" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M108 199h14l-7 15z" fill={INK} />
      </g>
    </svg>
  );
}

function APlusPaper({ style, className }) {
  return (
    <svg aria-hidden="true" width="170" height="190" viewBox="0 0 200 220" className={`lv-prop ${className || ""}`} style={{ "--r": "0deg", animationDelay: "1.2s", ...style }}>
      <g transform="rotate(9 100 110)">
        <path d="M30 20h110l30 30v150H30z" fill="#fff" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <path d="M140 20v30h30" fill="#EEEAF6" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
        <rect x="50" y="70" width="80" height="8" rx="4" fill="#DCD6EA" />
        <rect x="50" y="90" width="100" height="8" rx="4" fill="#DCD6EA" />
        <rect x="50" y="110" width="70" height="8" rx="4" fill="#DCD6EA" />
        <circle cx="122" cy="160" r="26" fill="none" stroke="#E5484D" strokeWidth="4" />
        <text x="122" y="170" textAnchor="middle" fontFamily={FONT} fontWeight="900" fontSize="26" fill="#E5484D">A+</text>
      </g>
    </svg>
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
  const router = useRouter();
  const [showEarnPrompt, setShowEarnPrompt] = useState(false);
  const [logoMood, setLogoMood] = useState("idle");
  const [createOpen, setCreateOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;800;900&family=JetBrains+Mono:wght@600;700&display=swap";
    document.head.appendChild(link);
    return () => { try { document.head.removeChild(link); } catch { /* already gone */ } };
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
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Neither button signs in here: both hand over to dashboard.forksai.app,
  // whose onboarding asks for sign-in as late as it can.
  const goSignup = (location) => { trackSignupClick(location, "signup"); goToDashboard(); };
  const goLogin = (location) => { trackSignupClick(location, "login"); goToDashboard(); };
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
              <p style={{ color: MUTED, fontSize: 15, lineHeight: 1.5, margin: "10px 0 20px" }}>We work with students and creators who share FORKSAI. Apply to either program and start earning.</p>
              <div style={{ display: "grid", gap: 10 }}>
                {["Student Ambassador Program", "Affiliate Program"].map((label, i) => (
                  <button key={label} type="button" onClick={() => { dismissEarnPrompt(); router.push("/apply"); }} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 52, padding: "0 18px", borderRadius: 14, border: 0, cursor: "pointer", background: i ? LIME : INK, color: i ? INK : "#fff", fontFamily: FONT, fontWeight: 700, fontSize: 15 }}>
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

      {/* NAV, as on the old page: Miso beside FORKSAI, mono links, Login and a lime Get Started */}
      <div className="lv-navwrap" style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50, padding: "0 24px" }}>
        <nav ref={navRef} aria-label="Main" style={{ backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", transition: "all 0.35s cubic-bezier(0.4,0,0.2,1)" }}>
          <div className="lv-navrow" style={{ padding: "0 24px", display: "flex", justifyContent: "space-between", alignItems: "center", height: 64 }}>
            <Link href="/" onMouseEnter={() => setLogoMood("cheer")} onMouseLeave={() => setLogoMood("idle")} onFocus={() => setLogoMood("cheer")} onBlur={() => setLogoMood("idle")} style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: FONT, fontSize: 24, fontWeight: 800, color: INK, textDecoration: "none", letterSpacing: -0.5 }}>
              <Miso mood={logoMood} size={38} title="" className="logo-miso" style={{ marginTop: -6 }} />
              FORKSAI
            </Link>
            {/* Every href here must match an id still rendered below. */}
            <div className="hidden md:flex items-center gap-8">
              {[["AI tutor", "#tutor"], ["Reviews", "#reviews"], ["Pricing", "#pricing"], ["Free tools", "#free-tools"]].map(([label, href]) => (
                <a key={href} href={href} className="lv-navlink">{label}</a>
              ))}
            </div>
            <div className="lv-navbtns" style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button type="button" onClick={() => goLogin("nav")} className="hidden md:block lv-login">Login</button>
              <button type="button" onClick={() => setCreateOpen(true)} aria-haspopup="dialog" aria-expanded={createOpen} className="lv-create">
                <Plus size={17} strokeWidth={2.6} aria-hidden="true" />Create
              </button>
              <button type="button" onClick={() => goSignup("nav")} className="lv-getstarted">Get Started</button>
            </div>
          </div>
        </nav>
      </div>

      {/* HERO: the moving pixel grid behind the headline and the video */}
      <section style={{ position: "relative", paddingTop: 64 }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden", maskImage: "linear-gradient(180deg, #000 80%, transparent)", WebkitMaskImage: "linear-gradient(180deg, #000 80%, transparent)" }}>
          <HeroCanvas />
        </div>

        <div aria-hidden="true" className="lv-props" style={{ position: "absolute", inset: 0, zIndex: 1, pointerEvents: "none" }}>
          <Prop name="books" size={150} rotate={-10} style={{ left: "max(24px, calc(50% - 640px))", top: 130 }} />
          <Prop name="light_bulb" size={96} rotate={14} delay={0.8} className="lv-wide" style={{ right: "max(250px, calc(50% - 430px))", top: 96 }} />
          <Prop name="graduation_cap" size={130} rotate={-8} delay={1.6} className="lv-wide" style={{ left: "max(40px, calc(50% - 560px))", top: 430 }} />
          <Prop name="alarm_clock" size={120} rotate={10} delay={0.4} className="lv-wide" style={{ right: "max(20px, calc(50% - 700px))", top: 430 }} />
          <Prop name="brain" size={140} rotate={6} delay={2} className="lv-wide" style={{ left: "max(20px, calc(50% - 700px))", top: 760 }} />
          <Pencil style={{ position: "absolute", right: "max(20px, calc(50% - 660px))", top: 140 }} />
          <APlusPaper className="lv-wide" style={{ position: "absolute", right: "max(10px, calc(50% - 640px))", top: 760 }} />
        </div>

        <div style={{ position: "relative", zIndex: 2, maxWidth: 1000, margin: "0 auto", padding: "110px 24px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 26, textAlign: "center" }} className="lv-hero-text">
          <h1 className="lv-h1">Your notes,<br />turned into a tutor.</h1>
          <p style={{ margin: 0, maxWidth: 640, color: SOFT, fontSize: "clamp(17px, 1.9vw, 21px)", lineHeight: 1.5 }}>
            Drop in a PDF or your notes. FORKSAI makes the flashcards, Miso teaches the hard parts, and you practise in your exam&apos;s own pattern.
          </p>
          <PillButton onClick={() => goSignup("hero")} style={{ height: 68, fontSize: 21, marginTop: 4 }}>Start free</PillButton>
          <span style={{ fontWeight: 500, fontSize: 15, color: SOFT, marginTop: -8 }}>Free to start. No card needed.</span>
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
          <div className="lv-video-miso" aria-hidden="true">
            <Miso mood="happy" size={200} title="" />
          </div>
        </div>
      </section>

      {/* WHO IT'S FOR: real reach, then the exams students tell us they sit */}
      <section className="lv-sec" style={{ marginTop: 40, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, textAlign: "center" }}>
        <p style={{ margin: 0, fontSize: 18, color: MUTED }}>
          Students at <strong style={{ color: INK, fontWeight: 800 }}>{INSTITUTIONS_LABEL} institutions</strong> in <strong style={{ color: INK, fontWeight: 800 }}>{COUNTRIES_LABEL} countries</strong> study for
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10, maxWidth: 960 }}>
          {EXAMS.map((e) => <span key={e} className="lv-chip">{e}</span>)}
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
          <PillButton onClick={() => goSignup("tutor")} dark={false} size="md" style={{ marginTop: 34, background: LIME, borderColor: LIME }}>Try a lesson free</PillButton>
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
            <span style={{ fontSize: 14, color: MUTED }}>Or ${PRICES.monthly} a month, or ${PRICES.weekly} a week. Cancel anytime.</span>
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

      {/* FOOTER, unchanged from the old page: load-bearing SEO links and the full free-tool list */}
      <StudyResourceLinks />
      <footer className="site-footer text-white" style={{ background: INK, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-6 gap-10 pb-12 border-b border-white/10">
            <div className="lg:col-span-2">
              <div style={{ fontFamily: FONT, fontSize: 24, fontWeight: 900, color: LIME, marginBottom: 12, letterSpacing: -0.5 }}>FORKSAI</div>
              <p className="text-white/40 text-sm leading-relaxed max-w-xs mb-6">The AI study platform that turns your material into mastery. Built for students who want results, not just revision.</p>
              <div style={{ display: "flex", gap: 12 }}>
                {[Globe, MessageCircle, AtSign].map((Icon, i) => (
                  <a key={i} href="#" aria-label="FORKSAI social link" style={{ width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", textDecoration: "none" }}>
                    <Icon size={17} />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <div className="text-xs font-bold text-white/50 uppercase tracking-widest mb-4">Product</div>
              {[
                ["AI Flashcards", "/ai-flashcards"], ["PDF to Flashcards", "/pdf-to-flashcards"], ["Study Modes", "/learn"], ["AI Notes", "/notes"],
                ["AI Summarizer", "/ai-summarizer"], ["Study Tools", "/ai-study-tools"], ["Manual Flashcards", "/flashcards"], ["AI Podcasts", "/blog/ai-podcasts"],
                ["Import from Quizlet", "/blog/quizlet-alternative"], ["Spaced Repetition", "/blog/spaced-repetition"], ["Study modes", "/blog/study-modes"],
                ["Import from Anki", "/blog/anki-alternative"], ["Free student tools", "/tools"],
              ].map(([l, href]) => (
                <Link key={l} href={href} prefetch={false} className="block text-sm text-white/40 hover:text-white transition-colors mb-2 no-underline">{l}</Link>
              ))}
            </div>
            <div>
              <div className="text-xs font-bold text-white/50 uppercase tracking-widest mb-4">Resources</div>
              {[["Blog", "/blogs"], ["Student study kit", "/resources/student-study-kit"], ["ClipStudio", "/clipstudio"], ["FAQ", "/faq"], ["Docs", "/docs"], ["RemNote alternative", "/remnote-alternative"], ["FORKSAI vs RemNote", "/forksai-vs-remnote"], ["FORKSAI vs Notion", "/forksai-vs-notion"], ["Flashcards and notes in one app", "/flashcards-and-notes-app"], ["Attendance Calculator", "/attendance-calculator"], ["AI Flashcards Guide", "/blog/flashcards"]].map(([l, href]) => (
                <Link key={l} href={href} prefetch={false} className="block text-sm text-white/40 hover:text-white transition-colors mb-2 no-underline">{l}</Link>
              ))}
            </div>
            <div>
              <div className="text-xs font-bold text-white/50 uppercase tracking-widest mb-4">Company</div>
              {[["Work with us", "/apply"], ["Creator Program", "/apply/creators"], ["Ambassador Program", "/apply/ambassadors"]].map(([l, href]) => (
                <Link key={l} href={href} prefetch={false} className="block text-sm text-white/40 hover:text-white transition-colors mb-2 no-underline">{l}</Link>
              ))}
              <button type="button" onClick={() => setShowEarnPrompt(true)} className="block text-left text-sm text-white/40 hover:text-white transition-colors mb-2 bg-transparent border-0 p-0 cursor-pointer">Earn with FORKSAI</button>
            </div>
            <div>
              <div className="text-xs font-bold text-white/50 uppercase tracking-widest mb-4">Legal</div>
              {[["Privacy Policy", "/privacy-policy"], ["Terms of Service", "/terms"], ["Refund Policy", "/refund-policy"], ["Report your content", "/report-content"]].map(([l, href]) => (
                <Link key={l} href={href} prefetch={false} className="block text-sm text-white/40 hover:text-white transition-colors mb-2 no-underline">{l}</Link>
              ))}
            </div>
          </div>
          <div id="free-tools"><FooterFreeTools /></div>
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span className="text-white/30 text-xs">© {new Date().getFullYear()} FORKSAI LLP. All rights reserved.</span>
            <span className="text-white/30 text-xs">FORKSAI is not affiliated with any exam board or testing body.</span>
          </div>
        </div>
        {/* The big FORKSAI, cut out of study pictures that change every 2 seconds. */}
        <div style={{ padding: "8px 16px 28px" }}><FooterWordmark font={FONT} /></div>
      </footer>

      <style>{`
        html { scroll-behavior: smooth; }
        section[id], #free-tools { scroll-margin-top: 84px; }
        .lv-sec { max-width: 1180px; margin-left: auto; margin-right: auto; padding-left: 24px; padding-right: 24px; box-sizing: border-box; }
        .lv-h1 { margin: 0; font-family: ${FONT}; font-weight: 900; font-size: clamp(46px, 8.4vw, 104px); line-height: 0.98; letter-spacing: -0.05em; color: ${INK}; }
        .lv-h2 { margin: 0; font-family: ${FONT}; font-weight: 800; font-size: clamp(38px, 5.2vw, 60px); line-height: 1.02; letter-spacing: -0.04em; text-align: center; color: ${INK}; }
        .lv-navlink { font-family: ${MONO}; font-size: 14px; font-weight: 600; color: ${MUTED}; text-decoration: none; padding: 8px 0; transition: color .2s; }
        .lv-navlink:hover { color: ${INK}; }
        .lv-login { font-family: ${MONO}; font-size: 14px; font-weight: 600; color: ${INK}; background: none; border: 0; cursor: pointer; padding: 8px 16px; border-radius: 12px; transition: background .2s; }
        .lv-login:hover { background: rgba(231,224,233,.5); }
        .lv-getstarted { white-space: nowrap; font-family: ${FONT}; font-weight: 800; font-size: 16px; background: ${LIME}; color: ${INK}; border: 0; height: 40px; padding: 0 20px; border-radius: 10px; cursor: pointer; box-shadow: 4px 4px 0 0 ${INK}; }
        .lv-create { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; font-family: ${FONT}; font-weight: 800; font-size: 16px; background: ${INK}; color: #fff; border: 0; height: 40px; padding: 0 18px 0 14px; border-radius: 10px; cursor: pointer; transition: background .2s; }
        .lv-create:hover { background: #2A1450; }
        .lv-getstarted:active { box-shadow: 2px 2px 0 0 ${INK}; }
        .lv-pill { display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; font-family: ${FONT}; font-weight: 800; white-space: nowrap; cursor: pointer; border: 2px solid ${INK}; transition: background .2s, color .2s; }
        .lv-pill-dark { background: ${INK}; color: #fff; }
        .lv-pill-dark:hover { background: #2A1450; }
        .lv-pill-light { background: #fff; color: ${INK}; }
        .lv-pill-light:hover { background: #F3F0FA; }
        .lv-chip { display: inline-flex; align-items: center; height: 46px; padding: 0 20px; border-radius: 999px; background: #fff; border: 2px solid ${LINE}; font-weight: 600; font-size: 16px; }
        .lv-feat { flex: 0 0 290px; height: 400px; border-radius: 32px; padding: 30px 26px; box-sizing: border-box; display: flex; flex-direction: column; gap: 10px; position: relative; overflow: hidden; border: 0; cursor: pointer; text-align: left; font-family: ${FONT}; transition: filter .2s; }
        .lv-feat:hover { filter: brightness(0.97); }
        .lv-feat img { position: absolute; right: -18px; bottom: -18px; width: 210px; height: 210px; }
        .lv-tutor { position: relative; border-radius: 40px; background: ${INK}; color: #fff; padding: 76px 48px 56px; overflow: hidden; display: flex; flex-direction: column; align-items: center; gap: 18px; text-align: center; }
        .lv-plan { flex: 1 1 380px; border-radius: 32px; padding: 34px; display: flex; flex-direction: column; gap: 14px; box-sizing: border-box; color: ${INK}; }
        .lv-price { font-weight: 900; font-size: 54px; line-height: 1; letter-spacing: -0.03em; }
        .lv-rows { margin: 6px 0 8px; padding: 0 0 0 18px; display: flex; flex-direction: column; gap: 9px; font-size: 16.5px; line-height: 1.45; }
        .lv-video-miso { position: absolute; right: -110px; bottom: 40px; z-index: 3; pointer-events: none; }
        .lv-prop { position: absolute; transform: rotate(var(--r)); animation: lv-bob 6s ease-in-out infinite; user-select: none; }
        @keyframes lv-bob { 0%, 100% { transform: translateY(0) rotate(var(--r)); } 50% { transform: translateY(-12px) rotate(var(--r)); } }
        @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } .lv-prop { animation: none; } }
        @media (max-width: 1280px) { .lv-video-miso { right: -20px; bottom: 30px; zoom: 0.75; } }
        @media (max-width: 900px) {
          .lv-wide { display: none; }
          .lv-props > :first-child { width: 84px !important; height: 84px !important; top: 84px !important; left: 10px !important; }
          .lv-props > svg { width: 110px; height: 110px; top: 80px !important; right: 4px !important; }
          .lv-hero-text { padding-top: 96px !important; }
          .lv-tutor { padding: 56px 20px 40px; border-radius: 28px; }
          .tutor-board { flex-direction: column; }
          .tutor-say { flex-direction: row !important; align-items: flex-end; min-width: 0 !important; }
          .tutor-say > div:first-child { min-height: 120px !important; flex: 1; }
        }
        @media (max-width: 640px) {
          .lv-video-wrap { padding: 0 16px 60px !important; margin-top: 44px !important; }
          .lv-video-miso { display: none; }
          .lv-feat { flex: 1 1 100%; height: 300px; }
          .lv-feat img { width: 160px; height: 160px; }
          .logo-miso { zoom: 0.74; }
          .lv-navwrap { padding: 0 8px !important; }
          .lv-navrow { padding: 0 8px !important; gap: 8px; }
          .lv-navrow > a { font-size: 20px !important; }
          .lv-navbtns { gap: 8px !important; }
          .lv-create { padding: 0 12px 0 10px; font-size: 15px; }
          .lv-getstarted { padding: 0 14px; font-size: 15px; }
        }
      `}</style>
    </div>
  );
}
