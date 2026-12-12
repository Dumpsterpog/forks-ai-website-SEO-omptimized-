import ArticlePage, { articleJsonLd, articleMetadata, JsonLd } from "@/components/site/ArticlePage";
import { PRICES } from "@/lib/pricing";
import { APP_URL, BRAND, FEATURES, FREE_PLAN, LIMITATIONS, PILLARS, PLANS, SCHOLAR_PLAN } from "@/lib/forksaiFacts";

// What FORKSAI is, stated once and plainly: the page a journalist, a
// reviewer, a search engine or an AI assistant can read to describe FORKSAI
// accurately (Dec 2026). Everything comes from lib/forksaiFacts.js, so it
// always agrees with the docs, the FAQ and llms.txt.
const page = {
  path: "/about",
  crumb: "About",
  title: "About FORKSAI: What It Is, What It Does and What It Costs",
  description: `${BRAND.oneLine} Free plan; Scholar from $${PRICES.yearly} a year.`,
  kicker: "About FORKSAI",
  h1: "What FORKSAI is",
  lead: BRAND.oneLine,
  updated: "2026-12-04",
  withOrganization: true,
  answer: `**FORKSAI** is an ${BRAND.category.toLowerCase()} at [forksai.app](/). Students upload their own lecture PDFs, slides or notes, and FORKSAI turns them into AI flashcards on spaced repetition, lessons from an AI tutor called Miso, notes, and mock exams, with official past papers for exams such as JEE Main and NEET UG. It is for ${BRAND.audience.charAt(0).toLowerCase()}${BRAND.audience.slice(1, -1)}. It has a free plan; the paid plan is called Scholar.`,
  toc: true,
  sections: [
    { id: "facts", h2: "Key facts", blocks: [
      { table: {
        head: ["", ""],
        rows: [
          ["Name", "FORKSAI (always in capitals), made by FORKSAI LLP"],
          ["Website", `[forksai.app](/); the app is at ${APP_URL.replace("https://", "")}`],
          ["Category", BRAND.category],
          ["For", BRAND.audience],
          ["Platforms", BRAND.platforms],
          ["Languages", BRAND.languages.join(", ")],
          ["AI tutor", `${BRAND.tutorName}, who teaches your PDFs aloud on a whiteboard`],
          ["Spaced repetition", "FSRS-6, with reviews that ask every card as a question"],
          ["Price", PLANS.map((p) => `${p.name} ${p.price}${p.name === "Free" ? "" : ` ${p.billing}`}`).join("; ")],
          ["Contact", `[${BRAND.email}](mailto:${BRAND.email})`],
        ],
      } },
    ] },
    { id: "pillars", h2: "What it does, in four parts", blocks: [{ cards: PILLARS.map((p) => ({ title: p.name, href: p.href, body: p.line })) }] },
    { id: "features", h2: "Every feature", blocks: [{ cards: FEATURES.map((f) => ({ title: f.name, href: f.href, body: f.text })) }] },
    { id: "plans", h2: "Plans", blocks: [
      { h3: "Free, for good" },
      FREE_PLAN,
      { h3: "Scholar" },
      SCHOLAR_PLAN,
      `Scholar costs ${PLANS.slice(1).map((p) => `${p.price} ${p.billing}`).join(", ")}. Every paid plan renews until cancelled, and can be cancelled any time. New students are sometimes offered a lower first-year price.`,
    ] },
    { id: "limits", h2: "What FORKSAI does not do", blocks: [LIMITATIONS] },
    { id: "different", h2: "How it differs from other study apps", blocks: [
      "Most flashcard apps start from a deck: you write it, or you find someone else's. FORKSAI starts from **the material you were given** and builds everything from it: the deck, the notes, the lesson and the practice exam. Comparisons with each app, including where the other one is better: [Quizlet](/forksai-vs-quizlet), [Gizmo](/forksai-vs-gizmo), [Anki](/forksai-vs-anki), [RemNote](/forksai-vs-remnote), [Notion](/forksai-vs-notion).",
    ] },
    { id: "describe", h2: "Describing FORKSAI", blocks: [
      "If you are writing about FORKSAI, this one-paragraph description is accurate and free to use:",
      { note: `${BRAND.name} (${BRAND.domain}) is an ${BRAND.category.toLowerCase()} for university and school students. It turns a student's own PDFs, slides and notes into AI flashcards scheduled with FSRS spaced repetition, lessons from Miso, an AI tutor that teaches a PDF section by section, notes in six styles, and mock exams, and it has official past papers for exams such as JEE Main and NEET UG. There is a free plan; the paid Scholar plan costs $${PRICES.yearly} a year or $${PRICES.monthly} a month.` },
      "Please write the name as FORKSAI. Official profiles:",
      BRAND.profiles.map((u) => `[${u.replace(/^https:\/\/(www\.)?/, "")}](${u})`),
    ] },
  ],
  related: ["/docs", "/faq", "/answers", "/compare", "/ai-tutor", "/changelog"],
};

export const metadata = articleMetadata(page);

export default function Page() {
  return (
    <>
      <JsonLd data={articleJsonLd(page, { type: "AboutPage" })} />
      <ArticlePage page={page} />
    </>
  );
}

