import ArticlePage, { articleJsonLd, articleMetadata, JsonLd } from "@/components/site/ArticlePage";
import { GUIDES } from "@/lib/guides";

// A guide, from its entry in lib/guides.js.
const page = GUIDES["/ai-tools-for-medical-students"];

export const metadata = articleMetadata(page);

export default function Page() {
  return (
    <>
      <JsonLd data={articleJsonLd(page, { type: "Article" })} />
      <ArticlePage page={page} />
    </>
  );
}
