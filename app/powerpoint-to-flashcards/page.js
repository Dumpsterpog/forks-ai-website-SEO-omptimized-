import FeaturePage, { featureJsonLd } from "@/components/site/FeaturePage";
import { FEATURE_PAGES, featureMetadata } from "@/lib/featurePages";
import { SOFTWARE_OFFERS } from "@/lib/pricing";

// Drawn from lib/featurePages.js in the home page's style (4 Dec 2026).
const PATH = "/powerpoint-to-flashcards";

export const metadata = featureMetadata(PATH);

export default function Page() {
  const page = FEATURE_PAGES[PATH];
  return (
    <>
      {featureJsonLd(page, SOFTWARE_OFFERS).map((schema, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      ))}
      <FeaturePage page={page} />
    </>
  );
}
