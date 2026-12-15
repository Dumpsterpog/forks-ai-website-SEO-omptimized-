import Link from "next/link";
import { notFound } from "next/navigation";
import SitePage from "@/components/site/SitePage";
import CtaButton from "@/components/site/CtaButton";
import { Crumbs } from "@/components/site/PaperBits";
import { ChangelogStyles, ReleaseEntry } from "@/components/site/ChangelogBits";
import { CHANGELOG_URL, clip, getChangelogs, getRelease, releaseDate, changeSummary } from "@/lib/changelogs";

// One release: everything that changed in it, by kind. Built for every
// published release; any other address is a 404.
export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  const releases = await getChangelogs();
  return releases.map((r) => ({ version: r.slug }));
}

export async function generateMetadata({ params }) {
  const { version } = await params;
  const found = await getRelease(version);
  if (!found) return {};
  const { release: r } = found;
  const url = `${CHANGELOG_URL}/${r.slug}`;
  const title = clip(`FORKSAI ${r.version}: ${r.title}`, 70);
  const description = clip(`What changed in FORKSAI ${r.version}${r.date ? `, released ${releaseDate(r)}` : ""}: ${changeSummary(r)}. ${r.changes[0].text}`, 158);
  return {
    title: { absolute: title },
    description,
    // Kept for anyone with the link and for the changelog's own links, but out
    // of search: /changelog is the page that answers "what's new in FORKSAI".
    robots: { index: false, follow: true },
    alternates: { canonical: url, types: { "application/rss+xml": `${CHANGELOG_URL}/feed.xml` } },
    openGraph: { type: "article", siteName: "FORKSAI", title, description, url, ...(r.date ? { publishedTime: r.date } : {}), images: [{ url: "/body.png", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: ["/body.png"] },
  };
}

export default async function ReleasePage({ params }) {
  const { version } = await params;
  const found = await getRelease(version);
  if (!found) notFound();
  const { release: r, newer, older } = found;
  const url = `${CHANGELOG_URL}/${r.slug}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "TechArticle",
      headline: clip(`FORKSAI ${r.version}: ${r.title}`, 110),
      description: changeSummary(r),
      url,
      ...(r.date ? { datePublished: r.date, dateModified: r.date } : {}),
      author: { "@type": "Organization", name: "FORKSAI", url: "https://forksai.app" },
      publisher: { "@type": "Organization", name: "FORKSAI", url: "https://forksai.app" },
      about: { "@type": "SoftwareApplication", name: "FORKSAI", applicationCategory: "EducationalApplication", operatingSystem: "Web, Android", softwareVersion: r.version, url: "https://forksai.app" },
      articleBody: r.changes.map((c) => c.text).join(" "),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "FORKSAI", item: "https://forksai.app" },
        { "@type": "ListItem", position: 2, name: "Changelog", item: CHANGELOG_URL },
        { "@type": "ListItem", position: 3, name: `Version ${r.version}`, item: url },
      ],
    },
  ];

  return (
    <SitePage where="changelog_release">
      <ChangelogStyles />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <header className="sx-sec cl-head" style={{ maxWidth: 1000 }}>
        <Crumbs items={[["FORKSAI", "/"], ["Changelog", "/changelog"], [`v${r.version}`]]} />
      </header>
      <div className="sx-sec" style={{ maxWidth: 1000, marginTop: 28 }}>
        <ReleaseEntry release={r} latest={!newer} as="h1" />
        <nav className="cl-nav" aria-label="Other releases">
          {older ? (
            <Link href={`/changelog/${older.slug}`} prefetch={false}>
              <small>Previous: v{older.version}</small>
              <strong>{older.title}</strong>
            </Link>
          ) : <span />}
          {newer ? (
            <Link href={`/changelog/${newer.slug}`} prefetch={false} style={{ textAlign: "right" }}>
              <small>Next: v{newer.version}</small>
              <strong>{newer.title}</strong>
            </Link>
          ) : <span />}
        </nav>
        <p style={{ marginTop: 22 }}><Link href="/changelog" className="cl-permalink" style={{ marginTop: 0 }}>See every release</Link></p>
      </div>

      <section className="sx-sec" style={{ maxWidth: 860, marginTop: 70 }}>
        <div className="sx-band" style={{ padding: "30px 22px", borderRadius: 26 }}>
          <p style={{ margin: 0, fontWeight: 800, fontSize: 21, color: "#fff", lineHeight: 1.25 }}>{newer ? "Get every update since this one" : "Everything here is live now"}</p>
          <p style={{ margin: 0, color: "#C9C1DA", fontSize: 16, maxWidth: 520, lineHeight: 1.5 }}>FORKSAI turns your notes into flashcards, quizzes you on them, and has Miso teach your PDF. Free to start.</p>
          <CtaButton where="changelog_release_end" tone="lime" size="md">Try FORKSAI free</CtaButton>
        </div>
      </section>
      <div style={{ height: 110 }} />
    </SitePage>
  );
}
