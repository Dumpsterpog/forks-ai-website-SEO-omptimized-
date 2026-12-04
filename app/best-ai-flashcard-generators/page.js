import ArticlePage, { articleJsonLd, articleMetadata, JsonLd } from "@/components/site/ArticlePage";
import { GUIDES } from "@/lib/guides";

// A guide, from its entry in lib/guides.js.
const page = GUIDES["/best-ai-flashcard-generators"];

export const metadata = articleMetadata(page);

export default function Page() {
  return (
    <>
      <JsonLd data={articleJsonLd(page, { type: "Article" })} />
      <ArticlePage page={page} />
    </>
  );
}
