// The "FORKSAI vs X" pages, drawn by components/site/ArticlePage.jsx through
// app/forksai-vs-<x>/page.js (Dec 2026). Each one owns one search: "<X>
// alternative" and "FORKSAI vs <X>".
//
// The rules these pages keep, because a comparison that oversells is worth
// less to a student, to Google and to an answer engine than one that does not:
//   - Say where the other product is better, plainly, before FORKSAI's case.
//   - Every price says where it is from and when it was read. Competitor
//     prices change: re-check them when COMPARE_CHECKED is moved.
//   - Only published facts. No invented tests, scores, reviews or quotes, and
//     no screenshots of other products.
//   - Say who should pick the other product.

import { PRICES } from "@/lib/pricing";
import { PRICE_LINE } from "@/lib/forksaiFacts";

export const COMPARE_CHECKED = "2026-12-04";

// The RemNote alternatives page lists more products than the "vs" pages, so
// its prices and limits were checked on their own day. Move this when they are
// re-read, not with COMPARE_CHECKED.
export const REMNOTE_CHECKED = "2026-12-15";
const REMNOTE_CHECKED_TEXT = "14 December 2026";
const REMNOTE_CHECKED_MONTH = "December 2026";
// When the Quizlet alternatives page was last checked against each product's own pages.
export const QUIZLET_CHECKED = "2026-12-15";
const QUIZLET_CHECKED_MONTH = "December 2026";
const Y = PRICES.yearly;
const YM = (PRICES.yearly / 12).toFixed(2);

const HOW = "How we compared: from each product's own published features and prices, and FORKSAI's own app. We make FORKSAI, so read this as our side, written to be fair: where the other product is the better choice, we say so.";

const FORKSAI_ROW = {
  price: `Free plan; Scholar $${Y}/year (about $${YM}/month) or $${PRICES.monthly}/month`,
};

export const COMPARISONS = {
  "/forksai-vs-quizlet": {
    path: "/forksai-vs-quizlet",
    other: "Quizlet",
    crumb: "FORKSAI vs Quizlet",
    parents: [{ name: "Compare", href: "/compare" }],
    title: "FORKSAI vs Quizlet (2026): AI Flashcards, Free Plans, Price | FORKSAI",
    description: "FORKSAI vs Quizlet: AI flashcards from your PDFs, Learn mode against FSRS reviews, an AI tutor and price. Where Quizlet wins, and who should pick which.",
    kicker: "Comparison · FORKSAI vs Quizlet",
    h1: "FORKSAI vs Quizlet",
    lead: "Quizlet is the biggest flashcard library in the world. FORKSAI is built around your own material: it writes the deck from your PDF, teaches the chapter, and tests you in the exam's format.",
    updated: COMPARE_CHECKED,
    answer: `Pick **Quizlet** if you mostly study sets other people have already made, play its games, or your teacher runs a Quizlet class. Pick **FORKSAI** if you study from your own lecture PDFs and notes and want them turned into a deck, taught by an AI tutor and tested in mock exams and past papers. FORKSAI's paid plan is $${Y} a year against Quizlet Plus at $35.99. Both have a free plan. Weighing more than these two? [Eight Quizlet alternatives](/quizlet-alternative) are compared side by side.`,
    byline: "By the FORKSAI team",
    toc: true,
    sections: [
      { id: "glance", h2: "At a glance", blocks: [
        { table: {
          head: ["", "FORKSAI", "Quizlet"],
          rows: [
            ["Best for", "Studying from your own PDFs, slides and notes, for an exam", "Studying existing sets, games, school classes"],
            ["AI flashcards from your files", "Yes: PDF, Word, PowerPoint, photos (handwriting too), a web page or a topic. Free: one deck a week, up to 20 cards", "Yes, from notes and files, with AI study guides and practice tests; free use is limited"],
            ["Ready-made sets", "Free public decks made by FORKSAI students; a much smaller library", "Millions of sets made by other users, its biggest strength"],
            ["AI tutor that teaches your PDF", "Yes: Miso teaches it section by section, aloud, on a whiteboard", "No equivalent lesson mode"],
            ["Spaced repetition", "FSRS-6 on every deck, free; each review asks the card as multiple choice, a typed answer or a blank", "Learn mode adapts to what you miss; free Learn is limited per set"],
            ["Practice exams", "Mock exams from your material; official past papers such as JEE Main and NEET UG, sat on the clock", "Practice tests from your sets; Plus caps them at 3 a month"],
            ["Games and classes", "No games, no teacher tools", "Match and other games, classes and teacher tools"],
            ["Apps", "Web and Android (beta); no iPhone app yet", "Web, iPhone and Android"],
            ["Paid plan", FORKSAI_ROW.price, "Plus $35.99/year or $7.99/month; Plus Unlimited $44.99/year or $9.99/month (US prices, Nov 2026)"],
          ],
        } },
        { note: HOW },
      ] },
      { id: "quizlet-better", h2: "Where Quizlet is the better choice", blocks: [
        "**The library.** If someone has already made the set you need, for a textbook chapter, a vocabulary list or a school course, Quizlet will usually have it, and FORKSAI will not. Searching beats making.",
        "**Games and classes.** Match and the other games make short sessions fun, and teachers run whole classes on Quizlet. FORKSAI has no games and no teacher accounts.",
        "**An iPhone app.** Quizlet has polished apps on every platform. FORKSAI works in Safari on an iPhone but has no app there yet.",
        "**Textbook solutions.** Quizlet's paid plans include worked solutions for many US textbooks. FORKSAI does not have a solutions library.",
      ] },
      { id: "forksai-better", h2: "Where FORKSAI is the better choice", blocks: [
        "**Your own material comes first.** The exam is set from your lecturer's slides and your course's textbook, not from a stranger's set. FORKSAI writes the cards from your file, in your course's terms, and shows every card for you to check and edit before you study it. See [PDF to flashcards](/pdf-to-flashcards).",
        "**It teaches, not only tests.** When a chapter has not clicked yet, flashcards do not help. [Miso, the AI tutor](/ai-tutor), teaches your PDF one section at a time, aloud, works an example and asks a question to check you followed. A wrong answer is explained another way.",
        "**Exam practice in the exam's format.** Mock exams are written from your own PDF or deck and marked with the reason for every answer. For Indian entrance exams there are [official past papers](/past-papers) to sit on the clock, with negative marking.",
        "**Reviews that make you answer.** Every review asks the card: picked from four while it is new, typed once you know it (typos forgiven, meaning checked), or a blank to fill. Reviews are free and unlimited, on FSRS spaced repetition.",
        `**Price.** Scholar is $${Y} a year, about $${YM} a month, with 100 AI decks a month. Quizlet Plus is $35.99 a year and caps Learn at 20 rounds and practice tests at 3 a month; Plus Unlimited is $44.99.`,
      ] },
      { id: "pricing", h2: "Pricing compared", blocks: [
        { table: {
          head: ["Plan", "FORKSAI", "Quizlet"],
          rows: [
            ["Free", "One AI deck a week (20 cards), one set of AI notes, unlimited decks you make and reviews, a minute of the AI tutor, one mock exam, past papers", "Flashcards and games, a limited number of Learn rounds per set, one practice test per set, ads"],
            ["Cheapest paid", `$${PRICES.monthly}/month or $${Y}/year`, "Plus: $7.99/month or $35.99/year, with monthly caps"],
            ["Top paid", `Same plan: Scholar has one tier`, "Plus Unlimited: $9.99/month or $44.99/year"],
          ],
        } },
        "Quizlet prices are its US website prices as published in November 2026; prices in its apps and other countries can differ. Check quizlet.com before you buy. FORKSAI's prices are the same everywhere and every paid plan renews until you cancel.",
      ] },
      { id: "who", h2: "Which should you pick?", blocks: [
        { cards: [
          { title: "Pick Quizlet if", body: "you learn vocabulary or school content that already has good sets, your teacher uses Quizlet, you like games, or you need an iPhone app today." },
          { title: "Pick FORKSAI if", body: "you study from your own lecture PDFs and notes, you are preparing for a big exam (university finals, JEE, NEET, USMLE), and you want material taught, carded and tested in one place." },
          { title: "Use both if", body: "you have Quizlet sets you like. [Import them into FORKSAI](/flashcards) to put them on spaced repetition beside the decks made from your own notes." },
        ] },
      ] },
      { id: "switch", h2: "Moving from Quizlet to FORKSAI", blocks: [
        "Open a Quizlet set, copy or export it as text, and paste it into FORKSAI's Import window. You see every card before it is saved. The step-by-step guide, with the other apps that take Quizlet sets, is in [Quizlet alternatives](/quizlet-alternative#move).",
      ] },
    ],
    faqs: [
      { q: "Is FORKSAI a good Quizlet alternative?", a: "For studying from your own notes and PDFs, yes: it writes the deck from your material, teaches it with an AI tutor and tests you with mock exams. For finding sets someone else made, Quizlet's library is far bigger." },
      { q: "Is FORKSAI cheaper than Quizlet?", a: `FORKSAI Scholar is $${Y} a year. Quizlet Plus is $35.99 a year and Plus Unlimited $44.99 a year (US, November 2026). Both have a free plan.` },
      { q: "Can I import Quizlet sets into FORKSAI?", a: "Yes. Paste a set's text into the Import window, check the cards and save. They go on the same spaced repetition schedule as your other decks." },
      { q: "Does Quizlet have an AI tutor like Miso?", a: "Quizlet has AI study guides and practice tests made from your material. It does not have a lesson mode that teaches a PDF section by section aloud, which is what Miso does." },
      { q: "Does FORKSAI have an iPhone app?", a: "Not yet. FORKSAI runs in Safari on an iPhone, and there is an Android app in beta." },
    ],
    related: ["/pdf-to-flashcards", "/ai-tutor", "/quizlet-alternative", "/forksai-vs-gizmo", "/forksai-vs-anki", "/best-ai-flashcard-generators", "/answers/best-quizlet-alternative-for-university", "/compare"],
    cta: { title: "Bring the PDF, not a set.", line: "Upload the lecture you are studying and get a deck written from it. The first one this week is free.", button: "Make a deck free", path: "/aiflashcard" },
  },

  "/forksai-vs-gizmo": {
    path: "/forksai-vs-gizmo",
    other: "Gizmo",
    crumb: "FORKSAI vs Gizmo",
    parents: [{ name: "Compare", href: "/compare" }],
    title: "FORKSAI vs Gizmo (2026): Gizmo AI Alternative Compared | FORKSAI",
    description: "FORKSAI vs Gizmo compared: AI flashcards from PDFs, the AI tutor, spaced repetition, free plan limits and price. Where Gizmo is better, and who should pick which.",
    kicker: "Comparison · Gizmo alternative",
    h1: "FORKSAI vs Gizmo",
    lead: "Both turn your PDFs and notes into AI flashcards and quiz you with spaced repetition. Gizmo leans into games and its phone apps; FORKSAI leans into teaching the material and exam practice.",
    updated: COMPARE_CHECKED,
    answer: `Pick **Gizmo** if you want a game-like flashcard app on your iPhone, or you learn from YouTube videos. Pick **FORKSAI** if you want your PDF taught by an AI tutor, mock exams and past papers, and a free plan with no lives to run out of. FORKSAI publishes its prices: $${Y} a year. Gizmo does not list prices on its website; its App Store listing shows Gizmo Unlimited from $6.99 to $154.99 (US).`,
    toc: true,
    sections: [
      { id: "glance", h2: "At a glance", blocks: [
        { table: {
          head: ["", "FORKSAI", "Gizmo"],
          rows: [
            ["Best for", "Learning and revising your own course material for an exam", "Quick, game-like flashcard practice on a phone"],
            ["AI flashcards from", "PDF, Word, PowerPoint, photos (handwriting too), a web page, pasted notes or a topic", "PDFs, notes, PowerPoint, YouTube videos, photos of notes, Quizlet and Anki imports"],
            ["Check the cards first", "Yes: every card shown to edit, rewrite or delete before you study", "Cards can be edited"],
            ["AI tutor", "Miso teaches your PDF section by section, aloud, on a whiteboard, with check questions", "An AI tutor you chat with"],
            ["Spaced repetition", "FSRS-6, free and unlimited; reviews ask multiple choice, typed answers or blanks", "Yes, in a gamified quiz format"],
            ["Free plan", "One AI deck a week; reviews never locked", "Usage limits; reviewers describe lives that run out on wrong answers, then a wait"],
            ["Exam practice", "Mock exams from your material, official past papers on the clock", "AI quizzes from your material"],
            ["Apps", "Web and Android (beta); no iPhone app yet", "Web, iPhone and Android"],
            ["Price", FORKSAI_ROW.price, "Not listed on gizmo.ai; App Store shows Gizmo Unlimited from $6.99 to $154.99 (US, Dec 2026)"],
          ],
        } },
        { note: HOW + " Gizmo's free-plan details come from its app listing and published reviews, since its website does not list plan limits." },
      ] },
      { id: "gizmo-better", h2: "Where Gizmo is the better choice", blocks: [
        "**On a phone, especially an iPhone.** Gizmo is built mobile first, with apps on iOS and Android. FORKSAI has an Android app in beta and runs in the browser on an iPhone.",
        "**YouTube lectures.** Gizmo turns a YouTube video into flashcards. FORKSAI does not read YouTube at the moment.",
        "**Games.** Leaderboards and a game-like feel suit students who need a push to open the app. FORKSAI keeps studying plain: streaks and XP, no lives.",
      ] },
      { id: "forksai-better", h2: "Where FORKSAI is the better choice", blocks: [
        "**Understanding before memorising.** [Miso](/ai-tutor) does not wait for you to ask: he plans each section like a lesson, builds the idea in plain words, draws it, works an example aloud and checks you followed. Cards come after, from the same PDF.",
        "**A free plan that never stops you studying.** Reviews in FORKSAI are free and unlimited. The free limits are on making things with AI (one deck a week), never on revising what you have.",
        "**Exams.** Mock exams written from your PDF, marked with reasons, and [official past papers](/past-papers) for JEE Main, NEET UG, CUET UG and more, sat in the exam's own pattern with negative marking.",
        `**Clear pricing.** FORKSAI's prices are on its website: $${Y} a year or $${PRICES.monthly} a month in US dollars, with your local price shown at checkout. Cancel any time.`,
      ] },
      { id: "who", h2: "Which should you pick?", blocks: [
        { cards: [
          { title: "Pick Gizmo if", body: "you study mostly on an iPhone, you learn from YouTube videos, or games and leaderboards are what keep you going." },
          { title: "Pick FORKSAI if", body: "you study from lecture PDFs and textbook chapters, want a chapter taught before you card it, and are working towards an exam with mock exams and past papers." },
        ] },
      ] },
      { id: "switch", h2: "Moving to FORKSAI", blocks: [
        "Export your Gizmo decks as text or CSV if you can, and bring them in with FORKSAI's Import window, or simply upload the PDF you made them from and let FORKSAI write a new deck from it.",
      ] },
    ],
    faqs: [
      { q: "Is FORKSAI a good Gizmo alternative?", a: "Yes, if you want your material taught as well as quizzed: FORKSAI has an AI tutor that teaches your PDF section by section, mock exams, past papers and unlimited free reviews. Gizmo is the better pick for game-like study on an iPhone." },
      { q: "How much does Gizmo cost?", a: `Gizmo does not list prices on its website. Its US App Store listing shows Gizmo Unlimited purchases from $6.99 to $154.99 as of December 2026. FORKSAI Scholar is $${Y} a year.` },
      { q: "Does FORKSAI have lives or hearts like Gizmo?", a: "No. Reviews in FORKSAI are free and unlimited; wrong answers just bring the card back sooner." },
      { q: "Can FORKSAI make flashcards from YouTube?", a: "Not at the moment. It reads PDFs, Word and PowerPoint files, photos of pages, web pages, pasted notes and typed topics." },
    ],
    related: ["/ai-tutor", "/ai-flashcards", "/forksai-vs-quizlet", "/forksai-vs-anki", "/learn", "/best-ai-flashcard-generators", "/answers/which-ai-tool-teaches-a-whole-pdf", "/compare"],
    cta: { title: "Have your PDF taught.", line: "Upload a chapter and Miso teaches the first section. The first minute is free.", button: "Try the AI tutor free", path: "/tutor" },
  },

  "/forksai-vs-anki": {
    path: "/forksai-vs-anki",
    other: "Anki",
    crumb: "FORKSAI vs Anki",
    parents: [{ name: "Compare", href: "/compare" }],
    title: "FORKSAI vs Anki (2026): Anki Alternative With AI, Compared Fairly | FORKSAI",
    description: "FORKSAI vs Anki: both schedule cards with FSRS. Anki is free, open source and endlessly customisable; FORKSAI writes the cards from your PDFs and teaches them. Who should pick which.",
    kicker: "Comparison · Anki alternative",
    h1: "FORKSAI vs Anki",
    lead: "Anki is the gold standard for spaced repetition, free and open source. FORKSAI uses the same FSRS scheduling, and adds the parts Anki leaves to you: writing the cards, understanding the material and practising the exam.",
    updated: COMPARE_CHECKED,
    answer: `Pick **Anki** if you already have good decks (for medicine, the community decks are excellent), want it free and offline, and like to customise everything. Pick **FORKSAI** if writing cards is what stops you: it makes the deck from your PDF, quizzes each card in reviews, and teaches chapters with an AI tutor. Both schedule with FSRS. Anki is free (AnkiMobile on iPhone is $24.99 once); FORKSAI is free or $${Y} a year.`,
    toc: true,
    sections: [
      { id: "glance", h2: "At a glance", blocks: [
        { table: {
          head: ["", "FORKSAI", "Anki"],
          rows: [
            ["Best for", "Making decks from your own material fast, and studying them without setup", "Long-term memorisation with full control, and shared community decks"],
            ["Scheduling", "FSRS-6, fitted to you after about 400 reviews", "FSRS (FSRS-6 since Anki 25.07) or SM-2, with every setting exposed"],
            ["Making cards", "AI writes them from PDFs, slides, photos or a topic; you check and edit", "You write them, or use shared decks and add-ons"],
            ["How a review asks", "Multiple choice, a typed answer marked on meaning, or a fill in the blank, picked per card", "Show the answer and grade yourself; typed answers and cloze if you set up the note type"],
            ["Teaching the material", "Miso, the AI tutor, teaches your PDF section by section", "No"],
            ["Exam practice", "Mock exams from your material, past papers", "No"],
            ["Customisation", "Sensible defaults, a few settings", "Note types, templates, filtered decks, hundreds of add-ons"],
            ["Offline", "Android app reviews offline; web needs internet", "Fully offline on desktop and phones"],
            ["Price", FORKSAI_ROW.price, "Free on desktop, web and Android; AnkiMobile for iPhone $24.99 once (US)"],
          ],
        } },
        { note: HOW },
      ] },
      { id: "anki-better", h2: "Where Anki is the better choice", blocks: [
        "**It is free and open source,** and has been for nearly twenty years. Your data is yours, on your own computer.",
        "**Community decks.** For medicine especially, students share large, carefully maintained decks mapped to board exams. If a deck like that exists for your exam, it is hard to beat.",
        "**Control.** Note types, card templates, filtered decks, scheduling settings and add-ons for almost anything. If you enjoy tuning your system, nothing else comes close.",
        "**Offline everywhere,** with a full iPhone app (paid) and a free Android app.",
      ] },
      { id: "forksai-better", h2: "Where FORKSAI is the better choice", blocks: [
        "**The cards get written.** Most students who give up on Anki give up at card-writing. FORKSAI writes the deck from your lecture PDF or slides in a couple of minutes, with question types and an exam style you choose, and shows every card to check. See [PDF to flashcards](/pdf-to-flashcards).",
        "**Reviews that make you answer.** Instead of showing the answer and trusting your self-grade, FORKSAI asks each card: picked from four while new, typed once known (typos forgiven, meaning checked by AI), or a blank to fill. Your answer suggests the rating. More in [reviews that quiz you](/blog/flashcard-reviews-that-quiz-you).",
        "**Understanding, not only recall.** [Miso](/ai-tutor) teaches the chapter before you memorise it. A card you keep forgetting can be rewritten into smaller cards with a memory hook.",
        "**No setup.** Nothing to install, no add-ons to choose, works in any browser.",
      ] },
      { id: "scheduling", h2: "Is the scheduling the same?", blocks: [
        "Both use FSRS, the open-source scheduler from the open-spaced-repetition project, so the core of when a card comes back is the same research. FORKSAI also fits your intervals to how fast you forget once you have about 400 graded reviews. Anki lets you optimise FSRS's parameters yourself from your review history.",
        "For the background, read [FSRS vs SM-2](/blog/fsrs-vs-sm2).",
      ] },
      { id: "who", h2: "Which should you pick?", blocks: [
        { cards: [
          { title: "Pick Anki if", body: "a good shared deck for your exam already exists, you want everything free and offline, or you enjoy building and tuning your own system." },
          { title: "Pick FORKSAI if", body: "you study from your own lecture material and never have time to write the cards, or you want the chapter taught and an exam to practise as well as reviews." },
          { title: "Use both if", body: "you have Anki decks you trust: [import the .apkg](/flashcards) into FORKSAI for the days you study from a browser, and add decks made from your own lectures." },
        ] },
        "At medical school? [How to choose a flashcard app for medical school](/blog/best-flashcard-app-medical-school) has a one-lecture test to run on Anki and FORKSAI before you commit, and the page [for medical students](/for/medical-students) shows how a lecture becomes a deck.",
      ] },
      { id: "switch", h2: "Bringing Anki decks into FORKSAI", blocks: [
        "Export a deck from Anki as an .apkg file and open it in FORKSAI's Import window; you check the cards before they are saved. The guide is [Anki alternative: moving your decks](/blog/anki-alternative). Going the other way, any FORKSAI deck downloads as a CSV that Anki can import.",
      ] },
    ],
    faqs: [
      { q: "Is FORKSAI better than Anki?", a: "For different students. Anki is better for free, offline, fully customisable study with community decks. FORKSAI is better when you need the cards written from your own material, reviews that quiz you, and an AI tutor to teach the chapter first." },
      { q: "Does FORKSAI use FSRS like Anki?", a: "Yes. FORKSAI schedules every card with FSRS-6, the same open-source algorithm Anki offers, and fits your intervals after about 400 graded reviews." },
      { q: "Can I import Anki decks into FORKSAI?", a: "Yes. Import an .apkg file in the Import window and check the cards before saving. FORKSAI decks also export as CSV for Anki." },
      { q: "Is Anki free?", a: "Anki is free on Windows, Mac, Linux, the web (AnkiWeb) and Android (AnkiDroid). AnkiMobile, the iPhone and iPad app, is a one-time $24.99 in the US." },
      { q: "Can AI make Anki cards?", a: "Anki itself does not write cards. FORKSAI writes them from your PDF or notes and you can export them as a CSV for Anki, or study them in FORKSAI with the same FSRS scheduling." },
    ],
    related: ["/pdf-to-flashcards", "/blog/anki-alternative", "/blog/fsrs-vs-sm2", "/learn", "/forksai-vs-remnote", "/remnote-alternative", "/ai-tools-for-medical-students", "/text-to-flashcards", "/compare"],
    cta: { title: "Skip the card-writing.", line: "Upload one lecture and see the deck FORKSAI writes from it, on the same FSRS schedule.", button: "Make a deck free", path: "/aiflashcard" },
  },

  "/forksai-vs-remnote": {
    path: "/forksai-vs-remnote",
    other: "RemNote",
    crumb: "FORKSAI vs RemNote",
    parents: [{ name: "Compare", href: "/compare" }],
    title: "FORKSAI vs RemNote (2026): Notes App or Study App? | FORKSAI",
    description: "FORKSAI vs RemNote compared: notes that contain flashcards, or material that becomes a deck, a lesson and an exam. Features, free plans, price, and who should pick which.",
    kicker: "Comparison",
    h1: "FORKSAI vs RemNote",
    lead: "RemNote is a notes app where your notes become flashcards. FORKSAI starts from the material you were given, a PDF, slides or a chapter, and turns it into a deck, a lesson and an exam.",
    updated: COMPARE_CHECKED,
    answer: `Pick **RemNote** if you take your own detailed notes and want them linked like a second brain, with flashcards made inside them. Pick **FORKSAI** if you study from lecture PDFs and slides and want them turned into flashcards, taught by an AI tutor and tested with mock exams. RemNote Pro is $96 a year ($216 with AI); FORKSAI Scholar is $${Y} a year. Both have free plans.`,
    toc: true,
    sections: [
      { id: "glance", h2: "At a glance", blocks: [
        { table: {
          head: ["", "FORKSAI", "RemNote"],
          rows: [
            ["Starting point", "The material you were given: PDFs, slides, chapters", "The notes you write"],
            ["Notes", "AI notes in six styles, editable; not a linked knowledge base", "A full outliner with links, references and a knowledge graph"],
            ["Flashcards", "Written by AI from your file, or by hand, or imported", "Made inside your notes with simple markers; AI generation on paid plans"],
            ["Spaced repetition", "FSRS-6; reviews ask multiple choice, typed answers or blanks", "Spaced repetition with FSRS available"],
            ["PDFs", "Kept in your library, studied beside Miso: lessons, summaries, quiz, cards", "Read and annotate PDFs in your notes (3 on the free plan)"],
            ["AI tutor", "Miso teaches each section aloud on a whiteboard", "AI features on the Pro with AI plan"],
            ["Exam practice", "Mock exams from your material, past papers", "Practice from your cards"],
            ["Apps", "Web and Android (beta)", "Web, desktop, iPhone and Android"],
            ["Price", FORKSAI_ROW.price, "Free; Pro $8/month billed yearly ($96); Pro + AI Tutor $18/month billed yearly ($216); a one-time lifetime plan (Dec 2026)"],
          ],
        } },
        { note: HOW },
      ] },
      { id: "remnote-better", h2: "Where RemNote is the better choice", blocks: [
        "**Your own notes, linked.** If you write detailed notes and want them to reference each other across a whole degree, RemNote is a real knowledge base. FORKSAI's notes are study notes for a chapter, not a second brain.",
        "**Cards inside notes.** Making a card while you write is quick and keeps the context next to it.",
        "**Apps everywhere,** including desktop and iPhone.",
      ] },
      { id: "forksai-better", h2: "Where FORKSAI is the better choice", blocks: [
        "**You do not have to write the notes first.** Most courses hand you slides and PDFs. FORKSAI turns them straight into a deck, notes in the style you want, or a lesson. See [study a PDF with AI](/chat-with-pdf).",
        "**Teaching and testing.** [Miso](/ai-tutor) teaches each section of your PDF and checks you followed; mock exams and [past papers](/past-papers) test you in the exam's format.",
        `**Price.** Scholar is $${Y} a year with the AI included; RemNote's AI plan is $216 a year.`,
      ] },
      { id: "who", h2: "Which should you pick?", blocks: [
        { cards: [
          { title: "Pick RemNote if", body: "you write your own notes and want a linked knowledge base that grows across your whole course, with cards made as you write." },
          { title: "Pick FORKSAI if", body: "your course gives you PDFs and slides and you want them turned into flashcards, lessons and exam practice without writing notes first." },
        ] },
        "Looking beyond these two? [Seven RemNote alternatives](/remnote-alternative) compares Anki, Logseq, Obsidian, Mochi, Knowt and Notion as well. For note apps alone, [RemNote vs Notion for studying](/blog/remnote-vs-notion) compares the two most students ask about.",
      ] },
    ],
    faqs: [
      { q: "Is FORKSAI a RemNote alternative?", a: "For studying from PDFs and slides, yes. For building your own linked notes across a degree, RemNote is the better tool." },
      { q: "How much does RemNote cost?", a: `RemNote has a free plan; Pro is $8 a month billed yearly ($96) and Pro + AI Tutor $18 a month billed yearly ($216), as listed in December 2026. FORKSAI Scholar is $${Y} a year.` },
      { q: "Can I move RemNote flashcards to FORKSAI?", a: "Export them from RemNote as text or CSV and bring them in with FORKSAI's Import window, then check the cards before saving." },
    ],
    related: ["/remnote-alternative", "/chat-with-pdf", "/notes", "/forksai-vs-notion", "/blog/remnote-vs-notion", "/flashcards-and-notes-app", "/forksai-vs-anki", "/compare"],
    cta: { title: "Skip writing the notes.", line: "Upload the lecture PDF and get a deck, notes or a lesson from it.", button: "Start free", path: "/" },
  },

  "/forksai-vs-notion": {
    path: "/forksai-vs-notion",
    other: "Notion",
    crumb: "FORKSAI vs Notion",
    parents: [{ name: "Compare", href: "/compare" }],
    title: "FORKSAI vs Notion for Studying (2026) | FORKSAI",
    description: "FORKSAI vs Notion for students: a general workspace against a study app with AI flashcards, spaced repetition and an AI tutor. Where each fits, and the price.",
    kicker: "Comparison · Notion for studying",
    h1: "FORKSAI vs Notion\nfor studying",
    lead: "Notion is a workspace for anything: notes, plans, group projects. FORKSAI does one job: getting your course material into your head before the exam. Many students use both.",
    updated: COMPARE_CHECKED,
    answer: `Use **Notion** to organise your term: notes, timetables, group projects and to-do lists. Use **FORKSAI** to learn and remember the material: AI flashcards from your PDFs, spaced repetition, an AI tutor and mock exams. Notion has no spaced repetition built in. Notion's Plus plan is free for students with a school email; full Notion AI needs its Business plan. FORKSAI is free or $${Y} a year.`,
    toc: true,
    sections: [
      { id: "glance", h2: "At a glance", blocks: [
        { table: {
          head: ["", "FORKSAI", "Notion"],
          rows: [
            ["Job", "Learning and remembering course material", "Organising notes, plans and projects"],
            ["Flashcards and spaced repetition", "Yes: AI decks from your files, FSRS reviews that quiz you", "No built-in flashcards or spaced repetition (toggles and templates only)"],
            ["AI", "Writes decks, notes and mock exams from your files; an AI tutor teaches your PDF", "Notion AI writes and answers in your workspace; a limited trial on Free and Plus, full on Business"],
            ["Collaboration", "Share a deck by link or make it public", "Real-time editing, comments, shared workspaces"],
            ["Price", FORKSAI_ROW.price, "Free; Plus $10/member/month yearly, free for students with a school email; Business $20 with full AI (Dec 2026)"],
          ],
        } },
        { note: HOW },
      ] },
      { id: "notion-better", h2: "Where Notion is the better choice", blocks: [
        "**Everything that is not memorising:** lecture notes you write yourself, a term planner, a group project with shared pages and databases, a reading list. FORKSAI does none of that.",
        "**Working with others** in real time on the same page.",
      ] },
      { id: "forksai-better", h2: "Where FORKSAI is the better choice", blocks: [
        "**Remembering.** Notes you never test yourself on fade within weeks. FORKSAI turns material into cards and brings each one back just before you forget it, asking it as a question each time. See [study modes](/learn).",
        "**Your PDFs, taught.** [Miso](/ai-tutor) teaches a chapter section by section and checks you followed, and mock exams test it.",
      ] },
      { id: "both", h2: "Using them together", blocks: [
        "Keep your notes and plans in Notion. When a topic is done, paste the notes (or upload the lecture PDF) into FORKSAI to make a deck, and let spaced repetition keep it until the exam.",
        "Choosing a notes app as well? [RemNote vs Notion for studying](/blog/remnote-vs-notion) compares the two, and [the RemNote alternatives](/remnote-alternative) covers the notes apps that do schedule reviews.",
      ] },
    ],
    faqs: [
      { q: "Can Notion do spaced repetition?", a: "Not by itself. There are templates that imitate it, but Notion does not schedule reviews. FORKSAI, Anki and RemNote do." },
      { q: "Is Notion free for students?", a: "Notion's Plus plan is free for one person with an eligible school email. Full Notion AI is on its Business plan; Free and Plus include a limited trial." },
      { q: "Can I make flashcards from Notion notes?", a: "Yes. Copy the notes, or export the page as a PDF, and give it to FORKSAI's AI flashcard generator." },
    ],
    related: ["/ai-flashcards", "/learn", "/forksai-vs-remnote", "/blog/remnote-vs-notion", "/flashcards-and-notes-app", "/notes", "/compare"],
    cta: { title: "Your notes, remembered.", line: "Paste a page of notes and get a deck that keeps it until the exam.", button: "Make a deck free", path: "/aiflashcard" },
  },
};

export const COMPARISON_PATHS = Object.keys(COMPARISONS);
export { PRICE_LINE };

// Two comparison pages with their own searches: "RemNote alternatives" (a
// list, so it names the other options honestly) and "flashcards and notes in
// one app" (an explainer). Same shape as COMPARISONS.
export const ALTERNATIVE_PAGES = {
  "/quizlet-alternative": {
    path: "/quizlet-alternative",
    crumb: "Quizlet alternatives",
    parents: [{ name: "Compare", href: "/compare" }],
    title: "Best Quizlet Alternatives (2026): 8 Free and AI Picks | FORKSAI",
    description: "Eight Quizlet alternatives compared on AI flashcards from your files, spaced repetition, free plans and price: where each beats Quizlet, and when to stay.",
    kicker: "Comparison · Quizlet alternatives",
    h1: "The best Quizlet alternatives,\nhonestly compared",
    lead: "Most people don't leave Quizlet because it's bad. They leave because Learn ran out on the free plan, because nobody has made a set for their course, or because typing cards is eating the time meant for revising. Each of those points to a different app.",
    published: "2026-07-18",
    updated: QUIZLET_CHECKED,
    byline: "By the FORKSAI team",
    answer: "If you study from your own lecture PDFs and slides, **FORKSAI** writes the deck for you, teaches the chapter and tests you. For a free Quizlet look-alike with Learn mode and one-click import, **Knowt**. For free, serious spaced repetition you control, **Anki**. For notes that turn into cards, **RemNote**. For game-like AI flashcards on an iPhone, **Gizmo**. For ready-made expert decks, **Brainscape**. For free questions and quizzes about your own sources, **NotebookLM**. And if you mostly study sets other people made, Quizlet's free plan may still be the right answer.",
    toc: true,
    sections: [
      { id: "why", h2: "Why people look for a Quizlet alternative", blocks: [
        [
          "**The free plan got smaller.** Flashcards and Match are still free, but Learn and practice tests are limited on the free plan, and the full versions sit behind Quizlet Plus.",
          "**Nobody has made your set.** Quizlet's library is unbeatable for popular courses. For a lecturer's own slides, an upper-year module or a specific exam board, the set usually doesn't exist, so you're back to typing.",
          "**Typing cards takes the evening.** Turning a 40-page PDF into fifty good cards takes hours that could have gone on the reviewing itself.",
          "**Flipping isn't the same as recalling.** Learn adapts to what you miss, but it isn't a long-term spaced repetition schedule that brings each card back just before you'd forget it.",
        ],
        { note: `Quizlet's plans and limits are from its US website, read in November 2026; the other tools' prices were read in ${QUIZLET_CHECKED_MONTH} from their own sites or app store listings. Prices in apps and other countries can differ.` },
      ] },
      { id: "glance", h2: "The eight alternatives at a glance", blocks: [
        { table: {
          head: ["", "Best for", "AI cards from your files", "Spaced repetition", "Free plan", "Paid from"],
          rows: [
            ["FORKSAI", "Studying your own PDFs and slides for an exam", "Yes: PDF, Word, PowerPoint, photos, web pages", "FSRS-6, quizzes every card", "One AI deck a week (20 cards); reviews unlimited", `$${Y}/year`],
            ["Knowt", "A free Quizlet look-alike", "Yes; larger AI tools on Ultra", "Yes", "Flashcards, Learn mode, Quizlet import", "$95.99/year"],
            ["Anki", "Free, hand-made decks with full control", "No (add-ons can help)", "FSRS or SM-2", "Everything, on desktop, web and Android", "$24.99 once (iPhone)"],
            ["RemNote", "Notes that become flashcards", "On the AI plan; 5 generations free", "Yes, FSRS available", "Unlimited notes and cards", "$96/year"],
            ["Gizmo", "Game-like study on a phone", "Yes, including YouTube", "Yes, gamified", "With limits", "Not listed on its site"],
            ["Brainscape", "Ready-made expert decks", "Yes", "Confidence-based, 1 to 5", "Make and study your own text cards", "$95.99/year"],
            ["NotebookLM", "Asking questions of your own sources", "Flashcard and quiz sets", "No schedule", "Yes, with limits", "Google AI plans"],
            ["Quizlet (free)", "Other people's sets, games, classes", "Limited on free", "Learn mode, limited", "Flashcards, Match, some Learn", "$35.99/year (Plus)"],
          ],
        } },
        { note: HOW },
      ] },
      { id: "list", h2: "Each alternative in more detail", blocks: [
        { h3: "1. FORKSAI: the deck is written for you" },
        "FORKSAI starts from the material your course actually gives you. Upload a lecture PDF, a slide deck or photos of your notes, and it writes a deck that you read and edit before you study it. If the chapter hasn't clicked yet, [Miso, the AI tutor](/ai-tutor), teaches it section by section, aloud, on a whiteboard, and asks a question to check you followed. Every review asks the card as a question: picked from four while it's new, typed once you know it, or a blank to fill. We make FORKSAI, so weigh this entry with that in mind. The side by side is in [FORKSAI vs Quizlet](/forksai-vs-quizlet).",
        [
          "**Better than Quizlet at:** turning your own material into a deck in minutes, teaching it, and testing you with mock exams written from the same PDF and official [past papers](/past-papers).",
          "**Not as good at:** ready-made sets, games and classes. FORKSAI's public deck library is far smaller, there are no teacher tools, and there's no iPhone app yet (it works in Safari).",
          `**Price:** free plan with one AI deck a week and unlimited reviews; Scholar is $${Y} a year.`,
        ],
        { h3: "2. Knowt: the closest free look-alike" },
        "Knowt feels the most like Quizlet: sets, a Learn mode, practice tests and a one-click import of Quizlet sets. Its free plan keeps the study modes that Quizlet now limits, which is why it comes up first in most student threads.",
        [
          "**Better than Quizlet at:** what you get free. Learn mode and spaced repetition aren't capped after a few rounds, and moving your sets over is one step.",
          "**Not as good at:** depth of AI. Summaries of PDFs, videos and slides, the lecture recorder and the AI voice tutor are on Knowt Ultra, and its library is smaller than Quizlet's.",
          `**Price:** free; Ultra is $95.99 a year or $24.99 a month (knowt.com, ${QUIZLET_CHECKED_MONTH}).`,
        ],
        { h3: "3. Anki: free spaced repetition, if you'll set it up" },
        "Anki is the standard for long-term memorising, and the reason medical students can hold years of material. It's free, open source and offline, with FSRS scheduling, add-ons for almost anything and huge shared decks. See [FORKSAI vs Anki](/forksai-vs-anki).",
        [
          "**Better than Quizlet at:** remembering things for months. Its scheduler is far stronger than Learn, and it costs nothing on desktop, the web and Android.",
          "**Not as good at:** getting started. You write every card yourself or find a shared deck, the interface takes learning, and bringing Quizlet sets across means exporting them as text first.",
          "**Price:** free; AnkiMobile for iPhone and iPad is a one-time $24.99 in the US.",
        ],
        { h3: "4. RemNote: notes that turn into cards" },
        "RemNote is a notes app first. You write structured notes, mark lines as flashcards, and they go on a spaced repetition schedule beside their context. It also annotates PDFs. If you take good notes anyway, this is the most elegant way to make them testable. There is a full list in [RemNote alternatives](/remnote-alternative).",
        [
          "**Better than Quizlet at:** keeping cards and notes together, and real spaced repetition with FSRS.",
          "**Not as good at:** quick study. There's no public library to search, and the deck is only as complete as your notes. AI card generation is five uses on the free plan.",
          "**Price:** free; Pro is $96 a year, and Pro + AI Tutor $216 a year.",
        ],
        { h3: "5. Gizmo: game-like AI flashcards on your phone" },
        "Gizmo turns PDFs, notes, slides and YouTube videos into flashcards and quizzes, wrapped in a game-like app with streaks and leaderboards. It imports Quizlet and Anki decks. See [FORKSAI vs Gizmo](/forksai-vs-gizmo).",
        [
          "**Better than Quizlet at:** AI cards from YouTube lectures, and a playful push to open the app every day.",
          "**Not as good at:** clear limits. Gizmo doesn't publish its prices or free-plan limits on its website, and reviewers describe lives that run out on wrong answers.",
          "**Price:** not listed on gizmo.ai; its US App Store listing shows Gizmo Unlimited purchases from $6.99 to $154.99.",
        ],
        { h3: "6. Brainscape: expert-made decks" },
        "Brainscape's strength is its catalogue of decks written by subject experts, for languages, school exams and professional certifications. Its review asks you to rate your confidence from 1 to 5 after each card, and uses that to decide when it comes back. It can also make cards from notes and PDFs.",
        [
          "**Better than Quizlet at:** curated material for certifications and exams, where a stranger's set could be wrong.",
          "**Not as good at:** a free plan. You can make and study your own text cards free, but the full library, image cards and most extras need Pro.",
          `**Price:** Pro is $19.99 a month, $59.99 for six months or $95.99 a year (US App Store, ${QUIZLET_CHECKED_MONTH}).`,
        ],
        { h3: "7. NotebookLM: questions about your own sources" },
        "Google's NotebookLM, which Google started calling Gemini Notebook in July 2026, reads the sources you upload and answers questions with citations to the passage. It also makes study guides, audio overviews, flashcards and quizzes from them. It isn't a flashcard app, but it's a strong free way to understand a chapter.",
        [
          "**Better than Quizlet at:** explaining your own material, with every answer pointing back to where it came from.",
          "**Not as good at:** remembering. It makes a set of cards when you ask, but keeps no review schedule, so nothing brings a card back next week.",
          "**Price:** free with a Google account, with usage limits; higher limits come with Google's AI plans.",
        ],
        { h3: "8. Staying on Quizlet's free plan" },
        "Sometimes the best alternative is the one you have. If your teacher runs a Quizlet class, you learn vocabulary or popular school content that already has good sets, or you mostly play Match before a quiz, the free plan still covers a lot.",
        [
          "**Still the best at:** the library, games, classes and polished apps on every platform.",
          "**Where it runs short:** Learn rounds and practice tests are limited, there are ads, and AI from your own files is limited on free.",
          "**Price:** free; Plus is $35.99 a year or $7.99 a month, Plus Unlimited $44.99 a year.",
        ],
      ] },
      { id: "pick", h2: "How to choose", blocks: [
        { cards: [
          { title: "You study from your own lecture material", href: "/pdf-to-flashcards", body: "FORKSAI. Upload the PDF or slides, check the deck it writes, and have the chapter taught when it hasn't clicked." },
          { title: "You want Quizlet, but free", body: "Knowt. The study modes you're used to, and your sets come across in one step." },
          { title: "You want to remember it for years", href: "/forksai-vs-anki", body: "Anki, if you'll write the cards. FORKSAI, if you'd rather check cards than type them. Both use FSRS." },
          { title: "You take careful notes already", href: "/remnote-alternative", body: "RemNote. Your notes become the deck." },
          { title: "You study on an iPhone and like games", href: "/forksai-vs-gizmo", body: "Gizmo." },
          { title: "You're preparing for a certification", body: "Brainscape, for decks experts have already checked." },
        ] },
        "Whichever you choose, check AI-written cards against your own material before you trust them. Every one of these tools can be wrong about a number or a name, and the exam marks your course's version of the facts.",
      ] },
      { id: "move", h2: "Moving your Quizlet sets", blocks: [
        "You don't have to start again. Every app on this list except NotebookLM can take your Quizlet sets in some form.",
        [
          "**Get the cards out of Quizlet.** On the Quizlet website, open a set you made and use Export to copy the terms and definitions as text. If Export isn't offered for a set, copy the terms from the set page instead.",
          "**Into FORKSAI:** paste the text into the Import window on the [flashcards page](/flashcards). You see every card before it's saved, and the deck goes straight onto spaced repetition beside the decks FORKSAI writes from your notes.",
          "**Into Knowt or Gizmo:** both import Quizlet sets directly.",
          "**Into Anki:** save the text as a file and use File, Import, with tab between term and definition.",
        ],
        "Or skip the old set entirely: upload the PDF you made it from, and let FORKSAI write a fresh deck from the source.",
      ] },
    ],
    faqs: [
      { q: "What is the best Quizlet alternative?", a: "It depends on why you're leaving. For AI flashcards written from your own PDFs and slides, plus an AI tutor and mock exams, FORKSAI. For a free app that works like Quizlet, Knowt. For free, long-term spaced repetition, Anki." },
      { q: "Is there a free Quizlet alternative?", a: "Yes. Anki is free on desktop, the web and Android. Knowt's free plan includes Learn mode and Quizlet import. FORKSAI, RemNote, Gizmo and Brainscape all have free plans with paid upgrades, and NotebookLM is free with limits." },
      { q: "Which Quizlet alternative makes flashcards from a PDF?", a: "FORKSAI, Gizmo, Knowt, Brainscape and RemNote's AI plan all write cards from files. FORKSAI also reads Word, PowerPoint and photos of handwritten notes, and shows every card to check before you study it." },
      { q: "Is Knowt better than Quizlet?", a: "For a free plan, often yes: Knowt doesn't cap Learn mode after a few rounds, and it imports Quizlet sets. Quizlet still has the bigger library, games and classes." },
      { q: "Can I import my Quizlet sets?", a: "Yes. Export a set you made as text on the Quizlet website and paste it into FORKSAI's Import window, or use Knowt's or Gizmo's direct import. Anki takes the same text as a file." },
      { q: "Which Quizlet alternative is best for medical students?", a: "Anki, with a shared deck that fits your curriculum, is the long-standing choice. If your lectures don't match a shared deck, FORKSAI writes decks from your own lecture PDFs with the same FSRS scheduling." },
      { q: "Does any Quizlet alternative have an AI tutor?", a: "FORKSAI's Miso teaches a PDF section by section, aloud, and checks you followed. Knowt Ultra has an AI voice tutor, Gizmo has a tutor you chat with, and NotebookLM answers questions about your sources." },
      { q: "Is FORKSAI cheaper than Quizlet?", a: `FORKSAI Scholar is $${Y} a year. Quizlet Plus is $35.99 a year and Plus Unlimited $44.99 (US, November 2026). Both have a free plan.` },
    ],
    related: ["/forksai-vs-quizlet", "/remnote-alternative", "/forksai-vs-anki", "/forksai-vs-gizmo", "/best-ai-flashcard-generators", "/best-ai-study-tools", "/pdf-to-flashcards", "/compare"],
    cta: { title: "Bring the PDF, not a set.", line: "Upload the lecture you're studying and check the deck FORKSAI writes from it. The first one this week is free.", button: "Make a deck free", path: "/aiflashcard" },
  },

  "/remnote-alternative": {
    path: "/remnote-alternative",
    crumb: "RemNote alternatives",
    parents: [{ name: "Compare", href: "/compare" }],
    title: "Best RemNote Alternatives (2026): 7 Free and AI Picks | FORKSAI",
    description: "Seven RemNote alternatives compared on notes, AI flashcards, spaced repetition and price, with where each one beats RemNote and when to stay put.",
    kicker: "Comparison · RemNote alternatives",
    h1: "The best RemNote alternatives,\nhonestly compared",
    lead: "People leave RemNote for one of a few reasons: the notes system is more structure than they want to keep up, the cards still take an evening to write, or the AI plan costs more than they want to pay. The right alternative depends on which one is yours.",
    published: "2026-08-17",
    updated: REMNOTE_CHECKED,
    byline: "By the FORKSAI team",
    answer: "If writing cards is the problem, **FORKSAI** writes the deck from your PDFs and slides and teaches them with an AI tutor. For free, hand-made cards with full control, **Anki**. For linked notes with cards inside them, free and on your own computer, **Logseq** or **Obsidian**. For a small, fast card app, **Mochi**. For a free study app with some AI, **Knowt**. For notes and plans without flashcards, **Notion**. And if you use RemNote's linked notes every day, staying is often the right call.",
    toc: true,
    sections: [
      { id: "why", h2: "Why people look for a RemNote alternative", blocks: [
        [
          "**The notes system is more than you need.** RemNote is an outliner, a knowledge base and a flashcard app in one. If you only wanted the flashcards, that is a lot of structure to keep tidy.",
          "**The cards still have to be written.** RemNote makes cards from your notes, so the deck is only as complete as your notes. The free plan includes five AI card generations from text, PDFs or slides; the rest is on the paid plans.",
          "**The price of the AI.** Pro is $8 a month billed yearly ($96). Pro + AI Tutor is $18 a month billed yearly ($216).",
          "**You want your files on your own computer.** RemNote exports to Markdown and other formats, but its Anki export carries flashcards only. People who want plain files they own outright tend to move to Logseq or Obsidian.",
        ],
        { note: `RemNote's plans and limits are from its pricing page, read on ${REMNOTE_CHECKED_TEXT}.` },
      ] },
      { id: "list", h2: "The seven alternatives", blocks: [
        { h3: "1. FORKSAI: writes the cards for you" },
        "FORKSAI starts from the material your course gives you. Upload a lecture PDF, slides or a photo of your notes and it writes a deck you check before studying, notes in six styles, and a lesson from [Miso, the AI tutor](/ai-tutor), who teaches each section on a whiteboard. Reviews run on FSRS-6 and ask each card as a question: multiple choice, a typed answer or a blank. We make FORKSAI, so weigh this entry with that in mind.",
        [
          "**Better than RemNote at:** getting from a lecture PDF to a deck and a lesson without writing notes first, and testing you with mock exams and [past papers](/past-papers).",
          "**Not as good at:** linked notes. FORKSAI's notes are study notes for a chapter, not a knowledge base that grows across your degree. It runs on the web and Android (beta), with no desktop or iPhone app yet.",
          `**Price:** free plan with one AI deck a week; Scholar is $${Y} a year.`,
        ],
        { h3: "2. Anki: free, with full control" },
        "The standard for spaced repetition, and still what most medical students use. Anki is free, open source and works offline, with add-ons for almost anything and large shared decks. See [FORKSAI vs Anki](/forksai-vs-anki).",
        [
          "**Better than RemNote at:** control over card templates and scheduling (FSRS or SM-2), shared decks, and it costs nothing on desktop, the web and Android.",
          "**Not as good at:** anything beyond cards. There are no notes and no AI; you write every card or use someone else's deck, and the interface takes some learning.",
          "**Price:** free; AnkiMobile for iPhone and iPad is a one-time $24.99 in the US.",
        ],
        { h3: "3. Logseq: RemNote-style notes, free" },
        "The closest thing to RemNote's notes without paying. Logseq is an open-source outliner that keeps your notes on your own computer, links them with backlinks, and turns any block tagged as a card into a flashcard.",
        [
          "**Better than RemNote at:** price and ownership. It is free and open source, and your notes are files you keep.",
          "**Not as good at:** studying. Review is plainer than RemNote's, nothing writes cards for you, and its own sync and phone apps were still catching up with the desktop app in 2026.",
          "**Price:** free.",
        ],
        { h3: "4. Obsidian: notes you own" },
        "Markdown notes in a folder on your computer, linked into a graph. Flashcards come from a community plugin that reads cards out of your notes and schedules them.",
        [
          "**Better than RemNote at:** keeping your notes as plain files that will outlive any app, with a very large plugin library.",
          "**Not as good at:** flashcards out of the box. Spaced repetition is a plugin you set up and keep working yourself, and there is no AI writing cards unless you add more plugins.",
          `**Price:** free, including for work; Sync is $4 a month billed yearly (Obsidian's pricing page, ${REMNOTE_CHECKED_MONTH}).`,
        ],
        { h3: "5. Mochi: a smaller, faster card app" },
        "Mochi does less than RemNote: cards and short notes written in Markdown, spaced repetition, and offline use with no account needed on the free plan. If RemNote felt like too much software, this is the opposite end.",
        [
          "**Better than RemNote at:** speed and simplicity.",
          "**Not as good at:** notes and PDFs. There is no linked knowledge base or PDF workspace, and sync between devices and the larger AI allowance need Pro.",
          `**Price:** free; Pro is $5 a month billed yearly (Mochi's pricing page, ${REMNOTE_CHECKED_MONTH}).`,
        ],
        { h3: "6. Knowt: a free study app with some AI" },
        "Knowt is free for notes and flashcards, with some AI help each month and a Quizlet import through its browser extension. Its paid plan adds AI summaries of PDFs, videos, slides and lectures, and an AI voice tutor. It leans towards US school exams such as AP and SAT.",
        [
          "**Better than RemNote at:** a generous free plan, and bringing Quizlet sets across.",
          "**Not as good at:** linked notes, and you get less control over spaced repetition than in RemNote or Anki.",
          `**Price:** free; Ultra is $95.99 a year or $24.99 a month (Knowt's plans page, ${REMNOTE_CHECKED_MONTH}).`,
        ],
        { h3: "7. Notion: notes and plans, no flashcards" },
        "A workspace for notes, timetables and group projects. It is not a flashcard app: there is no spaced repetition built in, so it suits writing notes rather than remembering them. See [FORKSAI vs Notion](/forksai-vs-notion).",
        [
          "**Better than RemNote at:** organising a whole term and working with other people in real time.",
          "**Not as good at:** revising. There are no flashcards or review schedule, so most students pair it with a flashcard app.",
          "**Price:** free; Plus is free for students with an eligible school email.",
        ],
        { note: HOW },
      ] },
      { id: "table", h2: "Side by side", blocks: [
        { table: {
          head: ["", "Writes cards for you", "Linked notes", "Spaced repetition", "Price"],
          rows: [
            ["FORKSAI", "Yes, from your PDFs, slides and notes", "No", "FSRS-6, asks each card as a question", `Free; $${Y}/year`],
            ["RemNote", "Five AI generations free, more on paid plans", "Yes", "Yes, FSRS available", "Free; $96/year; $216/year with AI"],
            ["Anki", "No", "No", "FSRS or SM-2", "Free; iPhone $24.99 once"],
            ["Logseq", "No", "Yes", "Built in, simpler", "Free"],
            ["Obsidian", "Only through plugins", "Yes", "Through a community plugin", "Free; Sync $4/month yearly"],
            ["Mochi", "Small AI allowance, more on Pro", "No", "Built in", "Free; Pro $5/month yearly"],
            ["Knowt", "Some AI free, more on Ultra", "No", "Built in", "Free; Ultra $95.99/year"],
            ["Notion", "Notion AI can draft", "Yes (pages and links)", "No", "Free; Plus free for students"],
          ],
        } },
      ] },
      { id: "ai", h2: "RemNote alternatives with AI", blocks: [
        "A lot of people now look for a RemNote alternative with AI. The tools above use it in three different ways, and they are not equal for studying.",
        [
          "**AI that writes the deck from your material:** FORKSAI. You upload the file, it writes the cards, and you check them before they go into your reviews. RemNote does this too, in full on its AI plan.",
          "**AI as a helper inside a notes or card app:** Mochi, Knowt and Notion AI draft, translate or summarise, with monthly limits on their free plans.",
          "**No AI built in:** Anki, Logseq and Obsidian, where add-ons and plugins fill the gap if you set them up.",
        ],
        "Whichever you pick, read the cards an AI writes before you study them. A wrong card learned well is worse than no card at all.",
      ] },
      { id: "linked", h2: "Logseq, Obsidian or RemNote for linked notes", blocks: [
        "If linked notes are why you chose RemNote, the real choice is between these three. RemNote is the most finished for studying: cards are made in the note, the review is polished, and it has apps on desktop, iPhone and Android. Logseq is the nearest free match, with the same outliner feel and cards from tagged blocks, but plainer review and less mature phone apps. Obsidian gives you the most ownership, plain Markdown files, at the cost of building the flashcard side yourself from plugins.",
      ] },
      { id: "stay", h2: "When to stay with RemNote", blocks: [
        "Stay if you write detailed notes for every lecture, use the links between them, and make cards as you write. Nothing on this list does all three as well in one place. Switching also costs you a term of habits, so the reason to move should be a real one: the price, the hours spent writing cards, or wanting your files on your own computer.",
        "For the two side by side, read [FORKSAI vs RemNote](/forksai-vs-remnote).",
      ] },
      { id: "move", h2: "Moving your cards out of RemNote", blocks: [
        "RemNote exports a document as Markdown, HTML, OPML, plain text, its own complete format, or an Anki format. The Anki export carries flashcards only and skips lines that are not cards, so export Markdown as well if you want to keep the notes.",
        [
          "**To Anki:** use the Anki export.",
          "**To Logseq or Obsidian:** export Markdown and open the folder.",
          "**To FORKSAI:** export the cards as text, or as an Anki file, and bring them in with the Import window. Check the cards before saving.",
        ],
        "Your review history may not come across, so expect a few weeks of extra reviews while the new app learns your cards.",
      ] },
      { id: "pick", h2: "How to choose", blocks: [
        "Ask where your study time goes. If it goes into writing and linking notes, and you like that, stay with a notes-first tool: RemNote, Logseq or Obsidian. If it goes into turning lecture material into something you can revise, let a tool do that step: FORKSAI writes the deck and the notes from the file, and [teaches the PDF](/ai-tutor) when a chapter has not clicked.",
        "Try FORKSAI with a chapter you were going to revise anyway. If the deck is not better than the one you would have typed, you have lost a few minutes.",
        "For one comparison at a time: [FORKSAI vs RemNote](/forksai-vs-remnote) is the head to head, and if Notion is the other app on your list, [FORKSAI vs Notion](/forksai-vs-notion) and [RemNote vs Notion for studying](/blog/remnote-vs-notion) go through it.",
      ] },
    ],
    faqs: [
      { q: "What is the best RemNote alternative?", a: "It depends on why you are leaving. For AI-written flashcards from your PDFs and an AI tutor, FORKSAI. For free, hand-made flashcards, Anki. For free linked notes with flashcards, Logseq or Obsidian. For a simpler card app, Mochi." },
      { q: "Is there a free RemNote alternative?", a: "Anki, Logseq and Obsidian are free. Mochi, Knowt, Notion and FORKSAI have free plans with paid upgrades, as RemNote does." },
      { q: "Which RemNote alternative has AI?", a: "FORKSAI writes flashcards from PDFs, slides, photos of notes or a topic, and shows every card to check before you study it; its free plan makes one AI deck a week. Knowt and Mochi include smaller AI allowances, and Notion AI is limited on Notion's free plan." },
      { q: "Is RemNote better than Anki?", a: "For notes, yes: Anki has none. For flashcards alone, many students prefer Anki for its control, shared decks and price. RemNote suits people who want notes and cards in one place; Anki suits people who only want the cards." },
      { q: "Is Logseq a good RemNote alternative?", a: "Yes, if you want RemNote-style linked notes for free and on your own computer. Its flashcard review is simpler, its phone apps are less mature, and nothing writes cards for you." },
      { q: "Is Obsidian a good RemNote alternative?", a: "For notes, yes, and they stay as plain files you own. For flashcards it needs a community plugin that you set up yourself." },
      { q: "Can I export my flashcards from RemNote?", a: "Yes. RemNote exports to Markdown, HTML, OPML, text and an Anki format; the Anki export includes flashcards only. FORKSAI's Import window takes the text or Anki file, and you check the cards before saving." },
      { q: "How much does RemNote cost?", a: `RemNote has a free plan. Pro is $8 a month billed yearly ($96), and Pro + AI Tutor is $18 a month billed yearly ($216), from RemNote's pricing page on ${REMNOTE_CHECKED_TEXT}.` },
    ],
    related: ["/forksai-vs-remnote", "/forksai-vs-anki", "/forksai-vs-notion", "/blog/remnote-vs-notion", "/pdf-to-flashcards", "/flashcards-and-notes-app", "/blog/fsrs-vs-sm2", "/compare"],
    cta: { title: "Let the deck write itself.", line: "Upload a chapter and check the deck FORKSAI writes from it. Free to try.", button: "Make a deck free", path: "/aiflashcard" },
  },

  "/flashcards-and-notes-app": {
    path: "/flashcards-and-notes-app",
    crumb: "Flashcards and notes in one app",
    parents: [{ name: "Compare", href: "/compare" }],
    title: "Flashcards and Notes in One App: What It Really Means | FORKSAI",
    description: "Every study app says it joins notes and flashcards. There are two real designs behind that: notes that contain cards, and material that becomes both. Which suits you, and how FORKSAI does it.",
    kicker: "Explainer",
    h1: "Flashcards and notes\nin one app",
    lead: "Every study app claims it. There are really two designs behind the phrase, they suit different students, and picking the wrong one is how people end up with a beautiful notes system and an empty deck.",
    updated: COMPARE_CHECKED,
    answer: "Design one: **notes that contain flashcards** (RemNote, Logseq, Obsidian with a plugin). You write notes and mark lines as cards. Design two: **material that becomes both** (FORKSAI). You give it the lecture PDF or slides and it writes the notes and the deck from the same file, into one library. Pick the first if you love writing notes, the second if you would rather spend the time revising.",
    sections: [
      { id: "two", h2: "The two designs", blocks: [
        { h3: "Notes that contain flashcards" },
        "You write your notes, and a marker turns a line into a card: the question on one side, the answer on the other, kept next to its context. It is elegant, and it means the deck is only as complete as your notes. If you fall behind on notes, you fall behind on cards.",
        { h3: "Material that becomes both" },
        "You give the app the material you were handed, and it writes study notes in the style you want and a deck of flashcards from the same file. Both land in one library, in the same folders. This is how [FORKSAI](/chat-with-pdf) works: a file uploaded once can become [notes](/notes), [flashcards](/ai-flashcards) or a lesson from [Miso, the AI tutor](/ai-tutor), without uploading it again.",
      ] },
      { id: "forksai", h2: "How FORKSAI joins them", blocks: [
        [
          "One library for decks, notes, files, tutor lessons and mock exams, with folders, tags and search.",
          "Notes in six styles (structured, Cornell, narrative, outline, revision sheet, questions and answers), editable, and one tap turns them into a deck.",
          "Highlight lines in a PDF and make a deck from just your highlights.",
          "Every card goes on FSRS spaced repetition, and each review asks it as a question.",
        ],
      ] },
      { id: "which", h2: "Which design suits you", blocks: [
        { cards: [
          { title: "Notes that contain cards", body: "You enjoy writing notes, you write them for every lecture anyway, and you want them linked across your course. See [RemNote alternatives](/remnote-alternative)." },
          { title: "Material that becomes both", href: "/chat-with-pdf", body: "Your course gives you PDFs and slides, you are short of time, and you would rather check a deck than type one." },
        ] },
      ] },
    ],
    faqs: [
      { q: "Is there an app for both notes and flashcards?", a: "Yes. RemNote, Logseq and Obsidian (with a plugin) let you make cards inside your notes. FORKSAI writes both notes and flashcards from your PDFs, slides or photos and keeps them in one library." },
      { q: "Can I turn my notes into flashcards automatically?", a: "Yes. Paste your notes or upload them to FORKSAI's AI flashcard generator, or press Make flashcards on notes FORKSAI wrote, and the deck is made from exactly those notes." },
    ],
    related: ["/notes", "/ai-flashcards", "/chat-with-pdf", "/remnote-alternative", "/forksai-vs-remnote", "/forksai-vs-notion", "/compare"],
    cta: { title: "One file, notes and a deck.", line: "Upload a lecture and get both, in one library.", button: "Start free", path: "/" },
  },
};

// The hub's order: the "vs" pages, then the lists and explainers.
export const COMPARE_HUB = [
  ...Object.values(COMPARISONS).map((p) => ({ href: p.path, name: p.crumb, line: p.description, updated: p.updated })),
  ...Object.values(ALTERNATIVE_PAGES).map((p) => ({ href: p.path, name: p.crumb, line: p.description, updated: p.updated })),
];
