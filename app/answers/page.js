import ArticlePage, { articleJsonLd, articleMetadata, JsonLd } from "@/components/site/ArticlePage";
import { ANSWER_LIST } from "@/lib/answers";
import { COMPARE_CHECKED } from "@/lib/comparisons";

// Every direct answer in one place, each with its short answer, so the index
// itself answers the questions it lists.
const page = {
  path: "/answers",
  crumb: "Answers",
  title: "Answers: AI Flashcards, AI Tutors, Spaced Repetition and Exam Prep | FORKSAI",
  description: "Straight answers to what students ask about AI study tools: PDF to flashcards, spaced repetition, Quizlet alternatives, AI tutors, PowerPoint, and exam preparation. With the other options named.",
  h1: "Straight answers",
  lead: "The questions students ask about AI study tools, answered first in a few sentences, then with the options, where FORKSAI fits, the limits and the prices.",
  updated: COMPARE_CHECKED,
  sections: [
    { id: "all", h2: "Questions", blocks: [{ cards: ANSWER_LIST.map((a) => ({ title: a.q, href: `/answers/${a.slug}`, body: a.a })) }] },
  ],
  related: ["/compare", "/about", "/faq", "/docs"],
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
