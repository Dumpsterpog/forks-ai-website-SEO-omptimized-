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

# Search Console audit: December 3, 2026

Search Console (sc-domain:forksai.app), 2 Sep to 1 Dec 2026: 3,600 clicks, 40,500 impressions. Brand searches ("forks ai", "forksai", "fork ai") brought about 3,209 of the clicks; every other search together brought 27 clicks from 2,931 impressions. Weekly clicks fell from 375 (week of 20 Sep) to 161 (week of 22 Nov) at position 1 throughout: fewer people searched the name ("forks ai" 730 impressions in 15 to 28 Sep, 302 in 17 to 30 Nov). Brand search volume is the best measure of what TikTok sends. "fork ai" sits at position 3.7 with 17% CTR.

Indexing: 335 indexed, 168 not. Every address that is not a page answered 500 "Worker threw exception" instead of 404 (the 1.20.6 OpenNext adapter with Next 16.4.6), so 8 old blog URLs showed as Server error (5xx). Fixed by @opennextjs/cloudflare 1.20.19; checked with wrangler dev: missing pages answer 404 with not-found.js.

Every page in the sitemap (341) is server-rendered: full text, one h1, canonical, description and JSON-LD in the HTML, no client-side bailout. No SSR work is needed; dashboard.forksai.app is noindex on purpose.

Changes: 16 redirects for the old addresses Search Console still crawls (next.config.mjs); WebSite and Organization JSON-LD on the home page carry alternateName Forks AI, ForksAI, Fork AI; shared deck pages are offered to Google only when the title names a subject (no copyright notices, names with credentials, OCR fragments, headings like "Semester:", PDF first lines cut at 60 characters) and only the fullest deck of each title (lib/publicDecks.js, deckIndexable(deck, decks)); deck, past paper and long page titles cut to about 60 characters; the past papers hub names only exams that have papers up.

Next: deploy, then in Search Console "Validate fix" on Server error (5xx) and Not found (404), and run npm run seo:indexnow. The largest gap is content, not code: only JEE Main papers are published, while NEET UG, CUET UG and the rest of SEO_PAPER_EXAMS have far more searches.

# Search Console and new pages: December 4, 2026

Search Console (Windsor, 6 Nov to 1 Dec 2026): daily impressions rose from about 300 to over 1,000, clicks stayed at 20 to 40 a day, nearly all from "forks ai", "forksai" and "fork ai". Average position moved from about 6.7 to 10 from 26 Nov: the new deck and past paper pages show at positions 6 to 40 for long searches, which pulls the average down; the home page stayed at 1.9. Biggest non-brand page: the negative marking calculator, 6,185 impressions at position 6.6 and 17 clicks; its title and first lines already answer "1/3 negative marking means", and Google answers that question on the results page itself, so more clicks need a higher position (links from other sites), not more edits.

Checked live as Googlebot sees it: every page server-rendered (title, description, canonical, h1, JSON-LD and the full text in the HTML), robots.txt clean, 317 sitemap URLs with none failing in a sample, missing pages 404, http redirects to https, off-topic tools noindex and out of the sitemap. No SSR work needed.

Added two product pages for what the app does and the site did not cover: /chat-with-pdf (a file opened beside Miso: lessons, summaries, quiz, cards, highlights; asking and explaining are Scholar) and /powerpoint-to-flashcards (slides, Google Slides through Drive, older .ppt), with real screenshots in public/product/ (pdf-workspace, slides-workspace). Both are in lib/featurePages.js with `updated` (their sitemap date) and the footer; /powerpoint-to-flashcards opens the app's AI Flashcards (`appPath`, supported by FeaturePage's buttons). Deploy the app first: the file workspace must be live before these pages describe it.

# Home page first screen: December 4, 2026

The line under the headline says what FORKSAI does ("Upload your notes, slides or PDF ...") instead of "How do you want to study today?", and the hero button reads "Start studying free". On a phone the bar keeps one button (Get Started; Create is hidden), the featured badges are hidden so the product picture follows the button, and the cookie ask is a slim bar with Manage, Reject all and Accept all the same size (it covered about 40% of the first screen). Clicks are logged as before (home_hero, home_nav); compare sign-ups per day for the weeks after the deploy.

## 4 Dec 2026: one set of facts, comparisons, guides, answers

- `lib/forksaiFacts.js` is the one description of FORKSAI (name, category, audience, features, plans, prices, limitations, profiles). /about, /docs, /faq, /answers, the comparisons, llms.txt and the Organization schema all read it, so every public source agrees. Change the app, change this file first.
- `/docs` and `/faq` were rebuilt in the site's style, server-rendered, from `lib/docsContent.js` and `lib/faqContent.js`. The old pages were client components in the retired dark style and described features that no longer exist (Quiz Generator, Throw Cards, a 1-day plan) and said scanned PDFs could not be read. `DocumentationContent.jsx` and `FaqContent.jsx` are no longer used.
- Comparisons (`lib/comparisons.js`, drawn by `components/site/ArticlePage.jsx`): new /forksai-vs-quizlet, /forksai-vs-gizmo, /forksai-vs-anki (the founder lifted the no-Anki rule), and /forksai-vs-remnote, /forksai-vs-notion, /remnote-alternative, /flashcards-and-notes-app rebuilt on the same template, plus a /compare hub. Rules: say where the other product is better, every price with where and when it was read (`COMPARE_CHECKED`), no invented tests or screenshots of other products. Re-check competitor prices when moving `COMPARE_CHECKED`. The old `ForksaiVs*Content.jsx`, `RemNoteAlternativeContent.jsx`, `FlashcardsAndNotesContent.jsx` and `lib/compareFaqs.js` are no longer used.
- Guides (`lib/guides.js`): /best-ai-study-tools, /best-ai-flashcard-generators, /ai-tools-for-medical-students, /ai-exam-preparation-tools.
- Answers (`lib/answers.js`): /answers and nine /answers/<slug> pages, each answer first, then the options, where FORKSAI fits, limitations and pricing, links, and the facts behind it.
- /ai-tutor: Miso's own product page (`lib/featurePages.js`). /blog/ai-podcasts (a removed feature) now redirects there.
- /about: the product information page for journalists, reviewers and answer engines, with a one-paragraph description free to quote.
- Home: the FAQPage schema was removed (the page shows no FAQ, and schema for content a page does not show breaks Google's rules; the real FAQ data is on /faq). The Quizlet answer was made fair (Quizlet does make AI cards from files now). operatingSystem is "Web, Android".
- Every written page carries Article or WebPage, BreadcrumbList and, where it has questions, FAQPage data, from `articleJsonLd`.
- Still to do by hand: the Terms and Refund policy still describe 1-day and lifetime plans that checkout no longer sells; check Cloudflare's "Block AI bots" setting is off so answer engines can read these pages; submit the sitemap in Bing Webmaster Tools; run `npm run seo:indexnow` after deploying.

# Exam flashcard pages: December 6, 2026

Search Console, 9 Nov to 6 Dec 2026 (Windsor, 28 days): the site had almost no flashcard searches outside its own name. "forks ai", "forksai" and "fork ai" were most of the clicks, and the one generic flashcard query with impressions ("free flashcard generator from pdf", 6 impressions) sat at position 32.5. The negative marking calculator had about 9,470 impressions and 21 clicks at position 6.6, mostly "1/3 negative marking means", which Google answers on the results page. The feature pages' positions of 1 to 3 (917 impressions on /ai-flashcards, 845 on /ai-study-tools, 3 and 6 clicks) look like the extra links shown under a search for the name, not rankings for flashcard searches; the export has no query-by-page data to prove it. Off-topic tools were already noindex (28 Nov), so the few impressions they still showed are Google catching up.

Added /flashcards/neet-biology, /flashcards/neet-chemistry, /flashcards/jee-main-physics and /flashcards/jee-main-maths: one page per exam and subject, drawn by FeaturePage from lib/examFlashcards.js through app/flashcards/[exam]/page.js (static, 404 for any other slug). Each has six hand-written sample cards (a `samples` block in FeaturePage, real text in the HTML), the chapters students make decks from, a guide on what a card for that subject should ask, FAQ, WebApplication, FAQPage and BreadcrumbList data, and links to the negative marking calculator, past papers and the study planner. They are in the sitemap (via FEATURE_PATHS) and the Exams footer column.

Rules kept: no fixed or "official" deck is claimed (FORKSAI writes cards from the student's own material), no pass rates or student counts, exam facts limited to ones that do not change by year. Add more exams in EXAM_FLASHCARDS and check each sample card against the syllabus first. Next exams by search volume: CUET UG, UPSC Prelims, GATE, MCAT, USMLE Step 1 (the last two are crowded; use a narrower subject).

Not done and not code: backlinks and links from other sites, which is what lifts a new site above position 30 for generic searches. Measure these pages in Search Console 3 to 4 weeks after deploy by filtering the page path, and count signups by their entry, which starts with flashcards_<slug> (for example flashcards_neet-biology_hero).

After deploying: npm run seo:indexnow, then request indexing of the four URLs in Search Console.
