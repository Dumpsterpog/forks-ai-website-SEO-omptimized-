// Posts written from what FORKSAI built and measured, not general study
// advice: Google asks for "non-commodity" content (its AI optimisation guide),
// and these are the things no other site can say. Each page lives at
// app/blog/<slug>/page.js; this list feeds the blog index, the related posts,
// the sitemap and llms.txt. Every figure in them comes from the app's own
// notes (CLAUDE.md in the app repo) on the date given; do not round them up.
export const FIELD_NOTES = [
  {
    slug: "incident-test-accounts-january-2027",
    title: "Incident report: fake accounts made to test FORKSAI",
    description:
      "On 1 January 2027 someone ran an automated test against FORKSAI using fake accounts. We found no data breach. Here is what happened, what was wrong on our side and what we changed.",
    category: "News",
    date: "January 2027",
    datePublished: "2027-01-01",
    readTime: "3 min",
  },
  {
    slug: "miso-new-voice-cartesia",
    title: "Miso is getting a new voice, made with Cartesia",
    description:
      "FORKSAI has joined the Cartesia Startups Grant program, and Miso, our AI tutor, gets three new voices from it. Here is what changes in your lessons, what stays the same, and how to hear them.",
    category: "AI Tools",
    date: "December 2026",
    datePublished: "2026-12-31",
    readTime: "3 min",
    image: "https://forksai.app/blog/miso-new-voice.png",
  },
  {
    slug: "flashcard-reviews-that-quiz-you",
    title: "Why your flashcard reviews should quiz you, not just flip",
    description:
      "AI-made flashcard answers run long, so most apps fall back to flip and self-grade. Here is how FORKSAI asks every card as a pick, a typed answer or a fill in the blank, and how it marks a typed answer fairly.",
    category: "Study Science",
    date: "November 2026",
    datePublished: "2026-11-29",
    readTime: "7 min",
  },
  {
    slug: "flashcards-you-keep-forgetting",
    title: "Flashcards you keep forgetting: what to do with them",
    description:
      "Some cards come back wrong review after review. Here is why that happens, the point at which FORKSAI flags a card, and how it rewrites one into smaller cards with a memory hook.",
    category: "Memory",
    date: "November 2026",
    datePublished: "2026-11-29",
    readTime: "6 min",
  },
  {
    slug: "spaced-repetition-fitted-to-you",
    title: "A review schedule fitted to your memory, after 400 reviews",
    description:
      "FSRS starts every student on the same forgetting curve. After 400 graded reviews FORKSAI fits one number to how fast you actually forget and stretches or shortens every interval by it. Here is how and why.",
    category: "Memory",
    date: "November 2026",
    datePublished: "2026-11-29",
    readTime: "6 min",
  },
  {
    slug: "set-your-exam-date-first",
    title: "Set your exam date first: what we saw across FORKSAI students",
    description:
      "Students who gave FORKSAI an exam date came back on a second day about six times as often as those who did not. Here is what the date changes in the plan, and what that number does and does not prove.",
    category: "Exam Tips",
    date: "November 2026",
    datePublished: "2026-11-29",
    readTime: "6 min",
  },
];

export const fieldNote = (slug) => FIELD_NOTES.find((p) => p.slug === slug);

// The picture shown when a post is shared, unless it has its own (1200 by 630).
const SHARE = "https://forksai.app/body.png";

// The page head every field note shares.
export function fieldNoteMetadata(slug) {
  const p = fieldNote(slug);
  const url = `https://forksai.app/blog/${p.slug}`;
  return {
    title: `${p.title} | FORKSAI`.length > 60 ? { absolute: p.title } : p.title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: p.title,
      description: p.description,
      url,
      siteName: "FORKSAI",
      locale: "en_US",
      publishedTime: p.datePublished,
      images: [{ url: p.image || SHARE, width: 1200, height: 630 }],
    },
    twitter: { card: "summary_large_image", site: "@forksai", title: p.title, description: p.description, images: [p.image || SHARE] },
  };
}

export function fieldNoteSchema(slug) {
  const p = fieldNote(slug);
  const url = `https://forksai.app/blog/${p.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.title,
    description: p.description,
    image: p.image || SHARE,
    datePublished: p.datePublished,
    dateModified: p.datePublished,
    author: { "@type": "Organization", name: "FORKSAI" },
    publisher: { "@type": "Organization", name: "FORKSAI", logo: { "@type": "ImageObject", url: "https://forksai.app/forks-logo.png" } },
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
}
