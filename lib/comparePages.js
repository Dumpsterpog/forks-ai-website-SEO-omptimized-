// The comparison and alternative pages, in one place, so the pages themselves,
// their cross-link strip, the footers and app/sitemap.js all agree on what
// exists. Same shape as lib/studentTools.js, and for the same reason: a page
// added here reaches every surface without its slug being typed a second time.
//
// Plain module with no browser access at import time. app/sitemap.js and the
// Server Component page.js files import it directly.

import { SITE_URL, TOOL_OG_IMAGE } from "@/lib/studentTools";
import { COMPARE_HUB, COMPARE_CHECKED } from "@/lib/comparisons";

export { SITE_URL, TOOL_OG_IMAGE };

// Every comparison page, from lib/comparisons.js (Dec 2026), plus the hub.
// The sitemap reads this list.
export const COMPARE_PAGES = [
  ...COMPARE_HUB.map((c) => ({ href: c.href, name: c.name, blurb: c.line, updated: c.updated })),
  { href: "/compare", name: "All comparisons", blurb: "Every comparison in one place." },
];

// Date the comparison set was last reviewed for accuracy. Fed to the WebPage
// schema so the pages carry an honest freshness signal rather than today's
// date, which would be a lie on every rebuild.
export const COMPARE_REVIEWED = COMPARE_CHECKED;

/**
 * Builds the WebPage and FAQPage schemas a comparison page emits.
 *
 * WebPage rather than WebApplication: these pages are not tools, so claiming
 * SoftwareApplication would be structured data that misdescribes the page.
 * Article was the other candidate and was rejected because there is no named
 * author or publication date behind these, and inventing one to satisfy the
 * schema would be exactly the kind of fabrication these pages are supposed to
 * avoid.
 */
export function comparisonJsonLd({ path, name, description, faqs }) {
  const url = `${SITE_URL}${path}`;

  const page = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name,
    description,
    url,
    inLanguage: "en",
    dateModified: COMPARE_REVIEWED,
    isPartOf: {
      "@type": "WebSite",
      name: "FORKSAI",
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: "FORKSAI",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/forks-logo.png`,
      },
    },
  };

  const faqPage = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return [page, faqPage];
}
