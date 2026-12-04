import Link from "next/link";
import { notFound } from "next/navigation";
import { deckIndexable, getPublicDeck, getPublicDecks, relatedDecks } from "@/lib/publicDecks";
import SitePage from "@/components/site/SitePage";
import CtaButton from "@/components/site/CtaButton";
import RelatedPages from "@/components/site/RelatedPages";
import { Crumbs, PaperCard } from "@/components/site/PaperBits";

// A public deck as a page: its cards in full, readable by search engines, with
// the way into FORKSAI to study them. Built for every public deck at build
// time; any other address is a 404.
// Built with the site, like every other page here.
export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  const decks = await getPublicDecks();
  return decks.map((d) => ({ slug: d.slug }));
}

const clip = (s, n) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}...` : s);
// Cut at a word, for titles: "Thermochemistry and Thermodynamics", not "Thermochemistry and Thermody...".
const clipWords = (s, n) => {
  if (s.length <= n) return s;
  const cut = s.slice(0, n + 1).replace(/\s+\S*$/, "").replace(/[\s,;:&+-]+$/, "").replace(/\s+(and|or|the|of|in|on|to|for|with|a|an|vs)$/i, "");
  return cut.length >= n / 2 ? cut : clip(s, n);
};
const LEVEL = { easy: "Easy", medium: "Medium", hard: "Hard" };

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const deck = await getPublicDeck(slug);
  if (!deck) return {};
  const indexable = deckIndexable(deck, await getPublicDecks());
  const url = `https://forksai.app/flashcard-decks/${deck.slug}`;
  // About 60 characters, so Google shows it whole, and in the words a student
  // searches: "<topic> flashcards". The brand is left off to make room.
  const name = clipWords(deck.title.replace(/\s*flash ?cards?\s*$/i, ""), 36);
  const title = `${name} Flashcards (${deck.cardCount} Questions)`;
  const description = clip(
    `${deck.cardCount} free ${deck.title} flashcards with answers. ${deck.cards[0]?.q || ""} Quiz yourself on them free on FORKSAI.`,
    158,
  );
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    ...(indexable ? {} : { robots: { index: false, follow: true } }),
    openGraph: { type: "article", title: `${title} | FORKSAI`, description, url, images: [{ url: "/body.png", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: `${title} | FORKSAI`, description, images: ["/body.png"] },
  };
}

// The study offer between the cards and after them.
function Band({ at, deck, where, studyPath }) {
  return (
    <div className="sx-band" style={{ padding: "30px 22px", borderRadius: 26, margin: "34px 0" }}>
      <p style={{ margin: 0, fontWeight: 800, fontSize: 21, color: "#fff", lineHeight: 1.25 }}>{at === "end" ? `Study ${clip(deck.title, 40)} the way that sticks` : "Reading the answers is not the same as knowing them."}</p>
      <p style={{ margin: 0, color: "#C9C1DA", fontSize: 16, maxWidth: 520, lineHeight: 1.5 }}>FORKSAI quizzes you on these cards, marks your answers and brings back the ones you miss right before you would forget them.</p>
      <CtaButton where={`${where}_${at}`} path={studyPath} tone="lime" size="md">Quiz me on these cards, free</CtaButton>
    </div>
  );
}

export default async function DeckPage({ params }) {
  const { slug } = await params;
  const deck = await getPublicDeck(slug);
  if (!deck) notFound();
  const decks = await getPublicDecks();
  const more = relatedDecks(deck, decks);
  const url = `https://forksai.app/flashcard-decks/${deck.slug}`;

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Quiz",
      name: `${deck.title} flashcards`,
      about: deck.title,
      url,
      educationalUse: "Practice",
      learningResourceType: "Flashcards",
      isAccessibleForFree: true,
      hasPart: deck.cards.slice(0, 30).map((c) => ({
        "@type": "Question",
        name: clip(c.q, 300),
        acceptedAnswer: { "@type": "Answer", text: clip(c.a, 500) },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://forksai.app" },
        { "@type": "ListItem", position: 2, name: "Flashcard decks", item: "https://forksai.app/flashcard-decks" },
        { "@type": "ListItem", position: 3, name: deck.title, item: url },
      ],
    },
  ];

  const where = "deck_page";
  const studyPath = `/decks/${encodeURIComponent(deck.id)}`;
  return (
    <SitePage where={where}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="sx-sec" style={{ maxWidth: 940, paddingTop: 130, display: "flex", flexDirection: "column", alignItems: "center", gap: 20, textAlign: "center" }}>
        <Crumbs items={[["FORKSAI", "/"], ["Flashcard decks", "/flashcard-decks"], [clip(deck.title, 40)]]} />
        <h1 className="sx-h1" style={{ fontSize: "clamp(34px, 5.6vw, 70px)", overflowWrap: "anywhere" }}>{deck.title} flashcards</h1>
        <p className="sx-lead">{deck.cardCount} cards{deck.difficulty ? `, ${LEVEL[deck.difficulty].toLowerCase()}` : ""}, made and shared by a student on FORKSAI.{deck.description ? ` ${deck.description}` : ""}</p>
        <CtaButton where={`${where}_hero`} path={studyPath}>Quiz me on these cards, free</CtaButton>
        <span className="sx-note" style={{ marginTop: -6 }}>Or <Link href="/ai-flashcards" style={{ fontWeight: 800 }}>make a deck from your own notes</Link>. No card needed.</span>
      </section>

      <section className="sx-sec sx-narrow" style={{ marginTop: 60 }} aria-labelledby="cards-heading">
        <h2 id="cards-heading" className="sx-h3" style={{ marginBottom: 20 }}>All {deck.cardCount} cards</h2>
        <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 14 }}>
          {deck.cards.map((c, i) => (
            <li key={i}>
              <div style={{ background: "#fff", border: "2px solid #E7E4EE", borderRadius: 20, padding: "18px 20px" }}>
                <h3 style={{ margin: 0, fontSize: 17.5, lineHeight: 1.5, fontWeight: 700, overflowWrap: "anywhere" }}><span style={{ fontFamily: "var(--font-jetbrains), monospace", marginRight: 8, color: "#3B2E52" }}>{i + 1}.</span>{c.q}</h3>
                {Array.isArray(c.options) && c.options.length > 0 ? (
                  <ul style={{ margin: "12px 0 0", padding: 0, listStyle: "none", display: "grid", gap: 6 }}>
                    {c.options.map((o, j) => (
                      <li key={j} style={{ fontSize: 16, lineHeight: 1.5, overflowWrap: "anywhere", fontWeight: c.correct?.includes(j) ? 800 : 400, color: c.correct?.includes(j) ? "#11002e" : "#2A1F40" }}>
                        {String.fromCharCode(65 + j)}. {o}{c.correct?.includes(j) ? " (correct)" : ""}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p style={{ margin: "12px 0 0", paddingTop: 12, borderTop: "2px solid #E7E4EE", fontSize: 16, lineHeight: 1.6, color: "#2A1F40", overflowWrap: "anywhere" }}>{c.a}</p>
                )}
              </div>
              {i === 9 && deck.cards.length > 14 && <Band at="mid" deck={deck} where={where} studyPath={studyPath} />}
            </li>
          ))}
        </ol>
        <Band at="end" deck={deck} where={where} studyPath={studyPath} />
      </section>

      {more.length > 0 && (
        <section className="sx-sec" style={{ marginTop: 60 }} aria-labelledby="more-decks">
          <h2 id="more-decks" className="sx-h3" style={{ marginBottom: 20 }}>More flashcard decks</h2>
          <ul className="sx-related">
            {more.map((d) => <li key={d.id}><PaperCard href={`/flashcard-decks/${d.slug}`} title={`${d.title} flashcards`} line={`${d.cardCount} cards, free to study.`} /></li>)}
          </ul>
          <p style={{ marginTop: 18 }}><Link href="/flashcard-decks" style={{ fontWeight: 800 }}>Browse every shared deck</Link></p>
        </section>
      )}
      <RelatedPages hrefs={["/ai-flashcards", "/learn", "/flashcards", "/blog/active-recall"]} title="Make your own" />
      <div style={{ height: 110 }} />
    </SitePage>
  );
}
