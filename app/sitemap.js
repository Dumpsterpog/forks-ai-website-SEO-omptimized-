import { SEARCH_OPPORTUNITY_POSTS } from "@/lib/searchOpportunityPosts";
import { FIELD_NOTES } from "@/lib/fieldNotes";
import { TOOLS_HUB } from "@/lib/studentTools";
import { ALL_TOOLS } from "@/app/tools/toolGroups";
import { COMPARE_PAGES } from "@/lib/comparePages";
import { COMPARE_CHECKED } from "@/lib/comparisons";
import { GUIDE_PATHS } from "@/lib/guides";
import { ANSWER_SLUGS } from "@/lib/answers";
import { DOCS_UPDATED } from "@/lib/docsContent";
import { FEATURE_PAGES as FEATURE_ENTRIES, FEATURE_PATHS } from "@/lib/featurePages";
import { getPastPapers, pastPaperUrl } from "@/lib/pastPaperPages";

// Rewritten in the home page's design on this day, with new copy and links.
const REDESIGNED = "2026-11-28";

import { STUDENT_AUDIENCES } from "@/lib/studentAudiences";
import { deckIndexable, getPublicDecks } from "@/lib/publicDecks";
import { getChangelogs } from "@/lib/changelogs";

const BASE_URL = "https://forksai.app";

// Derived from the same groups the hub renders, so the sitemap and the hub
// cannot disagree about which tools exist and a new tool reaches both by being
// added to its own list once.
const TOOL_PAGES = ALL_TOOLS.map((tool) => tool.href);

// Same derivation as the tools: the comparison pages read out of the list that
// already owns them, so adding one reaches its cross-link strip, the footers
// and this file at once.
const COMPARISON_PAGES = COMPARE_PAGES;

// The product pages drawn from lib/featurePages.js carry the day they were
// last rewritten, so a recrawl is asked for when their content changes.
const FEATURE_PAGES = [
  ...FEATURE_PATHS,
  "/android",
];

const BLOG_POSTS = [
  ...FIELD_NOTES.map((p) => `/blog/${p.slug}`),
  "/blog/active-recall",
  "/blog/exam-prep",
  "/blog/study-schedule",
  "/blog/fsrs-vs-sm2",
  "/blog/quizlet-alternative",
  "/blog/anki-alternative",
  "/blog/how-to-make-anki-cards",
];

const LEGAL_PAGES = ["/privacy-policy", "/terms", "/refund-policy", "/cookie-policy"];

const APPLY_PAGES = ["/apply", "/apply/ambassadors", "/apply/creators"];

// Built once with the site, like every other page here.
export const dynamic = "force-static";

export default async function sitemap() {
  // The shared decks, read from the app at build time like their pages.
  const decks = await getPublicDecks();
  // The published past papers, read the same way (lib/pastPaperPages.js).
  const papers = await getPastPapers();
  const paperExams = [...new Set(papers.map((p) => p.examId))];
  // The release notes, read the same way (lib/changelogs.js).
  const releases = await getChangelogs();

  // Omit unknown modification dates instead of reporting each build as a content update.

  const entry = (path, { changeFrequency, priority }) => ({
    url: `${BASE_URL}${path}`,
    changeFrequency,
    priority,
  });

  return [
    {url: `${BASE_URL}/resources/student-study-kit`,lastModified:"2026-09-16"},
    entry("/", { changeFrequency: "weekly", priority: 1.0 }),
    ...STUDENT_AUDIENCES.map((a) => ({ url: `${BASE_URL}/for/${a.slug}`, lastModified: REDESIGNED })),
    ...FEATURE_PAGES.map((p) => ({
      ...entry(p, { changeFrequency: "monthly", priority: 0.9 }),
      ...(FEATURE_PATHS.includes(p) ? { lastModified: FEATURE_ENTRIES[p].updated || REDESIGNED } : {}),
    })),
    // The comparisons, guides and answers carry the day their facts and
    // prices were last checked (each page's own date, else COMPARE_CHECKED).
    ...COMPARISON_PAGES.map((p) => ({ ...entry(p.href, { changeFrequency: "monthly", priority: 0.8 }), lastModified: p.updated || COMPARE_CHECKED })),
    ...GUIDE_PATHS.map((p) => ({ ...entry(p, { changeFrequency: "monthly", priority: 0.8 }), lastModified: COMPARE_CHECKED })),
    { ...entry("/answers", { changeFrequency: "monthly", priority: 0.7 }), lastModified: COMPARE_CHECKED },
    ...ANSWER_SLUGS.map((s) => ({ ...entry(`/answers/${s}`, { changeFrequency: "monthly", priority: 0.7 }), lastModified: COMPARE_CHECKED })),
    { ...entry("/about", { changeFrequency: "monthly", priority: 0.8 }), lastModified: DOCS_UPDATED },
    entry(TOOLS_HUB, { changeFrequency: "monthly", priority: 0.8 }),
    ...TOOL_PAGES.map((p) => ({
      ...entry(p, { changeFrequency: "monthly", priority: 0.8 }),
      // Its short answer now covers 1/3 negative marking too.
      ...(p === "/negative-marking-calculator" ? { lastModified: REDESIGNED } : {}),
    })),
    ...SEARCH_OPPORTUNITY_POSTS.map(p => ({
      url: `${BASE_URL}/blog/${p.slug}`,
      lastModified: p.dateModified || p.datePublished || "2026-09-16",
    })),
    entry("/blogs", { changeFrequency: "weekly", priority: 0.7 }),
    ...BLOG_POSTS.map((p) => entry(p, { changeFrequency: "monthly", priority: 0.6 })),
    ...APPLY_PAGES.map((p) => entry(p, { changeFrequency: "monthly", priority: 0.5 })),
    ...LEGAL_PAGES.map((p) => entry(p, { changeFrequency: "yearly", priority: 0.3 })),
    // Rewritten 4 Dec 2026 from how the app works today.
    ...["/docs", "/faq", "/ask-miso"].map((p) => ({ ...entry(p, { changeFrequency: "monthly", priority: 0.6 }), lastModified: DOCS_UPDATED })),
    entry("/past-papers", { changeFrequency: "weekly", priority: 0.8 }),
    ...paperExams.map((e) => entry(`/past-papers/${e}`, { changeFrequency: "weekly", priority: 0.8 })),
    ...[...new Set(papers.filter((p) => p.year).map((p) => `${p.examId}/${p.year}`))].map((k) => entry(`/past-papers/${k}`, { changeFrequency: "monthly", priority: 0.8 })),
    ...papers.map((p) => ({
      url: `${BASE_URL}${pastPaperUrl(p)}`,
      ...(p.updatedAt ? { lastModified: new Date(p.updatedAt).toISOString().slice(0, 10) } : {}),
      changeFrequency: "yearly",
      priority: 0.7,
    })),
    {
      ...entry("/changelog", { changeFrequency: "weekly", priority: 0.6 }),
      ...(releases[0]?.date ? { lastModified: releases[0].date.slice(0, 10) } : {}),
    },
    // The single release pages are left out (15 Dec 2026): 60-odd short
    // pages about one version each answer no search, and they took crawl
    // from the pages meant to rank. /changelog lists every release.
    entry("/flashcard-decks", { changeFrequency: "weekly", priority: 0.7 }),
    ...decks.filter((d) => deckIndexable(d, decks)).map((d) => ({
      url: `${BASE_URL}/flashcard-decks/${d.slug}`,
      ...(d.updatedAt ? { lastModified: d.updatedAt.slice(0, 10) } : {}),
      changeFrequency: "monthly",
      priority: 0.6,
    })),
  ];
}
