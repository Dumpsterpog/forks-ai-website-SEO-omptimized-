// The blog in the home page's look (31 Dec 2026): DM Sans, the off-white page,
// the deep ink, lime, and flat colour tiles with no outlines or shadows. Every
// blog page renders this once; the classes are bl- and used nowhere else.
const INK = "#11002e";

const CSS = `
@font-face { font-family: "DM Sans"; font-weight: 100 1000; font-display: swap; src: url(/fonts/dm-sans.woff2) format("woff2"); }
.bl { min-height: 100vh; background: #FAFAF5; color: ${INK}; font-family: "DM Sans", system-ui, sans-serif; -webkit-font-smoothing: antialiased; overflow-x: clip; }
.bl main a, .bl-nav a { color: inherit; }
.bl :focus-visible { outline: 2px solid ${INK}; outline-offset: 3px; }
.bl-wrap { max-width: 1200px; margin: 0 auto; padding: 0 32px; }

.bl-navwrap { position: fixed; top: 0; left: 0; right: 0; z-index: 50; padding: 0 24px; }
.bl-nav { height: 64px; padding: 0 24px; display: flex; align-items: center; justify-content: space-between; gap: 16px; margin: 0 auto; max-width: 100%; transition: margin .35s, max-width .35s, background .35s; }
.bl-nav[data-up="true"] { margin: 12px auto; max-width: 1100px; border-radius: 16px; background: rgba(250,250,245,.98); box-shadow: 0 4px 32px rgba(17,0,46,.13); }
.bl-links { display: flex; gap: 6px; }
.bl-link { font-size: 14.5px; font-weight: 500; letter-spacing: -.01em; text-decoration: none; padding: 9px 14px; border-radius: 12px; transition: background .2s; }
.bl-link:hover, .bl-login:hover { background: rgba(17,0,46,.07); }
.bl-btns { display: flex; align-items: center; gap: 10px; }
.bl-login, .bl-start { height: 40px; border: 0; border-radius: 12px; cursor: pointer; font: 500 14.5px "DM Sans", sans-serif; letter-spacing: -.01em; white-space: nowrap; transition: background .2s; }
.bl-login { padding: 0 14px; background: none; color: ${INK}; }
.bl-start { padding: 0 20px; background: #141414; color: #fff; }
.bl-start:hover { background: #333; }

.bl-hero { position: relative; padding: 148px 0 84px; }
.bl-heroart { position: absolute; inset: 0; pointer-events: none; -webkit-mask-image: linear-gradient(180deg, #000 62%, transparent); mask-image: linear-gradient(180deg, #000 62%, transparent); }
.bl-herorow { position: relative; display: flex; align-items: flex-end; justify-content: space-between; gap: 32px; flex-wrap: wrap; }
.bl-h1 { margin: 0; font-size: clamp(44px, 6.6vw, 88px); line-height: .98; letter-spacing: -.045em; font-weight: 650; }
.bl-search { display: flex; align-items: center; gap: 10px; width: 340px; max-width: 100%; height: 54px; padding: 0 18px; border-radius: 16px; background: #fff; box-sizing: border-box; }
.bl-search:focus-within { box-shadow: 0 0 0 2px ${INK}; }
.bl-search input { flex: 1; min-width: 0; border: 0; outline: 0 !important; background: none; font: 500 16px "DM Sans", sans-serif; color: ${INK}; }
.bl-search input::placeholder { color: #6B5F85; opacity: 1; }

.bl-pills { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 24px; }
.bl-pill { height: 40px; padding: 0 16px; border: 0; border-radius: 999px; background: #EFECE6; color: ${INK}; font: 600 15px "DM Sans", sans-serif; cursor: pointer; transition: background .2s; }
.bl-pill:hover { background: #E3DFD6; }
.bl-pill[aria-pressed="true"] { background: ${INK}; color: #fff; }
.bl-pill span { opacity: .6; margin-left: 6px; font-weight: 500; }

.bl-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 20px; }
.bl-card { display: flex; flex-direction: column; padding: 10px; border-radius: 30px; background: #fff; text-decoration: none; transition: background .2s; }
.bl-card:hover { background: #ECE7F6; }
.bl-tile { border-radius: 22px; overflow: hidden; }
.bl-cardtext { display: flex; flex-direction: column; flex: 1; gap: 10px; padding: 18px 14px 14px; }
.bl-cardtext strong { font-size: 21px; line-height: 1.18; letter-spacing: -.025em; font-weight: 650; text-wrap: pretty; }
.bl-meta { margin-top: auto; font-size: 14.5px; color: #5C5076; }
.bl-first { grid-column: 1 / -1; flex-direction: row; align-items: stretch; }
.bl-last { grid-column: span var(--s3); flex-direction: var(--dir3); }
.bl-last .bl-tile { flex: 0 0 var(--tile); display: flex; align-items: center; }
.bl-last .bl-cardtext { padding: 26px 26px 20px 30px; } .bl-last strong { font-size: clamp(23px, 2.5vw, 32px); line-height: 1.08; letter-spacing: -.035em; }
.bl-first .bl-tile { flex: 0 0 56%; display: flex; align-items: center; }
.bl-first .bl-cardtext { padding: 34px 30px 26px 40px; gap: 18px; }
.bl-first strong { font-size: clamp(30px, 3.7vw, 50px); line-height: 1.02; letter-spacing: -.04em; }
.bl-desc { font-size: 18px; line-height: 1.5; color: #3B2E52; } .bl-last .bl-desc { font-size: 17px; }
.bl-none { padding: 40px 0 20px; font-size: 18px; }

.bl-cta { margin: 96px 0; border-radius: 40px; background: ${INK}; color: #fff; padding: 64px 40px 60px; display: flex; flex-direction: column; align-items: center; text-align: center; }
.bl-cta h2 { margin: 14px 0 0; font-size: clamp(32px, 4.4vw, 56px); line-height: 1.02; letter-spacing: -.04em; font-weight: 650; max-width: 760px; text-wrap: balance; }
.bl-cta p { margin: 16px 0 0; max-width: 560px; font-size: 18px; line-height: 1.5; color: #C9C1DA; text-wrap: balance; }
.bl-cta button { margin-top: 28px; height: 56px; padding: 0 30px; border: 0; border-radius: 999px; background: #CCFF00; color: ${INK}; font: 700 17px "DM Sans", sans-serif; cursor: pointer; transition: background .2s; }
.bl-cta button:hover { background: #DFFF66; }
.bl-cta :focus-visible { outline-color: #fff; }

.bl-head { margin-top: 88px; border-radius: 40px; display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr); align-items: center; gap: 20px; padding: 48px 36px 48px 52px; }
.bl-back { display: inline-block; font-size: 15.5px; font-weight: 600; text-decoration: none; padding: 8px 14px; margin: 0 0 20px -14px; border-radius: 12px; transition: background .2s; }
.bl-back:hover { background: rgba(17,0,46,.1); }
.bl-head h1 { margin: 0; font-size: clamp(34px, 4.3vw, 58px); line-height: 1.02; letter-spacing: -.042em; font-weight: 650; text-wrap: balance; }
.bl-head p { margin: 22px 0 0; font-size: 16px; font-weight: 500; }

.bl-cols { display: grid; grid-template-columns: 220px minmax(0, 720px) 220px; justify-content: center; gap: 40px; margin-top: 56px; }
.bl-toc { position: sticky; top: 104px; align-self: start; max-height: calc(100vh - 130px); overflow-y: auto; }
.bl-toc a { display: block; padding: 7px 12px; border-radius: 10px; font-size: 14.5px; line-height: 1.35; color: #5C5076; text-decoration: none; transition: background .2s; }
.bl-toc a:hover { background: #EFECE6; }
.bl-toc a[aria-current="true"] { color: ${INK}; font-weight: 650; background: #EFECE6; }

.bl-body { font-size: 18.5px; line-height: 1.65; color: #2A1F40; }
.bl-body > * { margin: 0 0 22px; }
.bl-body h2, .bl-body h3 { font-family: inherit; color: ${INK}; letter-spacing: -.03em; line-height: 1.12; text-wrap: balance; scroll-margin-top: 104px; }
.bl-body h2, .bl-body > h3, .bl-body > div h3 { font-size: 31px; font-weight: 650; margin: 52px 0 16px; }
.bl-body > :first-child, .bl-body > section:first-child h2, .bl-body > div h3:first-child { margin-top: 0; }
.bl-body section h3 { font-size: 21px; font-weight: 650; margin: 26px 0 6px; }
.bl-body p, .bl-body ul, .bl-body ol { margin: 0 0 20px; }
.bl-body a { color: ${INK}; font-weight: 600; text-decoration: underline; text-decoration-thickness: 2px; text-decoration-color: #93A5F0; text-underline-offset: 4px; transition: background .2s; }
.bl-body a:hover { background: #DFE5FF; }
.bl-body b, .bl-body strong { color: ${INK}; font-weight: 700; }
.bl-body ul { padding-left: 22px; list-style: disc; } .bl-body ol { padding-left: 22px; list-style: decimal; }
.bl-body li { margin: 0 0 10px; }
.bl-body li::marker { color: #7C6FA0; }
.bl-body img { border-radius: 24px; }
.bl-body .font-mono { border: 0; border-radius: 16px; background: #EFECE6; color: ${INK}; padding: 18px 20px; font-size: 16px; overflow-x: auto; }
.bl-more > section { max-width: none; margin: 56px 0 0; padding: 30px 32px; border: 0; border-radius: 28px; background: #E9EDFF; color: ${INK}; font-size: 17px; }
.bl-more h2 { font-size: 25px; font-weight: 650; letter-spacing: -.03em; }
.bl-more a { text-underline-offset: 3px; } .bl-more a:hover { background: #CFD8FF; }
.bl-keep { margin: 0 0 24px; font-size: clamp(30px, 3.6vw, 44px); letter-spacing: -.04em; line-height: 1.05; font-weight: 650; }

@media (max-width: 1180px) { .bl-cols { grid-template-columns: minmax(0, 720px); } .bl-toc { display: none; } }
@media (max-width: 960px) {
  .bl-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .bl-links { display: none; }
  .bl-last { grid-column: span var(--s2); flex-direction: var(--dir2); } .bl-last .bl-tile { flex-basis: var(--tile2); }
  .bl-first { flex-direction: column; } .bl-first .bl-tile { flex: none; } .bl-first .bl-cardtext { padding: 22px 16px 16px; gap: 12px; }
}
@media (max-width: 760px) {
  .bl-wrap { padding: 0 16px; }
  .bl-navwrap { padding: 0 8px; } .bl-nav { padding: 0 8px; } .bl-login { display: none; } .bl-start { padding: 0 16px; }
  .bl-hero { padding: 112px 0 56px; } .bl-search { width: 100%; }
  .bl-grid { grid-template-columns: minmax(0, 1fr); gap: 14px; }
  .bl-last .bl-desc { display: none; }
  .bl-last { grid-column: auto; flex-direction: column; } .bl-last .bl-tile { flex: none; } .bl-last .bl-cardtext { padding: 18px 14px 14px; } .bl-last strong { font-size: 21px; }
  .bl-head { margin-top: 72px; grid-template-columns: minmax(0, 1fr); padding: 26px 22px 18px; border-radius: 30px; gap: 24px; }
  .bl-cols { margin-top: 36px; } .bl-body { font-size: 17.5px; } .bl-body h2, .bl-body > h3, .bl-body > div h3 { font-size: 26px; margin-top: 42px; }
  .bl-more > section { padding: 24px 22px; } .bl-cta { margin: 64px 0; padding: 48px 22px 44px; border-radius: 30px; }
}
@media (prefers-reduced-motion: reduce) { .bl * { transition: none !important; } }
`;

export default function BlogStyles() {
  return <style dangerouslySetInnerHTML={{ __html: CSS }} />;
}
