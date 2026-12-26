import Link from "next/link";
import { INK, LIME, LILAC, MINT, LINE, MUTED, SOFT, MONO, FONT } from "@/components/site/theme";
import { groupChanges, releaseDate, changeSummary } from "@/lib/changelogs";
import { CHANGELOG_SHOTS } from "@/lib/changelogShots";

// The /changelog pages' own parts, laid out like a docs changelog: each release
// is a row with its version and date on the left (held in place while the
// release scrolls past) and what changed on the right. Hover changes colour
// only, never moves.
const KIND_BG = { new: LIME, improvement: LILAC, fix: MINT, patch: LINE };

export function KindTag({ kind, children }) {
  return <span className="cl-tag" style={{ background: KIND_BG[kind] || LINE }}>{children}</span>;
}

// One release. `linkTitle` makes the title a link to the release's own page
// (on the index); the release page shows it as its heading instead.
export function ReleaseEntry({ release: r, latest, linkTitle, as: Heading = "h2" }) {
  const date = releaseDate(r, { day: "numeric", month: "short", year: "numeric" });
  return (
    <article className="cl-entry" id={r.slug} aria-labelledby={`t-${r.slug}`}>
      <div className="cl-side">
        <div className="cl-side-in">
          <span className={`cl-ver${latest ? " cl-ver-lime" : ""}`}>v{r.version}</span>
          {date && <time className="cl-date" dateTime={r.date || undefined}>{date}</time>}
          {latest && <span className="cl-latest-tag">Latest</span>}
        </div>
      </div>
      <div className="cl-main">
        <Heading id={`t-${r.slug}`} className="cl-title">
          {linkTitle ? <Link href={`/changelog/${r.slug}`} prefetch={false}>{r.title}</Link> : r.title}
        </Heading>
        <p className="cl-summary">{changeSummary(r)}</p>
        {CHANGELOG_SHOTS[r.version] && (
          <div className="cl-shots">
            {CHANGELOG_SHOTS[r.version].map((s, i) => (
              <figure key={s.src} className={`cl-shot${i === 0 ? " cl-shot-wide" : ""}`}>
                <img src={s.src} width={s.width} height={s.height} alt={s.alt} loading={latest ? "eager" : "lazy"} decoding="async" />
                <figcaption>{s.caption}</figcaption>
              </figure>
            ))}
          </div>
        )}
        {groupChanges(r).map((g) => (
          <section key={g.id} className="cl-group" aria-label={`${g.label} in v${r.version}`}>
            <h3><KindTag kind={g.id}>{g.label}</KindTag></h3>
            <ul className="cl-changes">
              {g.items.map((c, i) => <li key={i}>{c.text}</li>)}
            </ul>
          </section>
        ))}
        {linkTitle && <Link href={`/changelog/${r.slug}`} prefetch={false} className="cl-permalink">Link to v{r.version}</Link>}
      </div>
    </article>
  );
}

export function ChangelogStyles() {
  return (
    <style>{`
      .cl-head { padding-top: 128px; display: flex; flex-direction: column; gap: 18px; }
      .cl-head .sx-crumbs { justify-content: flex-start; }
      .cl-head h1 { margin: 0; font-family: ${FONT}; font-weight: 900; font-size: clamp(40px, 6vw, 72px); line-height: 1; letter-spacing: -0.05em; color: ${INK}; }
      .cl-head p { margin: 0; max-width: 620px; font-size: clamp(17px, 1.8vw, 19px); line-height: 1.55; color: ${SOFT}; }
      .cl-head-row { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 4px; }
      .cl-chip { display: inline-flex; align-items: center; gap: 8px; height: 38px; padding: 0 16px; border-radius: 999px; border: 2px solid ${LINE}; background: #fff; font-family: ${MONO}; font-size: 13.5px; font-weight: 700; color: ${INK}; text-decoration: none; transition: border-color .15s, background .15s; }
      a.cl-chip:hover { border-color: ${INK}; }
      .cl-chip b { font-weight: 800; }

      .cl-layout { display: grid; grid-template-columns: minmax(0, 1fr); gap: 56px; margin-top: 48px; }
      @media (min-width: 1100px) { .cl-layout { grid-template-columns: minmax(0, 1fr) 220px; } }

      .cl-entry { display: grid; grid-template-columns: 170px minmax(0, 1fr); gap: 40px; padding: 44px 0 48px; border-top: 1px solid ${LINE}; }
      .cl-entry:first-child { border-top: 0; padding-top: 8px; }
      .cl-side-in { position: sticky; top: 96px; display: flex; flex-direction: column; align-items: flex-start; gap: 10px; }
      .cl-ver { font-family: ${MONO}; font-size: 13.5px; font-weight: 800; color: ${INK}; background: #fff; border: 2px solid ${LINE}; border-radius: 999px; padding: 4px 12px; white-space: nowrap; }
      .cl-ver-lime { background: ${LIME}; border-color: ${LIME}; }
      .cl-date { font-family: ${MONO}; font-size: 13px; font-weight: 700; color: ${MUTED}; white-space: nowrap; }
      .cl-latest-tag { font-size: 12px; font-weight: 800; color: #fff; background: ${INK}; border-radius: 6px; padding: 3px 8px; }

      .cl-main { min-width: 0; }
      .cl-title { margin: 0; font-family: ${FONT}; font-weight: 800; font-size: clamp(24px, 2.6vw, 30px); line-height: 1.18; letter-spacing: -0.025em; color: ${INK}; overflow-wrap: anywhere; }
      h1.cl-title { font-size: clamp(32px, 4.4vw, 48px); line-height: 1.08; letter-spacing: -0.04em; }
      .cl-title a { text-decoration: none; color: ${INK}; transition: color .15s; }
      .cl-title a:hover { color: #5B4A7A; }
      .cl-summary { margin: 8px 0 0; font-family: ${MONO}; font-size: 13.5px; font-weight: 700; color: ${MUTED}; }
      .cl-shots { display: grid; grid-template-columns: minmax(0, 1fr); gap: 22px; margin-top: 26px; }
      .cl-shot { margin: 0; }
      .cl-shot img { display: block; width: 100%; height: auto; border-radius: 14px; border: 1px solid ${LINE}; background: ${LINE}; }
      .cl-shot figcaption { margin-top: 10px; font-family: ${MONO}; font-size: 13px; font-weight: 700; color: ${MUTED}; }
      @media (min-width: 900px) { .cl-shot:not(.cl-shot-wide) { max-width: 78%; } }
      .cl-group { margin-top: 26px; }
      .cl-group h3 { margin: 0 0 10px; }
      .cl-tag { display: inline-block; font-family: ${FONT}; font-size: 13px; font-weight: 800; color: ${INK}; border-radius: 6px; padding: 3px 10px; }
      .cl-changes { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 10px; }
      .cl-changes li { position: relative; padding-left: 20px; font-size: 16.5px; line-height: 1.65; color: ${SOFT}; overflow-wrap: anywhere; }
      .cl-changes li::before { content: ""; position: absolute; left: 4px; top: 0.72em; width: 6px; height: 6px; border-radius: 2px; background: ${INK}; }
      .cl-permalink { display: inline-block; margin-top: 26px; font-family: ${MONO}; font-size: 13px; font-weight: 700; color: ${MUTED}; text-decoration: underline; text-underline-offset: 3px; transition: color .15s; }
      .cl-permalink:hover { color: ${INK}; }

      .cl-toc { display: none; }
      @media (min-width: 1100px) {
        .cl-toc { display: block; position: sticky; top: 96px; align-self: start; max-height: calc(100vh - 120px); overflow-y: auto; padding-right: 4px; }
      }
      .cl-toc-label { margin: 0 0 12px; font-family: ${MONO}; font-size: 12px; font-weight: 800; color: ${MUTED}; }
      .cl-toc-month { margin: 16px 0 6px; font-size: 13px; font-weight: 800; color: ${INK}; }
      .cl-toc ul { list-style: none; margin: 0; padding: 0 0 0 12px; border-left: 1px solid ${LINE}; }
      .cl-toc a { display: block; padding: 4px 0; font-size: 13.5px; line-height: 1.35; color: ${MUTED}; text-decoration: none; transition: color .15s; }
      .cl-toc a:hover { color: ${INK}; }
      .cl-toc a span { font-family: ${MONO}; font-size: 12px; font-weight: 700; margin-right: 6px; }

      .cl-nav { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 24px; }
      .cl-nav a { display: flex; flex-direction: column; gap: 6px; padding: 18px 20px; border-radius: 16px; border: 2px solid ${LINE}; background: #fff; text-decoration: none; color: ${INK}; transition: border-color .15s; min-width: 0; }
      .cl-nav a:hover { border-color: ${INK}; }
      .cl-nav small { font-family: ${MONO}; font-size: 12.5px; font-weight: 700; color: ${MUTED}; }
      .cl-nav strong { font-size: 16px; line-height: 1.35; overflow-wrap: anywhere; }

      @media (max-width: 760px) {
        .cl-entry { grid-template-columns: minmax(0, 1fr); gap: 14px; padding: 34px 0 38px; }
        .cl-side-in { position: static; flex-direction: row; align-items: center; flex-wrap: wrap; }
        .cl-nav { grid-template-columns: 1fr; }
      }
    `}</style>
  );
}
