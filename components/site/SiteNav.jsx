"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Miso from "@/components/maintenance/Miso";
import { goToDashboard } from "@/lib/goToDashboard";
import { trackSignupClick } from "@/lib/track";

// The home page's nav for every other page: Miso beside FORKSAI, mono links
// to real pages (the home page's own nav points at its sections), Login and
// the lime Get Started. It floats as a card once the page scrolls.
const LINKS = [
  ["AI flashcards", "/ai-flashcards"],
  ["AI tutor", "/ai-study-tools"],
  ["Past papers", "/past-papers"],
  ["Free tools", "/tools"],
  ["Pricing", "/#pricing"],
];

export default function SiteNav({ where = "nav" }) {
  const navRef = useRef(null);
  const [mood, setMood] = useState("idle");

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

  const go = (action) => { trackSignupClick(where, action); goToDashboard({ entry: where, signin: action === "login" ? "login" : "signup" }); };

  return (
    <div className="sx-navwrap">
      <nav ref={navRef} aria-label="Main" className="sx-nav">
        <div className="sx-navrow">
          <Link href="/" className="sx-logo" onMouseEnter={() => setMood("cheer")} onMouseLeave={() => setMood("idle")} onFocus={() => setMood("cheer")} onBlur={() => setMood("idle")}>
            <Miso mood={mood} size={38} title="" className="sx-logo-miso" style={{ marginTop: -6 }} />
            FORKSAI
          </Link>
          <div className="sx-navlinks">
            {LINKS.map(([label, href]) => (
              <Link key={href} href={href} prefetch={false} className="sx-navlink">{label}</Link>
            ))}
          </div>
          <div className="sx-navbtns">
            <a href="https://affiliate.forksai.app" className="sx-affnav">Become an affiliate</a>
            <button type="button" onClick={() => go("login")} className="sx-login">Login</button>
            <button type="button" onClick={() => go("signup")} className="sx-getstarted">Get Started</button>
          </div>
        </div>
      </nav>
    </div>
  );
}
