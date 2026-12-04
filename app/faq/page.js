import ArticlePage, { articleJsonLd, articleMetadata, JsonLd, plain } from "@/components/site/ArticlePage";
import { ALL_FAQS, FAQ_GROUPS, FAQ_UPDATED } from "@/lib/faqContent";

// The FAQ, from lib/faqContent.js: the page and its FAQPage data read the
// same list (4 Dec 2026; the old page was a client component in the retired
// dark style, with answers about features that no longer exist).
const page = {
  path: "/faq",
  crumb: "FAQ",
  title: "FORKSAI FAQ: Plans, AI Flashcards, the AI Tutor and Exams",
  description: "Answers about FORKSAI: what is free, what Scholar costs, what you can make flashcards from, how reviews and the AI tutor work, past papers, your account and troubleshooting.",
  kicker: "Frequently asked questions",
  h1: "Questions, answered",
  lead: "What FORKSAI is, what is free, how it works and what to do when something goes wrong. The full detail is in the [docs](/docs).",
  updated: FAQ_UPDATED,
  toc: true,
  sections: FAQ_GROUPS.map((g) => ({ id: g.id, h2: g.h2, blocks: [{ faq: g.faq }] })),
  related: ["/docs", "/about", "/answers", "/compare"],
};

export const metadata = articleMetadata(page);

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: ALL_FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={[...articleJsonLd(page), faqSchema]} />
      <ArticlePage page={page} />
    </>
  );
}
