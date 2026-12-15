/** @type {import('next').NextConfig} */
import { EXAM_FLASHCARDS } from "./lib/examFlashcards.js";

// The exam flashcard pages this site builds at /flashcards/<slug>. Every other
// /flashcards/<something> is a deck in the app. Before 9 Dec 2026 the redirect
// below sent these pages to the app too, as did the app Worker's
// forksai.app/flashcards/* route: searchers landed on the app's sign-up and
// Google read the pages as noindex.
const EXAM_SLUGS = EXAM_FLASHCARDS.map((e) => e.slug).join("|");

// The app's own pages (the dashboard repo's src/main.jsx routes) that this
// site does not have, sent to dashboard.forksai.app by redirects() below.
const APP_PATHS = [
  "achievements", "ai-revision", "aiflashcard", "auth-bridge", "case-study", "challenge", "cloze", "create",
  "decks", "desk", "earn", "exam", "exam-planner", "exam-simulator", "exams", "explain-back", "history", "image-occlusion",
  "insights", "invite", "join-deck", "login", "manual-notes", "mcq-practice", "medical-encyclopedia", "memory-sprint",
  "mflashcard", "mind-map", "papers", "pdf-to-notes", "podcast", "pomodoro", "premium", "progress", "public-decks",
  "quick-study", "recall", "revision-flip", "revision-throw", "room", "study", "summarizer", "support", "timer-stats",
  "tutor", "unsubscribed", "weak-spot-trainer", "onboarding-lab",
];

const nextConfig = {
  turbopack: {
    root: import.meta.dirname,
  },
  async redirects() {
    return [
  // One address for every page. Vercel did this at its edge; on Cloudflare
  // both names reach the same Worker, so the app does it.
  // The home page on its own: with no path to fill in, the catch-all below
  // sent `:path*` through literally on Cloudflare.
  {
    "source": "/",
    "has": [{ "type": "host", "value": "www.forksai.app" }],
    "destination": "https://forksai.app/",
    "permanent": true
  },
  {
    "source": "/:path*",
    "has": [{ "type": "host", "value": "www.forksai.app" }],
    "destination": "https://forksai.app/:path*",
    "permanent": true
  },
  {
    "source": "/spaced-repetition",
    "destination": "/blog/fsrs-vs-sm2",
    "permanent": true
  },
  // The old ambassador and creator application pages: the affiliate program
  // is its own app now (forksai-affiliates), on affiliate.forksai.app.
  { "source": "/apply", "destination": "https://affiliate.forksai.app", "permanent": true },
  { "source": "/apply/:rest*", "destination": "https://affiliate.forksai.app", "permanent": true },
  {
    "source": "/notes-maker",
    "destination": "/notes",
    "permanent": true
  },
  {
    "source": "/blog/remnote-alternative",
    "destination": "/remnote-alternative",
    "permanent": true
  },
  {
    "source": "/blog/ai-summarizer-for-students",
    "destination": "/ai-summarizer",
    "permanent": true
  },
  // Blog posts taken down in the summer, still in Google's crawl ("Crawled,
  // currently not indexed" in Search Console). Each goes to the page that now
  // answers the same search, so what they earned is not lost.
  { "source": "/blog/knowt-alternative", "destination": "/quizlet-alternative", "permanent": true },
  { "source": "/blog/studyblue-alternative", "destination": "/quizlet-alternative", "permanent": true },
  { "source": "/blog/chegg-alternative", "destination": "/ai-study-tools", "permanent": true },
  { "source": "/blog/nursing-flashcards-app", "destination": "/blog/ai-study-tool-nursing-students", "permanent": true },
  { "source": "/blog/nclex-flashcards-ai", "destination": "/blog/ai-study-tool-nursing-students", "permanent": true },
  { "source": "/blog/medical-school-flashcards-ai", "destination": "/blog/best-flashcard-app-medical-school", "permanent": true },
  { "source": "/blog/mcat-flashcards", "destination": "/blog/best-flashcard-app-medical-school", "permanent": true },
  { "source": "/blog/flashcard-guide", "destination": "/blog/how-to-make-anki-cards", "permanent": true },
  // Thin or out-of-date posts folded into the stronger page on the same topic (29 Nov 2026).
  { "source": "/blog/spaced-repetition", "destination": "/blog/fsrs-vs-sm2", "permanent": true },
  { "source": "/blog/flashcards", "destination": "/blog/how-to-make-anki-cards", "permanent": true },
  { "source": "/blog/notes-maker", "destination": "/ai-summarizer", "permanent": true },
  { "source": "/blog/study-modes", "destination": "/learn", "permanent": true },
  { "source": "/blog/how-to-calculate-gpa", "destination": "/gpa-calculator", "permanent": true },
  { "source": "/blog/pomodoro-technique-for-studying", "destination": "/pomodoro-timer", "permanent": true },
  { "source": "/blog/ai-podcasts", "destination": "/ai-tutor", "permanent": true },
  // Old addresses Search Console still crawls (Not found and Server error, 3 Dec
  // 2026). Each goes to the live page closest to what it answered.
  { "source": "/blog/feynman-technique", "destination": "/blog/active-recall", "permanent": true },
  { "source": "/blog/how-to-memorize", "destination": "/blog/active-recall", "permanent": true },
  { "source": "/blog/pomodoro-technique", "destination": "/pomodoro-timer", "permanent": true },
  { "source": "/blog/how-to-focus-while-studying", "destination": "/pomodoro-timer", "permanent": true },
  { "source": "/pomodoro-mode", "destination": "/pomodoro-timer", "permanent": true },
  { "source": "/blog/study-tips-for-college", "destination": "/blog/study-schedule", "permanent": true },
  { "source": "/blog/anki-vs-quizlet", "destination": "/quizlet-alternative", "permanent": true },
  // The short Quizlet post grew into the full list of alternatives (15 Dec 2026).
  { "source": "/blog/quizlet-alternative", "destination": "/quizlet-alternative", "permanent": true },
  { "source": "/blog/pharmacology-flashcards-app", "destination": "/blog/best-flashcard-app-medical-school", "permanent": true },
  { "source": "/blog/flashcards-for-engineering-students", "destination": "/for/university-students", "permanent": true },
  { "source": "/blog/bar-exam-flashcards", "destination": "/flashcards", "permanent": true },
  { "source": "/blog/law-school-flashcards", "destination": "/flashcards", "permanent": true },
  { "source": "/blog/flashcard-app-free", "destination": "/flashcards", "permanent": true },
  { "source": "/blog/ai-quiz-generator", "destination": "/ai-flashcards", "permanent": true },
  { "source": "/import-decks", "destination": "/flashcards", "permanent": true },
  { "source": "/podcast-maker", "destination": "/ai-study-tools", "permanent": true },
  // /careers was sent to the affiliate program until 9 Dec 2026; it is its
  // own page now (app/careers).
  // Short policy addresses, as older emails and people type them. /privacy
  // fell through to the app fallback and answered a server error.
  { "source": "/privacy", "destination": "/privacy-policy", "permanent": true },
  { "source": "/refund", "destination": "/refund-policy", "permanent": true },
  { "source": "/terms-of-service", "destination": "/terms", "permanent": true },
  // Payment returns. Dodo sent students back here, where the app fallback
  // answered a server error after they paid; the app is on the dashboard
  // domain. The query (payment=success, billing=updated) carries over.
  { "source": "/dashboard", "has": [{ "type": "query", "key": "payment" }], "destination": "https://dashboard.forksai.app/", "permanent": false },
  { "source": "/settings", "destination": "https://dashboard.forksai.app/settings", "permanent": false },
  // The old /dashboard addresses (the app lived under /dashboard on this
  // domain before it moved); the payment return above keeps its query.
  { "source": "/dashboard", "destination": "https://dashboard.forksai.app/", "permanent": false },
  { "source": "/dashboard/:rest*", "destination": "https://dashboard.forksai.app/:rest*", "permanent": false },
  { "source": "/paid-for-you", "destination": "https://dashboard.forksai.app/paid-for-you", "permanent": false },
  // Sign-up is the Google sign-in on /login; /signup answered a server error.
  { "source": "/signup", "destination": "https://dashboard.forksai.app/login", "permanent": true },
  { "source": "/register", "destination": "https://dashboard.forksai.app/login", "permanent": true },
  // Every page of the app, on the app's own domain. They used to be proxied
  // here by the fallback below, which served the app's HTML at forksai.app
  // addresses (duplicates of the home page to a search engine) and answered
  // an unknown address with the app or a server error instead of a 404.
  // Old links (shared decks, invites, challenges, emails) keep working.
  ...APP_PATHS.flatMap((path) => [
    { source: `/${path}`, destination: `https://dashboard.forksai.app/${path}`, permanent: false },
    { source: `/${path}/:rest*`, destination: `https://dashboard.forksai.app/${path}/:rest*`, permanent: false },
  ]),
  // Pages the app and this site both have a root for: only the app's deeper
  // addresses go there (/flashcards/<deck>, /spaced-repetition/<deck>).
  { source: `/flashcards/:rest((?!(?:${EXAM_SLUGS})/?$).+)`, destination: "https://dashboard.forksai.app/flashcards/:rest", permanent: false },
  { source: "/spaced-repetition/:rest+", destination: "https://dashboard.forksai.app/spaced-repetition/:rest+", permanent: false },
  // Short links for bios. Someone who has just watched a video knows what
  // FORKSAI is, so these go straight to the app's sign-up (Miso's onboarding)
  // rather than this landing page, tagged so their sign-ups show by name on
  // the admin Users page. Inside TikTok's or Instagram's browser the app
  // first asks them to open it in Chrome or Safari.
  { "source": "/tiktok", "destination": "https://dashboard.forksai.app/?source=tiktok", "permanent": false },
  { "source": "/tt", "destination": "https://dashboard.forksai.app/?source=tiktok", "permanent": false },
  { "source": "/ig", "destination": "https://dashboard.forksai.app/?source=instagram", "permanent": false },
  { "source": "/yt", "destination": "https://dashboard.forksai.app/?source=youtube", "permanent": false }
];
  },
  async rewrites() {
    // Multi-zone fallback: any path not owned by this app (the dashboard SPA,
    // /login, /api/*, /assets/*) proxies through to the existing Vite app.
    // See: docs/multi-zones.md — "Incremental adoption of Next.js"
    const oldAppOrigin = process.env.OLD_APP_ORIGIN || "http://localhost:5173";
    return {
      // AI agents that ask for markdown get llms.txt at the home page. This
      // was proxy.js, but Node middleware does not run on Cloudflare Workers.
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "header", key: "accept", value: ".*text/markdown.*" }],
          destination: "/llms.txt",
        },
      ],
      // Only what the app still serves at this domain: its API (payment
      // webhooks and older clients may call forksai.app/api/...) and its
      // built files. Any other unknown address is this site's 404.
      fallback: [
        { source: "/api/:path*", destination: `${oldAppOrigin}/api/:path*` },
        { source: "/assets/:path*", destination: `${oldAppOrigin}/assets/:path*` },
      ],
    };
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Link", value: '</llms.txt>; rel="alternate"; type="text/markdown"' },
          { key: "Vary", value: "Accept" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;
