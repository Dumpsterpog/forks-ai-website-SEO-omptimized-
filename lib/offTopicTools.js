// Tools that have nothing to do with studying: developer and general
// utilities. They still work for anyone with the link, but they are kept out
// of search (noindex on each page), the sitemap, the tools hub, the footers
// and the other tools' "more tools" links, so the site reads as a study site
// to search engines (28 Nov 2026).
export const OFF_TOPIC_TOOLS = new Set([
  "/base64-encode-decode",
  "/url-encode-decode",
  "/json-formatter",
  "/csv-to-json",
  "/diff-checker",
  "/case-converter",
  "/password-generator",
  "/lorem-ipsum-generator",
  "/favicon-generator",
  "/qr-code-generator",
  "/circle-crop",
  "/watermark-image",
  // General calculators with no tie to studying (15 Dec 2026).
  "/age-calculator",
  "/unit-converter",
]);

export const onTopic = (tool) => !OFF_TOPIC_TOOLS.has(tool.href);

// The robots setting each of those pages carries.
export const OFF_TOPIC_ROBOTS = { index: false, follow: true };
