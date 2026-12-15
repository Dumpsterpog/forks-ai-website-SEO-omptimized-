import { BUILD_STAMP } from "@/lib/buildStamp";
// The public decks students have shared, read from the app when the site is
// built. Each becomes a page at /flashcard-decks/<slug>, so a student searching
// "<topic> flashcards" can land on a real deck and study it in FORKSAI.
//
// Only decks their owners made public, and nothing about the owner. A deck
// published or unpublished after a build shows (or goes) at the next deploy.

const APP_ORIGIN = process.env.FORKSAI_APP_ORIGIN || "https://dashboard.forksai.app";
export const APP_DECK_URL = (id) => `${APP_ORIGIN}/decks/${encodeURIComponent(id)}`;

let pending = null;

// One request per build process. The answer is a few megabytes, above what
// Next's data cache keeps, so it is held here instead.
export function getPublicDecks() {
  if (!pending) {
    pending = (async () => {
      try {
        const res = await fetch(`${APP_ORIGIN}/api/userHandler?action=seoDecks&build=${BUILD_STAMP}`, { cache: "force-cache" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const body = await res.json();
        return Array.isArray(body?.decks) ? body.decks : [];
      } catch (err) {
        // A build without decks still ships the rest of the site.
        console.warn("[publicDecks] could not load public decks:", err?.message || err);
        return [];
      }
    })();
  }
  return pending;
}

export async function getPublicDeck(slug) {
  const decks = await getPublicDecks();
  return decks.find((d) => d.slug === slug) || null;
}

// Worth a place in Google's index: enough cards and enough words on the page to
// answer a search, and a title that names a subject. Google crawled the thin
// ones ("bio", five one-word cards) and left them out ("Crawled, currently not
// indexed"), which spends the site's crawl on pages it will never show. The
// rest stay up for students who follow a link, marked noindex and left out of
// the sitemap, and join the index once they grow.
//
// Raised from 12 to 20 cards on 15 Dec 2026, and English only: about half the
// sitemap was shared decks, most of them short, and the students FORKSAI wants
// from search (UK, US and other English-speaking courses) search in English.
// Google kept showing the thin decks for Indian exam searches instead of the
// product pages. A deck below the line still has its page, marked noindex.
export const MIN_INDEX_CARDS = 20;
export const MIN_INDEX_WORDS = 400;

const wordsOf = (deck) => (deck.cards || []).reduce((n, c) => n + `${c.q || ""} ${c.a || ""}`.split(/\s+/).filter(Boolean).length, 0);

// Titles that are not a subject. Many decks are named from the first line of
// the PDF they came from, which gives titles like "in any form or by any means
// (electronic, mechanical, photoco", "Semester: 1st Semester", a person's name
// and credentials, or OCR fragments ("4 Sl Pha aw MI ES il"). Such a page
// answers no search, and some of it is a book's or a person's text.
const NOT_A_SUBJECT = [
  /any means|all rights reserved|copyright|\bisbn\b|scribd|\.(org|com|net|edu)\b|www\./i,
  /^(aims|objectives?|semester|course|notes?|chapter|contents|table of contents|glossary)\b[^a-z]*($|:)/i,
  /,\s*[A-Z]{2,4}\.?$/, // "Name, RRT"
  /\p{Ll}\p{Lu}{2}/u, // "fBSTiNDE", "HoLTEn": scanned text read badly
];
export function titleNamesSubject(title) {
  const t = String(title || "").trim();
  if (t.replace(/[^\p{L}]/gu, "").length < 5) return false;
  if (NOT_A_SUBJECT.some((re) => re.test(t))) return false;
  const words = t.split(/\s+/).map((w) => w.replace(/[^\p{L}]/gu, "")).filter(Boolean);
  if (words.length >= 3 && words.filter((w) => w.length <= 2).length / words.length > 0.4) return false;
  // The app names a deck from a PDF's first line, cut at 60 characters.
  if (t.length >= 55 && t.length <= 60 && /\p{L}$/u.test(t) && !/[:(\u2013-]/.test(t)) return false;
  return true;
}

// Written in English: nearly every letter is Latin and the everyday English
// words turn up. Decks in German, Spanish or Hindi stay up for whoever they
// were shared with, without a place in the index for searches they cannot
// answer in English.
const ENGLISH_WORDS = new Set(["the", "of", "and", "is", "a", "an", "to", "in", "what", "which", "are", "for", "by", "on", "with", "that", "how", "why", "does", "from"]);
export function writtenInEnglish(deck) {
  const text = [deck.title, ...(deck.cards || []).slice(0, 40).map((c) => `${c.q || ""} ${c.a || ""}`)].join(" ");
  const letters = text.match(/\p{L}/gu) || [];
  if (letters.length < 200) return false;
  const latin = letters.filter((l) => /[a-z]/i.test(l)).length;
  if (latin / letters.length < 0.95) return false;
  const words = text.toLowerCase().split(/[^a-z']+/).filter(Boolean);
  const common = words.filter((w) => ENGLISH_WORDS.has(w)).length;
  return words.length > 0 && common / words.length >= 0.06;
}

function goodOnItsOwn(deck) {
  if (!deck || deck.cardCount < MIN_INDEX_CARDS) return false;
  if (!titleNamesSubject(deck.title)) return false;
  if (!writtenInEnglish(deck)) return false;
  return wordsOf(deck) >= MIN_INDEX_WORDS;
}

const titleKey = (t) => String(t || "").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();

// Six decks are called "Cell Biology". Six pages with one title compete with
// each other for the same search, so only the fullest of each title is offered
// to Google; the others stay up, marked noindex, for anyone with the link.
const bestByTitle = new WeakMap();
function indexedIds(decks) {
  if (bestByTitle.has(decks)) return bestByTitle.get(decks);
  const best = new Map();
  for (const d of decks) {
    if (!goodOnItsOwn(d)) continue;
    const k = titleKey(d.title);
    const cur = best.get(k);
    if (!cur || wordsOf(d) > wordsOf(cur)) best.set(k, d);
  }
  const ids = new Set([...best.values()].map((d) => d.id));
  bestByTitle.set(decks, ids);
  return ids;
}

// Pass every deck (getPublicDecks()) so a deck with the same title as a fuller
// one is left out; without it only the deck itself is judged.
export function deckIndexable(deck, decks) {
  if (!goodOnItsOwn(deck)) return false;
  return Array.isArray(decks) ? indexedIds(decks).has(deck.id) : true;
}

// Decks that share a word with this one's title, for the "more decks" links.
export function relatedDecks(deck, decks, count = 6) {
  const words = new Set(deck.title.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 3));
  const scored = decks
    .filter((d) => d.id !== deck.id)
    .map((d) => ({ d, score: d.title.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => words.has(w)).length }))
    .sort((a, b) => b.score - a.score || b.d.cardCount - a.d.cardCount);
  return scored.slice(0, count).map((x) => x.d);
}
