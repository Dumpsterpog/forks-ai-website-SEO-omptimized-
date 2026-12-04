import { notFound } from "next/navigation";
import ArticlePage, { articleJsonLd, articleMetadata, JsonLd, plain } from "@/components/site/ArticlePage";
import { ANSWERS, ANSWER_SLUGS } from "@/lib/answers";

// One direct answer, from lib/answers.js. Built for every slug there; any
// other address is a 404.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return ANSWER_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const page = ANSWERS[slug];
  return page ? articleMetadata(page) : {};
}

export default async function Page({ params }) {
  const { slug } = await params;
  const page = ANSWERS[slug];
  if (!page) notFound();
  // The question and its answer as an FAQPage, beside the Article: the
  // machine-readable form of the short answer at the top of the page.
  const qa = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [{ "@type": "Question", name: page.question, acceptedAnswer: { "@type": "Answer", text: plain(page.answer) } }],
  };
  return (
    <>
      <JsonLd data={[...articleJsonLd(page, { type: "Article" }), qa]} />
      <ArticlePage page={page} />
    </>
  );
}
