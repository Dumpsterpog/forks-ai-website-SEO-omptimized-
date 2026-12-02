import Link from "next/link";
import SitePage from "@/components/site/SitePage";
import CtaButton from "@/components/site/CtaButton";
import { Crumbs } from "@/components/site/PaperBits";
import { ChangelogStyles, KindTag } from "@/components/site/ChangelogBits";
import { CHANGELOG_URL, getChangelogs, groupChanges, releaseDate, changeSummary } from "@/lib/changelogs";

// Every FORKSAI release, newest first. A release opens on its own page
// (app/changelog/[version]), so each one has an address to share and index.
export const dynamic = "force-static";

const TITLE = "FORKSAI Changelog: Every Update and New Feature";
const DESC = "Every FORKSAI release: new features, improvements and fixes to the AI tutor, flashcards, spaced repetition reviews, past papers and the Android app.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: CHANGELOG_URL, types: { "application/rss+xml": `${CHANGELOG_URL}/feed.xml` } },
  openGraph: { type: "website", siteName: "FORKSAI", title: TITLE, description: DESC, url: CHANGELOG_URL, images: [{ url: "/body.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: ["/body.png"] },
};

// Releases under the month they came out in.
function byMonth(releases) {
  const months = [];
  for (const r of releases) {
    const label = releaseDate(r, { month: "long", year: "numeric" }) || "Earlier";
    const last = months[months.length - 1];
    if (last?.label === label) last.items.push(r);
    else months.push({ label, items: [r] });
  }
  return months;
}

export default async function ChangelogIndex() {
  const releases = await getChangelogs();
  const latest = releases[0];
  const total = releases.reduce((n, r) => n + r.changes.length, 0);

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "FORKSAI changelog",
      description: DESC,
      url: CHANGELOG_URL,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: releases.length,
        itemListElement: releases.map((r, i) => ({ "@type": "ListItem", position: i + 1, url: `${CHANGELOG_URL}/${r.slug}`, name: `FORKSAI ${r.version}: ${r.title}` })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "FORKSAI", item: "https://forksai.app" },
        { "@type": "ListItem", position: 2, name: "Changelog", item: CHANGELOG_URL },
      ],
    },
  ];

  return (
    <SitePage where="changelog">
      <ChangelogStyles />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="sx-sec" style={{ maxWidth: 920, paddingTop: 130, display: "flex", flexDirection: "column", alignItems: "center", gap: 20, textAlign: "center" }}>
        <Crumbs items={[["FORKSAI", "/"], ["Changelog"]]} />
        <h1 className="sx-h1" style={{ fontSize: "clamp(42px, 6.6vw, 84px)" }}>What&apos;s new<br />in FORKSAI.</h1>
        <p className="sx-lead">
          {releases.length
            ? `${releases.length} releases and ${total} changes so far. Tap a version to see everything that changed in it.`
            : "Every release of FORKSAI, with everything that changed in it."}
        </p>
        <span className="sx-note"><a href="/changelog/feed.xml" style={{ fontWeight: 800 }}>Follow by RSS</a></span>
      </section>

      {releases.length > 0 && (
        <section className="sx-sec" style={{ maxWidth: 920, marginTop: 56 }} aria-label="Every release">
          {byMonth(releases).map((m) => (
            <div key={m.label} style={{ marginTop: 26 }}>
              <h2 className="cl-month">{m.label}</h2>
              <ul className="cl-list">
                {m.items.map((r) => (
                  <li key={r.slug} id={r.slug}>
                    <details className="cl-item" open={r === latest}>
                      <summary className="cl-row">
                        <span className={`cl-ver${r === latest ? " cl-ver-lime" : ""}`}>v{r.version}</span>
                        <span className="cl-row-main">
                          <span className="cl-row-title">{r.title}</span>
                          <span className="cl-row-line">{changeSummary(r)}</span>
                        </span>
                        <time className="cl-row-date" dateTime={r.date || undefined}>{releaseDate(r, { day: "numeric", month: "short", year: "numeric" })}</time>
                      </summary>
                      <div className="cl-body">
                        {groupChanges(r).map((g) => (
                          <div key={g.id} className="cl-body-group">
                            <h3><KindTag kind={g.id}>{g.label}</KindTag></h3>
                            <ul className="cl-changes">
                              {g.items.map((c, i) => <li key={i}>{c.text}</li>)}
                            </ul>
                          </div>
                        ))}
                        <Link href={`/changelog/${r.slug}`} prefetch={false} className="cl-permalink">Open v{r.version} on its own page</Link>
                      </div>
                    </details>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      )}

      <section className="sx-sec" style={{ maxWidth: 920, marginTop: 80 }}>
        <div className="sx-band" style={{ padding: "30px 22px", borderRadius: 26 }}>
          <p style={{ margin: 0, fontWeight: 800, fontSize: 21, color: "#fff", lineHeight: 1.25 }}>Try the newest FORKSAI</p>
          <p style={{ margin: 0, color: "#C9C1DA", fontSize: 16, maxWidth: 520, lineHeight: 1.5 }}>Every change on this page is already live. Turn your notes into flashcards, or have Miso teach your PDF.</p>
          <CtaButton where="changelog_end" tone="lime" size="md">Start free</CtaButton>
        </div>
      </section>
      <div style={{ height: 110 }} />
    </SitePage>
  );
}
