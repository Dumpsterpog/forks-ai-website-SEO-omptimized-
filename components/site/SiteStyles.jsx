import { FONT, INK, LIME, LINE, MONO, MUTED, PAGE, SOFT } from "@/components/site/theme";

// The classes behind SiteNav, CtaButton, RelatedPages and FeaturePage, in the
// home page's style. Prefixed sx- so they never meet the home page's own lv-
// classes or a tool page's Tailwind.
export default function SiteStyles() {
  return (
    <style>{`
      html { scroll-behavior: smooth; }
      .sx-root { background: ${PAGE}; color: ${INK}; font-family: ${FONT}; min-height: 100vh; overflow-x: clip; }
      /* In the base layer, so Tailwind's colour utilities (the footer's text-white/45 and hover:text-white) win over it: unlayered CSS beats every layer in Tailwind v4. */
      @layer base { .sx-root a { color: inherit; } }
      .sx-sec { max-width: 1180px; margin-left: auto; margin-right: auto; padding-left: 24px; padding-right: 24px; box-sizing: border-box; }
      .sx-narrow { max-width: 820px; }

      .sx-navwrap { position: fixed; top: 0; left: 0; right: 0; z-index: 50; padding: 0 24px; }
      .sx-nav { backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); transition: all .35s cubic-bezier(.4,0,.2,1); }
      .sx-navrow { padding: 0 24px; display: flex; justify-content: space-between; align-items: center; height: 64px; gap: 16px; }
      .sx-logo { display: inline-flex; align-items: center; gap: 8px; font-family: ${FONT}; font-size: 24px; font-weight: 800; color: ${INK}; text-decoration: none; letter-spacing: -0.5px; }
      .sx-navlinks { display: none; align-items: center; gap: 28px; }
      .sx-navlink { font-family: ${MONO}; font-size: 14px; font-weight: 700; color: ${MUTED}; text-decoration: none; padding: 8px 0; transition: color .2s; }
      .sx-navlink:hover { color: ${INK}; }
      .sx-navbtns { display: flex; align-items: center; gap: 12px; }
      .sx-login { display: none; font-family: ${MONO}; font-size: 14px; font-weight: 700; color: ${INK}; background: none; border: 0; cursor: pointer; padding: 8px 16px; border-radius: 12px; transition: background .2s; }
      .sx-login:hover { background: rgba(231,224,233,.5); }
      .sx-affnav { display: none; align-items: center; font-family: ${MONO}; font-size: 14px; font-weight: 700; color: ${INK}; text-decoration: none; height: 40px; padding: 0 14px; border-radius: 10px; border: 2px solid ${INK}; background: #fff; white-space: nowrap; transition: background .2s; }
      .sx-affnav:hover { background: ${LIME}; }
      @media (min-width: 1100px) { .sx-affnav { display: inline-flex; } }
      .sx-getstarted { white-space: nowrap; font-family: ${FONT}; font-weight: 800; font-size: 16px; background: ${LIME}; color: ${INK}; border: 0; height: 40px; padding: 0 20px; border-radius: 10px; cursor: pointer; box-shadow: 4px 4px 0 0 ${INK}; }
      .sx-getstarted:active { box-shadow: 2px 2px 0 0 ${INK}; }
      @media (min-width: 900px) { .sx-navlinks { display: flex; } .sx-login { display: block; } }

      .sx-pill { display: inline-flex; align-items: center; justify-content: center; border-radius: 999px; font-family: ${FONT}; font-weight: 800; white-space: nowrap; cursor: pointer; border: 2px solid ${INK}; transition: background .2s, color .2s; }
      .sx-pill-dark, .sx-root a.sx-pill-dark { background: ${INK}; color: #fff; }
      .sx-pill-dark:hover { background: #2A1450; }
      .sx-pill-light { background: #fff; color: ${INK}; }
      .sx-pill-light:hover { background: #F3F0FA; }
      .sx-pill-lime { background: ${LIME}; color: ${INK}; border-color: ${LIME}; }
      .sx-pill-lime:hover { background: #BDF000; }

      .sx-crumbs { font-family: ${MONO}; font-size: 13px; font-weight: 700; color: ${MUTED}; display: flex; gap: 8px; justify-content: center; flex-wrap: wrap; margin: 0; padding: 0; list-style: none; }
      .sx-crumbs a { text-decoration: none; color: ${MUTED}; }
      .sx-crumbs a:hover { color: ${INK}; text-decoration: underline; }
      .sx-h1 { margin: 0; font-family: ${FONT}; font-weight: 900; font-size: clamp(42px, 7vw, 88px); line-height: 0.98; letter-spacing: -0.05em; color: ${INK}; }
      .sx-h2 { margin: 0; font-family: ${FONT}; font-weight: 800; font-size: clamp(34px, 4.6vw, 54px); line-height: 1.03; letter-spacing: -0.04em; color: ${INK}; }
      .sx-h3 { margin: 0; font-family: ${FONT}; font-weight: 800; font-size: clamp(26px, 3vw, 34px); line-height: 1.1; letter-spacing: -0.03em; color: ${INK}; }
      .sx-lead { margin: 0; max-width: 660px; color: ${SOFT}; font-size: clamp(17px, 1.9vw, 21px); line-height: 1.5; }
      .sx-note { font-weight: 500; font-size: 15px; color: ${SOFT}; }

      .sx-prop { position: absolute; transform: rotate(var(--r)); animation: sx-bob 6s ease-in-out infinite; user-select: none; pointer-events: none; }
      @keyframes sx-bob { 0%, 100% { transform: translateY(0) rotate(var(--r)); } 50% { transform: translateY(-12px) rotate(var(--r)); } }

      .sx-shot { position: relative; border-radius: 28px; background: ${INK}; padding: 10px; line-height: 0; }
      .sx-shot img { width: 100%; height: auto; display: block; border-radius: 20px; }
      .sx-chip { display: inline-flex; align-items: center; height: 44px; padding: 0 18px; border-radius: 999px; background: #fff; border: 2px solid ${LINE}; font-weight: 600; font-size: 15.5px; }

      .sx-step { display: grid; grid-template-columns: 1fr; gap: 28px; align-items: center; }
      .sx-step-num { display: inline-grid; place-items: center; width: 46px; height: 46px; border-radius: 999px; background: ${INK}; color: ${LIME}; font-family: ${MONO}; font-weight: 700; font-size: 17px; }
      .sx-step-body { font-size: 17.5px; line-height: 1.6; color: ${SOFT}; margin: 0; }
      .sx-step-panel { border-radius: 32px; padding: 26px; }
      .sx-step-panel img { width: 100%; height: auto; display: block; border-radius: 16px; border: 2px solid ${INK}; }
      @media (min-width: 900px) {
        .sx-step { grid-template-columns: 5fr 7fr; gap: 56px; }
        .sx-step.sx-flip > :first-child { order: 2; }
      }

      .sx-plan { flex: 1 1 340px; border-radius: 32px; padding: 32px; display: flex; flex-direction: column; gap: 12px; box-sizing: border-box; color: ${INK}; }
      .sx-rows { margin: 4px 0 6px; padding: 0 0 0 18px; display: flex; flex-direction: column; gap: 9px; font-size: 16.5px; line-height: 1.45; }

      .sx-prose { font-size: 18px; line-height: 1.7; color: ${SOFT}; }
      .sx-prose h2 { font-family: ${FONT}; font-weight: 800; font-size: clamp(26px, 3vw, 34px); line-height: 1.12; letter-spacing: -0.03em; color: ${INK}; margin: 56px 0 14px; }
      .sx-prose p { margin: 0 0 16px; }
      .sx-prose a { color: ${INK}; font-weight: 700; text-decoration: underline; text-decoration-thickness: 2px; text-underline-offset: 3px; text-decoration-color: ${LIME}; }
      .sx-prose a:hover { text-decoration-color: ${INK}; }
      .sx-prose ul { margin: 0 0 16px; padding-left: 22px; }
      .sx-prose li { margin-bottom: 6px; }

      .sx-faq { border-top: 2px solid ${LINE}; }
      .sx-faq details { border-bottom: 2px solid ${LINE}; }
      .sx-faq summary { list-style: none; cursor: pointer; display: flex; justify-content: space-between; gap: 20px; align-items: center; padding: 22px 4px; font-weight: 700; font-size: 18.5px; color: ${INK}; }
      .sx-faq summary::-webkit-details-marker { display: none; }
      .sx-faq summary::after { content: "+"; font-family: ${MONO}; font-size: 24px; line-height: 1; color: ${MUTED}; flex-shrink: 0; }
      .sx-faq details[open] summary::after { content: "\\2212"; }
      .sx-faq details p { margin: 0 4px 22px; font-size: 17px; line-height: 1.65; color: ${SOFT}; max-width: 760px; }

      .sx-related { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 14px; }
      .sx-related-link { display: flex; flex-direction: column; gap: 6px; height: 100%; box-sizing: border-box; padding: 20px 22px; border-radius: 22px; background: #fff; border: 2px solid ${LINE}; text-decoration: none; transition: border-color .2s, background .2s; }
      .sx-related-link:hover { border-color: ${INK}; }
      .sx-related-title { display: flex; justify-content: space-between; align-items: center; gap: 10px; font-weight: 800; font-size: 17.5px; color: ${INK}; }
      .sx-related-line { font-size: 15px; line-height: 1.45; color: ${MUTED}; }

      .sx-band { border-radius: 40px; background: ${INK}; color: #fff; padding: 64px 32px; display: flex; flex-direction: column; align-items: center; gap: 18px; text-align: center; position: relative; overflow: hidden; }

      @media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } .sx-prop { animation: none; } }
      @media (max-width: 900px) { .sx-wide { display: none; } }
      @media (max-width: 640px) {
        .sx-navwrap { padding: 0 8px; }
        .sx-navrow { padding: 0 8px; gap: 8px; }
        .sx-logo { font-size: 20px; }
        .sx-logo-miso { zoom: 0.74; }
        .sx-getstarted { padding: 0 14px; font-size: 15px; }
        .sx-hero-props { display: none; }
        .sx-shot { border-radius: 20px; padding: 6px; }
        .sx-shot img { border-radius: 15px; }
        .sx-step-panel { padding: 14px; border-radius: 24px; }
        .sx-band { padding: 48px 20px; border-radius: 28px; }
      }
    `}</style>
  );
}
