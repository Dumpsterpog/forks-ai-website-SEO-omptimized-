// The browsers built into TikTok, Instagram, Facebook and the like, where
// Google refuses to sign anyone in. A visitor from a video lands here first,
// so the site says so at the top of every page (components/InAppBanner.jsx)
// and offers one tap to the real browser. The app has the same check before
// its own sign-in (the app's src/utils/inAppBrowser.js); both count on the
// app's server (userHandler?action=inAppVisit).

const APPS = [
  [/musical_ly|BytedanceWebview|TikTok|trill_/i, "tiktok", "TikTok"],
  [/Instagram/, "instagram", "Instagram"],
  [/FBAN|FBAV|FB_IAB|FBIOS|MessengerForiOS/, "facebook", "Facebook"],
  [/Snapchat/i, "snapchat", "Snapchat"],
  [/LinkedInApp/i, "linkedin", "LinkedIn"],
  [/\bLine\//, "line", "LINE"],
  [/Pinterest/i, "pinterest", "Pinterest"],
  [/Twitter|TwitterAndroid/i, "x", "X"],
];

export function detectInApp(ua = typeof navigator !== "undefined" ? navigator.userAgent : "") {
  if (!ua) return null;
  const os = /iPhone|iPad|iPod/.test(ua) ? "ios" : /Android/.test(ua) ? "android" : "other";
  for (const [re, app, name] of APPS) if (re.test(ua)) return { app, name, os };
  if (os === "android" && /;\s?wv\)/.test(ua)) return { app: "webview", name: "this app", os };
  if (os === "ios" && !/Safari\//.test(ua)) {
    let standalone = false;
    try { standalone = Boolean(window.navigator.standalone) || window.matchMedia("(display-mode: standalone)").matches; } catch { /* not a home-screen app */ }
    if (!standalone) return { app: "webview", name: "this app", os };
  }
  return null;
}

// This page's address for the real browser, with where the visitor came from
// (the link's tag noted on this visit, else the app itself).
export function escapeUrl(info) {
  const u = new URL(window.location.href);
  if (!u.searchParams.get("source") && !u.searchParams.get("utm_source")) {
    let noted = null;
    try { noted = JSON.parse(sessionStorage.getItem("forks_src") || "null"); } catch { /* none */ }
    if (noted?.source || noted?.utm_source) {
      for (const k of ["source", "utm_source", "utm_medium", "utm_campaign", "utm_content"]) if (noted[k]) u.searchParams.set(k, noted[k]);
    } else {
      u.searchParams.set("source", info?.app && info.app !== "webview" ? info.app : "inapp");
    }
  }
  if (info?.app) u.searchParams.set("from_app", info.app);
  return u.toString();
}

// Android: an intent for Chrome (the default browser if Chrome is missing).
// iPhone (iOS 17 and later): Safari's own scheme. Some apps block both.
export function openInBrowser(info) {
  const url = escapeUrl(info);
  try {
    if (info?.os === "android") {
      const u = new URL(url);
      window.location.href = `intent://${u.host}${u.pathname}${u.search}#Intent;scheme=https;package=com.android.chrome;S.browser_fallback_url=${encodeURIComponent(url)};end`;
      return true;
    }
    if (info?.os === "ios") {
      window.location.href = `x-safari-${url}`;
      return true;
    }
  } catch { /* the menu hint is on screen */ }
  return false;
}

export function countInApp(step, info) {
  try {
    fetch("https://dashboard.forksai.app/api/userHandler?action=inAppVisit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ step, app: info?.app || "unknown", os: info?.os || "other" }),
      keepalive: true,
    }).catch(() => {});
  } catch { /* counting never gets in the way */ }
}
