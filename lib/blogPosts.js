// Every post on the blog, newest first: the one list the blog's front page, its
// structured data and the "Keep reading" cards all read (it was copied in three
// places until 31 Dec 2026). A new post goes in fieldNotes.js; give it a `tile`
// colour here and a drawing in components/blog/BlogCover.jsx, both by its slug.
import { FIELD_NOTES } from "@/lib/fieldNotes";
import { SEARCH_OPPORTUNITY_POSTS } from "@/lib/searchOpportunityPosts";

const LIME = "#CCFF00";
const BLUE = "#93A5F0";
const MINT = "#84E8A6";
const PEACH = "#FFC896";

const TILE = {
  "incident-test-accounts-january-2027": PEACH,
  "miso-new-voice-cartesia": MINT,
  "flashcard-reviews-that-quiz-you": BLUE,
  "flashcards-you-keep-forgetting": PEACH,
  "spaced-repetition-fitted-to-you": LIME,
  "set-your-exam-date-first": MINT,
  "remnote-vs-notion": PEACH,
  "ai-study-tool-nursing-students": BLUE,
  "best-flashcard-app-medical-school": LIME,
  "active-recall": BLUE,
  "exam-prep": LIME,
  "study-schedule": PEACH,
  "fsrs-vs-sm2": MINT,
  "anki-alternative": BLUE,
  "how-to-make-anki-cards": LIME,
};

const GUIDES = [
  { slug: "active-recall", title: "Active recall: the study technique that actually works", description: "What active recall is, why testing yourself works, and how to do it properly.", category: "Study Science", date: "May 2026", readTime: "5 min" },
  { slug: "exam-prep", title: "How to prepare for any exam in 2 weeks", description: "A realistic plan for the last two weeks, built around spaced repetition and active recall.", category: "Exam Tips", date: "May 2026", readTime: "6 min" },
  { slug: "study-schedule", title: "Why your study schedule keeps falling apart", description: "Most schedules fail within a week. A simpler approach that survives real student life.", category: "Productivity", date: "April 2026", readTime: "5 min" },
  { slug: "fsrs-vs-sm2", title: "FSRS vs SM-2: the algorithm upgrade that actually matters", description: "Why FSRS predicts your memory better than SM-2, and what changes when you switch.", category: "Study Science", date: "May 2026", readTime: "9 min" },
  { slug: "anki-alternative", title: "The best Anki alternative for students who don't want to fight the interface", description: "How to keep Anki's science without building and maintaining every deck by hand.", category: "AI Tools", date: "July 2026", readTime: "7 min" },
  { slug: "how-to-make-anki-cards", title: "How to make Anki cards that actually work", description: "A step by step guide to writing small, clear cards that review well.", category: "Study Science", date: "July 2026", readTime: "7 min" },
];

// The groups a reader can filter by. Two of the old labels held one or two posts
// each, so they are folded in.
const GROUP = { "Study Science": "How to study", Memory: "How to study", Productivity: "How to study", "Exam Tips": "Exams", "AI Tools": "Study apps" };
const NEWS = new Set(["incident-test-accounts-january-2027", "miso-new-voice-cartesia"]);

export const BLOG_POSTS = [
  ...FIELD_NOTES,
  ...SEARCH_OPPORTUNITY_POSTS.map((p) => ({ ...p, date: "September 2026" })),
  ...GUIDES,
].map((p) => ({
  slug: p.slug,
  title: p.title,
  description: p.description,
  date: p.date,
  readTime: p.readTime,
  href: `/blog/${p.slug}`,
  group: NEWS.has(p.slug) ? "News" : GROUP[p.category] || "How to study",
  tile: TILE[p.slug] || BLUE,
}));

export const BLOG_GROUPS = ["How to study", "Exams", "Study apps", "News"].map((name) => ({ name, count: BLOG_POSTS.filter((p) => p.group === name).length })).filter((g) => g.count);

// Three to read next: the same group first, then the newest of the rest.
export function keepReading(slug) {
  const self = BLOG_POSTS.find((p) => p.slug === slug);
  const rest = BLOG_POSTS.filter((p) => p.slug !== slug);
  return [...rest.filter((p) => p.group === self?.group), ...rest.filter((p) => p.group !== self?.group)].slice(0, 3);
}
