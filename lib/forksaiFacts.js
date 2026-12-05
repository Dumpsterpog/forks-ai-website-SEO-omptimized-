// What FORKSAI is, in one place: the name, the category, who it is for, what
// it does, what each plan includes and what it costs. The docs, the FAQ, the
// About page, the answers, the comparison pages, llms.txt and the structured
// data all read from here, so every public description of FORKSAI says the
// same thing (Dec 2026: answer engines and search crawlers trust a product
// more when every source agrees on what it is).
//
// Every line is how the app works today, checked against the app repo's
// CLAUDE.md and code. When the app changes, change it here first.

import { PRICES } from "@/lib/pricing";

export const SITE_URL = "https://forksai.app";
export const APP_URL = "https://dashboard.forksai.app";

export const BRAND = {
  name: "FORKSAI",
  legalName: "FORKSAI LLP",
  // Spellings people search for; the name is always written FORKSAI.
  alternateNames: ["Forks AI", "ForksAI", "Fork AI"],
  domain: "forksai.app",
  category: "AI study and exam preparation platform",
  oneLine: "FORKSAI turns a student's own study material into a whole exam preparation system: AI flashcards, an AI tutor that teaches your PDFs, notes, mock exams, past papers and spaced repetition.",
  audience: "University and school students, and anyone preparing for an entrance or licensing exam such as JEE, NEET, the USMLE or the MCAT.",
  platforms: "On the web in any browser, and an Android app in beta (offline reviews). No iPhone app yet; it works in Safari.",
  languages: ["English", "German", "Spanish", "French", "Chinese"],
  email: "team.forksai@gmail.com",
  // Official profiles. Only accounts the team runs.
  profiles: [
    "https://twitter.com/forksai",
    "https://www.linkedin.com/company/forksai",
    "https://www.tiktok.com/@forksai.app",
    "https://www.producthunt.com/products/forksai",
    "https://peerlist.io/teamforksai/project/forksai--free-ai-flashcard-generator",
  ],
  tutorName: "Miso",
};

// The four things FORKSAI does, in the order a student meets them.
export const PILLARS = [
  {
    name: "AI flashcards",
    href: "/ai-flashcards",
    line: "Decks written from your own PDFs, slides, notes, photos of pages or a typed topic, which you check and edit before you study.",
  },
  {
    name: "Miso, the AI tutor",
    href: "/ai-tutor",
    line: "Teaches your PDF one section at a time on a whiteboard, out loud, with worked examples and a question to check you followed.",
  },
  {
    name: "Mock exams and past papers",
    href: "/ai-study-tools",
    line: "Multiple-choice papers written from your material, and official past papers (JEE Main, NEET UG, CUET UG and more) sat on the clock and marked.",
  },
  {
    name: "Spaced repetition that quizzes you",
    href: "/learn",
    line: "FSRS-6 schedules every card; each review asks it as a pick from four, a typed answer marked on meaning, or a blank to fill.",
  },
];

// Everything FORKSAI does, for the About page, llms.txt and the docs.
export const FEATURES = [
  { name: "AI flashcard generator", href: "/ai-flashcards", text: "From PDF, Word, PowerPoint, OpenDocument, text and Markdown files up to 30 MB, Google Drive, pasted notes, up to 10 photos of pages (handwriting is transcribed), a web page, or a typed topic. Choose the number of cards, the difficulty, the question types (including multiple choice with 3 to 6 options) and an exam style. Every card can be edited, rewritten by the AI or deleted." },
  { name: "AI tutor (Miso)", href: "/ai-tutor", text: "Splits a PDF into sections and teaches each one aloud on a whiteboard: why it matters, the idea in plain words, a worked example, the usual mistake, an exam tip and a check question. A wrong answer is explained another way. It shows the PDF's own figures and saves each section's questions as flashcards." },
  { name: "Your files in a library", href: "/chat-with-pdf", text: "Upload a PDF, Word file or slides once and study it from your library beside Miso: lessons, summaries of the file or any section, a quiz, flashcards and notes from it, highlights. Asking Miso questions about the file is a Scholar feature." },
  { name: "AI notes", href: "/notes", text: "Notes in six styles: structured, Cornell, narrative, outline, revision sheet, or questions and answers. Editable, printable, and one tap turns them into flashcards." },
  { name: "Reviews that quiz you", href: "/learn", text: "FSRS-6 spaced repetition. Each card is asked as multiple choice, a typed answer (typos forgiven, meaning checked by AI) or a fill in the blank. After about 400 reviews the intervals are fitted to how fast you forget." },
  { name: "Mock exams", href: "/ai-study-tools", text: "A multiple-choice paper of 10, 15 or 20 questions written from a PDF or a deck, marked with the reason for every answer. Miso can then teach the questions you got wrong. Challenge a friend with a link." },
  { name: "Past papers", href: "/past-papers", text: "Official papers for exams that publish them (JEE Main, NEET UG, CUET UG and others), and same-style papers for exams that do not (USMLE, MCAT). Sat like the computer-based test, with a question grid and negative marking. Free to sit. FORKSAI is not affiliated with any exam body." },
  { name: "Exam plan", href: "/blog/set-your-exam-date-first", text: "Add an exam date and FORKSAI spreads your cards over the days left, keeps the last fifth for revision, and moves a day's work when you mark a day off." },
  { name: "Quick Study", href: "/ai-study-tools", text: "Ten questions from anything you paste, upload or pick, in a few minutes, without making a deck first." },
  { name: "Import and export", href: "/flashcards", text: "Import from Quizlet, Anki (.apkg) and CSV. Export any deck as a PDF to print or a CSV." },
  { name: "Free public decks", href: "/flashcard-decks", text: "Decks other students have made public, by subject, to copy into your library." },
];

// The free plan, exactly. Mirrors the limits in the app (TASTES in
// lib/tutorTaste.js, FREE_DECK_MAX_CARDS, QUICK_STUDY_WEEKLY_LIMIT).
export const FREE_PLAN = [
  "One AI flashcard deck a week, up to 20 cards",
  "One set of AI notes",
  "Unlimited decks you write or import, and unlimited reviews",
  "Two Quick Study sessions a week",
  "One minute of the AI tutor on your own PDF, plus the sample lessons",
  "One mock exam a month and one mind map a week",
  "3 AI tutor and 3 Explain it back cards a week",
  "Past papers to sit, free",
  "Keep 3 of your own files in the library, with summaries",
];

export const SCHOLAR_PLAN = [
  "100 AI decks and notes a month (25 a week on the weekly plan)",
  "Decks of up to 100 cards, with every question type",
  "The AI tutor on every PDF, with voice",
  "Ask Miso questions about your files, and have any passage explained",
  "Mock exams, mind maps and case studies whenever you need them",
  "Miso explains every card you get wrong in a review",
  "Quick Study with no weekly limit",
  "Up to 20 files kept in your library",
];

export const PLANS = [
  { name: "Free", price: "$0", billing: "Free for good, no card needed" },
  { name: "Scholar Yearly", price: `$${PRICES.yearly}`, billing: `a year, about $${(PRICES.yearly / 12).toFixed(2)} a month` },
  { name: "Scholar Monthly", price: `$${PRICES.monthly}`, billing: "a month" },
  { name: "Scholar Weekly", price: `$${PRICES.weekly}`, billing: "a week" },
];

// One line, for answers and comparison tables.
export const PRICE_LINE = `Free plan, or Scholar at $${PRICES.yearly} a year (about $${(PRICES.yearly / 12).toFixed(2)} a month), $${PRICES.monthly} a month or $${PRICES.weekly} a week. Every paid plan renews until cancelled; cancel any time.`;

// What FORKSAI does not do, said plainly. Used by the answers and the
// comparisons so no page oversells.
export const LIMITATIONS = [
  "No iPhone app yet: on an iPhone it runs in the browser. The Android app is in beta.",
  "No shared decks you edit together in real time, and no classroom or teacher tools.",
  "AI-written cards and notes can contain mistakes, so every deck is shown for checking before you study it.",
  "The free plan's AI is deliberately small: one AI deck a week and one minute of the tutor.",
  "Not a full notes app or second brain: notes are study notes, not a linked knowledge base.",
  "Cards and lessons are written from text and the PDF's figures; a file that is mostly unlabelled pictures gives little to work from.",
];

// The organisation, for structured data on any page that needs it.
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: BRAND.name,
    legalName: BRAND.legalName,
    alternateName: BRAND.alternateNames,
    url: SITE_URL,
    logo: `${SITE_URL}/forks-logo.png`,
    description: BRAND.oneLine,
    sameAs: BRAND.profiles,
    contactPoint: { "@type": "ContactPoint", contactType: "Customer Service", email: BRAND.email },
  };
}
