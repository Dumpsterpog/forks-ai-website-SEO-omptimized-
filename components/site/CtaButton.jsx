"use client";

import { goToDashboard } from "@/lib/goToDashboard";
import { trackSignupClick } from "@/lib/track";

// The one action on a page drawn in the home page's style: off to
// dashboard.forksai.app, whose onboarding asks for sign-in as late as it can.
// `where` names the button in the signup click log.
export default function CtaButton({ where, path = "/", children = "Start free", tone = "dark", size = "lg", style }) {
  const big = size === "lg";
  return (
    <button
      type="button"
      onClick={() => { trackSignupClick(where, "signup"); goToDashboard({ path, entry: where }); }}
      className={`sx-pill ${tone === "dark" ? "sx-pill-dark" : tone === "lime" ? "sx-pill-lime" : "sx-pill-light"}`}
      style={{ height: big ? 64 : 52, padding: big ? "0 38px" : "0 26px", fontSize: big ? 19 : 16.5, ...style }}
    >
      {children}
    </button>
  );
}
