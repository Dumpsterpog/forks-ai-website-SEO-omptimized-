import { INK, LIME, LILAC, MINT, LINE, MUTED, SOFT, MONO, FONT } from "@/components/site/theme";

// The /changelog pages' own parts. Hover changes colour only, never moves.
const KIND_BG = { new: LIME, improvement: LILAC, fix: MINT, patch: LINE };

export function KindCount({ kind, n, label }) {
  return <span className="cl-kind" style={{ background: KIND_BG[kind] || LINE }}>{n} {label}</span>;
}

export function KindTag({ kind, children }) {
  return <span className="cl-tag" style={{ background: KIND_BG[kind] || LINE }}>{children}</span>;
}

export function ChangelogStyles() {
  return (
    <style>{`
      .cl-ver { font-family: ${MONO}; font-size: 14px; font-weight: 800; color: ${INK}; background: #fff; border: 2px solid ${LINE}; border-radius: 999px; padding: 5px 12px; white-space: nowrap; flex-shrink: 0; }
      .cl-ver-lime { background: ${LIME}; border-color: ${LIME}; }
      .cl-meta { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; font-family: ${MONO}; font-size: 14px; font-weight: 700; color: ${MUTED}; }
      .cl-latest { display: flex; flex-direction: column; gap: 16px; padding: 28px; border-radius: 26px; background: #fff; border: 2px solid ${LINE}; text-decoration: none; color: ${INK}; transition: border-color .15s; }
      .cl-latest:hover { border-color: ${INK}; }
      .cl-latest-title { font-family: ${FONT}; font-weight: 800; font-size: clamp(24px, 3.2vw, 34px); line-height: 1.15; letter-spacing: -0.02em; }
      .cl-kinds { display: flex; flex-wrap: wrap; gap: 8px; }
      .cl-kind, .cl-tag { font-size: 13.5px; font-weight: 800; color: ${INK}; border-radius: 999px; padding: 5px 12px; }
      .cl-open { font-weight: 800; font-size: 16px; text-decoration: underline; text-underline-offset: 4px; }
      .cl-month { margin: 0 0 10px; font-family: ${MONO}; font-size: 13px; font-weight: 800; color: ${MUTED}; }
      .cl-list { list-style: none; margin: 0; padding: 0; border-top: 2px solid ${LINE}; }
      .cl-list > li { border-bottom: 2px solid ${LINE}; }
      .cl-row { display: flex; align-items: center; gap: 18px; padding: 18px 12px; text-decoration: none; color: ${INK}; border-radius: 14px; transition: background .15s; }
      .cl-row:hover { background: #fff; }
      .cl-row-main { display: flex; flex-direction: column; gap: 4px; min-width: 0; flex: 1; }
      .cl-row-title { font-weight: 800; font-size: 18px; line-height: 1.3; overflow-wrap: anywhere; }
      .cl-row-line { font-size: 15px; color: ${MUTED}; }
      .cl-row-date { font-family: ${MONO}; font-size: 13.5px; font-weight: 700; color: ${MUTED}; white-space: nowrap; }
      .cl-item > summary { list-style: none; cursor: pointer; }
      .cl-item > summary::-webkit-details-marker { display: none; }
      .cl-item > summary::after { content: "+"; font-family: ${MONO}; font-size: 24px; line-height: 1; color: ${MUTED}; flex-shrink: 0; }
      .cl-item[open] > summary::after { content: "−"; }
      .cl-item[open] > summary { background: #fff; }
      .cl-body { padding: 6px 12px 26px; }
      .cl-body-group { margin-top: 18px; }
      .cl-body-group h3 { margin: 0 0 10px; }
      .cl-permalink { display: inline-block; margin-top: 18px; font-weight: 800; font-size: 15px; color: ${INK}; }
      .cl-group { margin-top: 44px; }
      .cl-group h2 { display: flex; align-items: center; gap: 12px; margin: 0 0 16px; font-family: ${FONT}; font-weight: 800; font-size: 26px; letter-spacing: -0.02em; color: ${INK}; }
      .cl-changes { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px; }
      .cl-changes li { background: #fff; border: 2px solid ${LINE}; border-radius: 18px; padding: 16px 20px; font-size: 17px; line-height: 1.6; color: ${SOFT}; overflow-wrap: anywhere; }
      .cl-nav { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 56px; }
      .cl-nav a { display: flex; flex-direction: column; gap: 6px; padding: 18px 20px; border-radius: 18px; border: 2px solid ${LINE}; background: #fff; text-decoration: none; color: ${INK}; transition: border-color .15s; min-width: 0; }
      .cl-nav a:hover { border-color: ${INK}; }
      .cl-nav small { font-family: ${MONO}; font-size: 13px; font-weight: 700; color: ${MUTED}; }
      .cl-nav strong { font-size: 16.5px; line-height: 1.35; overflow-wrap: anywhere; }
      @media (max-width: 640px) {
        .cl-row { flex-wrap: wrap; gap: 8px 12px; padding: 16px 4px; }
        .cl-row-main { flex-basis: 100%; order: 3; }
        .cl-latest { padding: 22px 18px; }
        .cl-nav { grid-template-columns: 1fr; }
      }
    `}</style>
  );
}
