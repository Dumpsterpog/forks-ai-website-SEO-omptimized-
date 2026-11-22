"use client";

import { useEffect, useState } from "react";
import { countInApp, detectInApp, openInBrowser } from "@/lib/inAppBrowser";

// A bar across the top of every page for a visitor inside TikTok's,
// Instagram's or another app's built-in browser: signing up needs Google, and
// Google refuses inside those browsers. One tap opens the page in Chrome or
// Safari; when the app blocks that, the bar says where its menu is. Closing it
// lasts for the visit.

const RUST = "#C0563A";
const INK = "#1C1A16";
const CREAM = "#F7F3EA";

export default function InAppBanner() {
  const [info, setInfo] = useState(null);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const found = detectInApp();
    if (!found) return;
    try { if (sessionStorage.getItem("forks_inapp_bar_closed")) return; } catch { /* show it */ }
    setInfo(found);
    try {
      if (!sessionStorage.getItem("forks_inapp_bar_shown")) {
        sessionStorage.setItem("forks_inapp_bar_shown", "1");
        countInApp("shown", found);
      }
    } catch { /* counted each page, then */ }
  }, []);

  if (!info) return null;
  const browser = info.os === "android" ? "Chrome" : info.os === "ios" ? "Safari" : "your browser";
  const row = info.app === "instagram" || info.app === "facebook" ? "Open in external browser" : "Open in browser";

  const open = () => {
    countInApp("open", info);
    if (!openInBrowser(info)) { setStuck(true); return; }
    setTimeout(() => { if (document.visibilityState === "visible") setStuck(true); }, 1600);
  };
  const close = () => {
    try { sessionStorage.setItem("forks_inapp_bar_closed", "1"); } catch { /* closed for this page */ }
    setInfo(null);
  };

  return (
    <div role="region" aria-label="Open in your browser" style={{ position: "sticky", top: 0, zIndex: 60, background: INK, color: CREAM, fontFamily: "inherit" }}>
      <div style={{ maxWidth: 960, margin: "0 auto", padding: "10px 14px", display: "flex", alignItems: "center", gap: 10 }}>
        <p style={{ flex: 1, minWidth: 0, margin: 0, fontSize: 13.5, lineHeight: 1.4 }}>
          {stuck
            ? <>Tap <b>•••</b> at the top right, then <b>{row}</b>.</>
            : <>Signing up doesn&apos;t work inside {info.name}. Open FORKSAI in {browser}.</>}
        </p>
        {info.os !== "other" && !stuck && (
          <button type="button" onClick={open} style={{ flexShrink: 0, minHeight: 38, padding: "0 14px", borderRadius: 10, border: 0, background: RUST, color: "#fff", fontSize: 14, fontWeight: 800, fontFamily: "inherit", cursor: "pointer" }}>
            Open in {browser}
          </button>
        )}
        <button type="button" onClick={close} aria-label="Close" style={{ flexShrink: 0, width: 32, height: 32, borderRadius: 8, border: 0, background: "transparent", color: CREAM, fontSize: 20, lineHeight: 1, cursor: "pointer" }}>×</button>
      </div>
    </div>
  );
}
