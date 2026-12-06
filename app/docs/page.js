import ArticlePage, { articleJsonLd, articleMetadata, JsonLd } from "@/components/site/ArticlePage";
import { DOCS_SECTIONS, DOCS_UPDATED } from "@/lib/docsContent";

// The documentation, from lib/docsContent.js, in the site's style and
// server-rendered (4 Dec 2026; the old page was a client-side component in
// the retired dark style, and described features that no longer exist).
const page = {
  path: "/docs",
  crumb: "Docs",
  title: "FORKSAI Docs: How Every Feature Works",
  description: "How FORKSAI works: adding material, AI flashcards, your files with Miso, the AI tutor, notes, reviews and spaced repetition, exam plans, mock exams, past papers, plans and your account.",
  kicker: "Documentation",
  h1: "How FORKSAI works",
  lead: "Everything in the app, from your first upload to exam day: what each part does, how to use it, and what the free plan includes.",
  updated: DOCS_UPDATED,
  toc: true,
  sections: DOCS_SECTIONS,
  related: ["/faq", "/ask-miso", "/about", "/answers", "/ai-tutor", "/learn", "/past-papers"],
  cta: { title: "See it with your own file.", line: "Upload a lecture and try every part of this on it. Free to start.", button: "Start free", path: "/" },
};

export const metadata = articleMetadata(page);

export default function DocumentationPage() {
  return (
    <>
      <JsonLd data={articleJsonLd(page)} />
      <ArticlePage page={page} />
    </>
  );
}
