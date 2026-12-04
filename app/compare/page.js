import ArticlePage, { articleJsonLd, articleMetadata, JsonLd } from "@/components/site/ArticlePage";
import { COMPARE_HUB, COMPARE_CHECKED } from "@/lib/comparisons";

// Every comparison in one place, so each "vs" page has a parent and a
// student weighing tools sees all of them.
const page = {
  path: "/compare",
  crumb: "Compare",
  title: "FORKSAI Compared: Quizlet, Gizmo, Anki, RemNote, Notion | FORKSAI",
  description: "How FORKSAI compares with Quizlet, Gizmo, Anki, RemNote and Notion: features, free plans, prices, and which student should pick which. Written to be fair.",
  h1: "FORKSAI compared",
  lead: "Each comparison says where the other app is the better choice, lists prices with the date they were checked, and ends with who should pick which.",
  updated: COMPARE_CHECKED,
  sections: [
    { id: "all", h2: "Every comparison", blocks: [{ cards: COMPARE_HUB.map((c) => ({ title: c.name, href: c.href, body: c.line })) }] },
    { id: "guides", h2: "Guides across many tools", blocks: [{ cards: [
      { title: "Best AI study tools for university students", href: "/best-ai-study-tools", body: "FORKSAI, NotebookLM, ChatGPT, Quizlet, Anki, Gizmo, Knowt and more, by what each is best at." },
      { title: "Best AI flashcard generators", href: "/best-ai-flashcard-generators", body: "Which ones read PDFs, slides and handwriting, which let you check the cards, and what they cost." },
      { title: "Best AI tools for medical students", href: "/ai-tools-for-medical-students", body: "Spaced repetition decks, question banks and AI for lecture material." },
      { title: "Best AI tools for exam preparation", href: "/ai-exam-preparation-tools", body: "Past papers, mock exams, tutors and revision planning." },
    ] }] },
  ],
  related: ["/answers", "/about", "/ai-tutor", "/pdf-to-flashcards"],
};

export const metadata = articleMetadata(page);

export default function Page() {
  return (
    <>
      <JsonLd data={articleJsonLd(page)} />
      <ArticlePage page={page} />
    </>
  );
}
