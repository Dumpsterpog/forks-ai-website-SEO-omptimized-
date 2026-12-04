import ArticlePage, { articleJsonLd, articleMetadata, JsonLd } from "@/components/site/ArticlePage";
import { COMPARISONS } from "@/lib/comparisons";

// A comparison page, from its entry in lib/comparisons.js.
const page = COMPARISONS["/forksai-vs-quizlet"];

export const metadata = articleMetadata(page);

export default function Page() {
  return (
    <>
      <JsonLd data={articleJsonLd(page, { type: "Article" })} />
      <ArticlePage page={page} />
    </>
  );
}
