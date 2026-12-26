import Link from "next/link";
import SitePage from "@/components/site/SitePage";
import CtaButton from "@/components/site/CtaButton";
import { Crumbs } from "@/components/site/PaperBits";
import { ChangelogStyles, ReleaseEntry } from "@/components/site/ChangelogBits";
import { CHANGELOG_URL, getChangelogs, releaseDate } from "@/lib/changelogs";

// Every FORKSAI release, newest first, each one a short preview: version and
// date on the left, the first picture or changes on the right, and More, which
// opens the release's own page (app/changelog/[version]) in a new tab. At the
// side, a list of releases by month to jump between them.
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

// Releases under the month they came out in, for the side list.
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

      <header className="sx-sec cl-head">
        <Crumbs items={[["FORKSAI", "/"], ["Changelog"]]} />
        <h1>Changelog</h1>
        <p>New features, improvements and fixes in every FORKSAI release, newest first. Everything here is already live in the app.</p>
        <div className="cl-head-row">
          {latest && <a className="cl-chip" href={`#${latest.slug}`}>Latest <b>v{latest.version}</b></a>}
          {releases.length > 0 && <span className="cl-chip"><b>{releases.length}</b> releases · <b>{total}</b> changes</span>}
          <a className="cl-chip" href="/changelog/feed.xml">RSS feed</a>
        </div>
      </header>

      {releases.length > 0 ? (
        <div className="sx-sec cl-layout">
          <div aria-label="Every release">
            {releases.map((r) => <ReleaseEntry key={r.slug} release={r} latest={r === latest} preview />)}
          </div>
          <nav className="cl-toc" aria-label="Releases by month">
            <p className="cl-toc-label">On this page</p>
            {byMonth(releases).map((m) => (
              <div key={m.label}>
                <p className="cl-toc-month">{m.label}</p>
                <ul>
                  {m.items.map((r) => (
                    <li key={r.slug}><a href={`#${r.slug}`}><span>v{r.version}</span>{r.title}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      ) : (
        <section className="sx-sec" style={{ marginTop: 40 }}>
          <p className="sx-note">The release notes are being updated. <Link href="/" style={{ fontWeight: 800 }}>Back to FORKSAI</Link></p>
        </section>
      )}

      <section className="sx-sec" style={{ maxWidth: 920, marginTop: 70 }}>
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
