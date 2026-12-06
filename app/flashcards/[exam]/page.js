import { notFound } from "next/navigation";
import FeaturePage, { featureJsonLd } from "@/components/site/FeaturePage";
import { FEATURE_PAGES, featureMetadata } from "@/lib/featurePages";
import { EXAM_FLASHCARDS } from "@/lib/examFlashcards";
import { SOFTWARE_OFFERS } from "@/lib/pricing";

// One page per exam and subject, from lib/examFlashcards.js (6 Dec 2026).
// Built with the site; any other address under /flashcards/ is a 404.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return EXAM_FLASHCARDS.map((e) => ({ exam: e.slug }));
}

export async function generateMetadata({ params }) {
  const { exam } = await params;
  const path = `/flashcards/${exam}`;
  return FEATURE_PAGES[path] ? featureMetadata(path) : {};
}

export default async function Page({ params }) {
  const { exam } = await params;
  const page = FEATURE_PAGES[`/flashcards/${exam}`];
  if (!page) notFound();
  return (
    <>
      {featureJsonLd(page, SOFTWARE_OFFERS).map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      ))}
      <FeaturePage page={page} />
    </>
  );
}
