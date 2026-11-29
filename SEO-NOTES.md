# SEO implementation — September 16, 2026

Added three distinct student audience pages with course-specific card examples, review workflows, canonical URLs, social metadata, breadcrumb schema, and links to existing tools. Shared footer navigation and the sitemap expose each page.

Removed fabricated build-time sitemap freshness. Only newly authored pages carry a known modification date. Removed user-agent switching that served identical noindex summaries across different routes; explicit homepage markdown negotiation remains.

Homepage metadata now avoids duplicate brand suffixes and removes an unverified student-count claim from its social description. Other marketing claims still require an evidence review.

Next work should use Search Console: export 3 months of query/page performance, compare the previous period, inspect indexing and sitemap reports, then prioritize relevant queries with impressions and positions 4–20. Measure organic signups and first-deck creation, not only visits. Do not infer ranking gains from code changes alone.

Sources: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap and https://developers.google.com/search/docs/fundamentals/creating-helpful-content

# Feature pages and internal links: November 28, 2026

Search Console, 19 to 25 Nov 2026: 189 clicks and 3,111 impressions. Brand queries ("forks ai", "forksai", "fork ai") brought 143 of the clicks. The negative marking calculator had 1,559 impressions at position 6.5 and 6 clicks, mostly "1/3 negative marking means" and "0.25 negative marking means". The feature pages showed only for brand queries.

The seven product pages (/ai-flashcards, /pdf-to-flashcards, /notes, /ai-summarizer, /flashcards, /learn, /ai-study-tools) were rewritten in the home page's design from one template, components/site/FeaturePage.jsx, with their copy in lib/featurePages.js: one search intent per page, real screenshots of the app in public/product/, the free and Scholar limits as they are, a guide with links into the rest of the site, FAQ, WebApplication, FAQPage and BreadcrumbList data. The /for/ pages use the same style.

Every page now ends in one footer, components/site/SiteFooter.jsx, which links every product page, guide, comparison and student page from lib/siteLinks.js, then every free tool. Tool, comparison, blog, legal, FAQ, docs, deck and study kit pages use it. The negative marking calculator's title and short answer now cover 1/3 as well as 0.25. The sitemap dates the rewritten pages 2026-11-28.

The old page components (AIFlashcardsContent, PdfToFlashcardsContent, AISummarizerContent, NotesSummarizerContent, AIStudyToolsContent, FlashcardsContent, LearnModeContent) are no longer imported.

# Dashboard clicks: November 28, 2026

- Every calculator has one offer right under its result (components/ToolOffer.jsx, copy in lib/toolOffers.js), opening the matching page of the app: past papers for the negative marking calculator, the flashcard generator or the exam plan for the rest. goToDashboard({ path, entry }) opens that page; entry is saved on a new account as userDetails.signupSource.entry, so signups can be counted per page and button.
- /past-papers, /past-papers/<exam> and /past-papers/<exam>/<paper> are built from the app's userHandler?action=seoPapers (lib/pastPaperPages.js): every question and option, no answers, with "Sit this paper free" into the app. They appear only after the app with seoPapers is deployed and then this site is rebuilt.
- Public deck pages are in the home page's style with "Quiz me on these cards" (into the app's /decks/<id>) at the top, after card 10 and at the end, and card questions as headings. The app now offers to make a finished AI deck public (ShareDeckCard), only when pressed.
- /blog/remnote-vs-notion and /blog/best-flashcard-app-medical-school were expanded, with FAQ data, and are linked from the footer and the feature pages.
- GA4 starts once NEXT_PUBLIC_GA4_ID is set at build. IndexNow: npm run seo:indexnow after each deploy (key file in public/).
