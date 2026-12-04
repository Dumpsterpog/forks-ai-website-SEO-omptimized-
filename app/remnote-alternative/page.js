import ArticlePage, { articleJsonLd, articleMetadata, JsonLd } from "@/components/site/ArticlePage";
import { ALTERNATIVE_PAGES } from "@/lib/comparisons";

// A comparison page, from its entry in lib/comparisons.js.
const page = ALTERNATIVE_PAGES["/remnote-alternative"];

export const metadata = articleMetadata(page);

export default function Page() {
  return (
    <>
      <JsonLd data={articleJsonLd(page, { type: "Article" })} />
      <ArticlePage page={page} />
    </>
  );
}
