import RemNoteAlternativeContent from "@/components/RemNoteAlternativeContent";
import { jsonLdHtml } from "@/lib/studentTools";
import { comparisonJsonLd, TOOL_OG_IMAGE } from "@/lib/comparePages";
import { REMNOTE_ALTERNATIVE_FAQS } from "@/lib/compareFaqs";

// Search Console (Nov 2026): "remnote alternatives" and "best remnote
// alternatives" were shown here at position 11 to 17. The page now names the
// other options honestly, and the title says so.
const TITLE = "RemNote Alternatives (2026): FORKSAI, Anki, Logseq and More | FORKSAI";
const DESC =
  "RemNote alternatives compared: FORKSAI writes the cards from your PDFs, Anki for hand-made decks, Logseq and Obsidian for linked notes with flashcards, Notion for notes alone. Who each one suits.";

export const metadata = {
  // Absolute rather than the root layout's title template, which spells the
  // brand in mixed case. House style is FORKSAI in caps.
  title: { absolute: TITLE },
  description: DESC,
  alternates: {
    canonical: "https://forksai.app/remnote-alternative",
  },
  openGraph: {
    type: "website",
    siteName: "FORKSAI",
    title: TITLE,
    description:
      "A RemNote alternative for students who would rather hand over a PDF than write cards by hand. What FORKSAI does, and where a notes-first tool still wins.",
    url: "https://forksai.app/remnote-alternative",
    images: TOOL_OG_IMAGE,
  },
};

const schemas = comparisonJsonLd({
  path: "/remnote-alternative",
  name: "RemNote alternative: FORKSAI",
  description:
    "An honest look at replacing RemNote with FORKSAI, a study-first tool that generates flashcard decks and notes from PDFs, slides, documents, pasted text and photos of pages, reviews them with FSRS spaced repetition, and imports existing Quizlet, Anki and CSV decks.",
  faqs: REMNOTE_ALTERNATIVE_FAQS,
});

export default function Page() {
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdHtml(schema) }}
        />
      ))}
      <RemNoteAlternativeContent />
    </>
  );
}
