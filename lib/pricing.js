// Canonical prices for the marketing site.
//
// These must match src/utils/pricing.js in the dashboard repo, which is what
// the checkout actually charges. Kept in one file here so the number cannot
// drift page by page.
//
// Why this exists: every page published `offers: { "@type": "Offer", price:
// "0" }`. That is the machine-readable signal answer engines and search
// crawlers read first, and it said FORKSAI costs zero with no other tier. With
// no structured price to find, an AI asked what FORKSAI costs has nothing to
// read and guesses from what similar products charge, which is where a
// "~$9.99/mo" that appears nowhere in this codebase comes from.

export const PRICES = {
  weekly: 4.99,
  monthly: 6.99,
  yearly: 14.99,
  lifetime: 99.99,
};

export const CURRENCY = "USD";

// Individual offers, so a crawler can see each real plan rather than a range
// with nothing inside it.
export const PLAN_OFFERS = [
  {
    "@type": "Offer",
    name: "Free",
    price: "0",
    priceCurrency: CURRENCY,
    description: "One AI-generated flashcard deck a week, one set of AI notes, unlimited manual decks and spaced repetition reviews, a minute of the AI tutor, one mock exam a month, and past papers to sit.",
  },
  {
    "@type": "Offer",
    name: "Scholar Weekly",
    price: String(PRICES.weekly),
    priceCurrency: CURRENCY,
    description: "25 AI flashcard decks a week, the AI tutor, mock exams and every AI study mode. Renews weekly, cancel anytime.",
  },
  {
    "@type": "Offer",
    name: "Scholar Monthly",
    price: String(PRICES.monthly),
    priceCurrency: CURRENCY,
    description: "100 AI flashcard decks a month, the AI tutor, mock exams and every AI study mode. Renews monthly, cancel anytime.",
  },
  {
    "@type": "Offer",
    name: "Scholar Yearly",
    price: String(PRICES.yearly),
    priceCurrency: CURRENCY,
    description: "100 AI flashcard decks a month, the AI tutor, mock exams and every AI study mode, billed once a year.",
  },
];

// AggregateOffer is the shape that states a range. lowPrice 0 keeps the free
// tier true while highPrice stops the product reading as free-only.
export const SOFTWARE_OFFERS = {
  "@type": "AggregateOffer",
  priceCurrency: CURRENCY,
  lowPrice: "0",
  highPrice: String(PRICES.yearly),
  offerCount: PLAN_OFFERS.length,
  availability: "https://schema.org/InStock",
  offers: PLAN_OFFERS,
};
