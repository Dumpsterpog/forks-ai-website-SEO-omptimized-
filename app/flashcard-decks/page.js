import Link from "next/link";
import { getPublicDecks } from "@/lib/publicDecks";
import SitePage from "@/components/site/SitePage";
import CtaButton from "@/components/site/CtaButton";
import RelatedPages from "@/components/site/RelatedPages";
import { Crumbs, PaperCard } from "@/components/site/PaperBits";

// Every shared deck on one page, A to Z, so each deck page is a link away
// from the rest of the site.

const url = "https://forksai.app/flashcard-decks";
const title = "Free Flashcard Decks Shared by Students";
const description = "Free flashcard decks made and shared by students on FORKSAI: biology, chemistry, medicine, law, history and more. Study any of them with spaced repetition.";

// Built with the site, like every other page here.
export const dynamic = "force-static";
export const metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { type: "website", title: `${title} | FORKSAI`, description, url, images: [{ url: "/body.png", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: `${title} | FORKSAI`, description, images: ["/body.png"] },
};

// The first letter a title files under; anything not A to Z goes under "#".
const letterOf = (t) => {
  const c = t.normalize("NFKD").replace(/[̀-ͯ]/g, "").trim()[0]?.toUpperCase() || "#";
  return /[A-Z]/.test(c) ? c : "#";
};

export default async function LibraryPage() {
  const decks = [...(await getPublicDecks())].sort((a, b) => a.title.localeCompare(b.title, undefined, { sensitivity: "base" }));
  // A to Z, then one "#" group for titles starting with a number or another script.
  const byLetter = new Map();
  for (const d of decks) {
    const l = letterOf(d.title);
    if (!byLetter.has(l)) byLetter.set(l, []);
    byLetter.get(l).push(d);
  }
  const groups = [...byLetter.keys()]
    .sort((a, b) => (a === "#") - (b === "#") || a.localeCompare(b))
    .map((letter) => ({ letter, decks: byLetter.get(letter) }));
  const cards = decks.reduce((n, d) => n + d.cardCount, 0);

  const schema = [
    { "@context": "https://schema.org", "@type": "CollectionPage", name: title, description, url, isPartOf: { "@type": "WebSite", name: "FORKSAI", url: "https://forksai.app" } },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://forksai.app" },
        { "@type": "ListItem", position: 2, name: "Flashcard decks", item: url },
      ],
    },
  ];

  return (
    <SitePage where="deck_library">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="sx-sec" style={{ maxWidth: 940, paddingTop: 130, display: "flex", flexDirection: "column", alignItems: "center", gap: 20, textAlign: "center" }}>
        <Crumbs items={[["FORKSAI", "/"], ["Flashcard decks"]]} />
        <h1 className="sx-h1" style={{ fontSize: "clamp(40px, 6.4vw, 80px)" }}>Free flashcard decks,<br />shared by students.</h1>
        <p className="sx-lead">{decks.length} decks and {cards.toLocaleString("en-US")} cards that students made on FORKSAI and chose to share. Open one to read every card, then let FORKSAI quiz you on it, free.</p>
        <CtaButton where="deck_library_hero" path="/public-decks">Browse them in FORKSAI</CtaButton>
        <span className="sx-note" style={{ marginTop: -6 }}>Or <Link href="/ai-flashcards" style={{ fontWeight: 800 }}>make a deck from your own notes</Link>.</span>
      </section>

      <section className="sx-sec" style={{ marginTop: 60 }}>
        {groups.length > 0 && (
          <nav aria-label="Jump to a letter" style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 36 }}>
            {groups.map((g) => (
              <a key={g.letter} href={`#letter-${g.letter === "#" ? "other" : g.letter}`} className="sx-chip" style={{ height: 38, padding: "0 14px", textDecoration: "none", fontWeight: 800 }}>{g.letter}</a>
            ))}
          </nav>
        )}
        {groups.map((g) => (
          <section key={g.letter} id={`letter-${g.letter === "#" ? "other" : g.letter}`} style={{ marginBottom: 40, scrollMarginTop: 90 }}>
            <h2 className="sx-h3" style={{ marginBottom: 14 }}>{g.letter}</h2>
            <ul className="sx-related">
              {g.decks.map((d) => <li key={d.id}><PaperCard href={`/flashcard-decks/${d.slug}`} title={`${d.title} flashcards`} line={`${d.cardCount} cards, free to study.`} /></li>)}
            </ul>
          </section>
        ))}
        {decks.length === 0 && <p style={{ fontSize: 18 }}>Shared decks are on their way. In the meantime, <Link href="/ai-flashcards" style={{ fontWeight: 800 }}>make your own from your notes</Link>.</p>}
      </section>
      <RelatedPages hrefs={["/ai-flashcards", "/pdf-to-flashcards", "/learn", "/past-papers"]} title="Make your own" />
      <div style={{ height: 110 }} />
    </SitePage>
  );
}
