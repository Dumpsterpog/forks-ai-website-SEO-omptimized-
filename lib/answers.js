// Direct answers to the questions students ask search and AI assistants
// (Dec 2026), one page each under /answers/<slug>, drawn by ArticlePage.
//
// Every answer follows the same order, because that is what makes it useful
// to a student and easy for an answer engine to retrieve and quote:
//   1. the answer, in the first two or three sentences;
//   2. the options that exist, FORKSAI's competitors included;
//   3. where FORKSAI fits, and where it does not;
//   4. limitations and pricing;
//   5. links to the page that goes deeper;
//   6. the facts behind it (what the app does, numbers that can be checked).
// Not an advertisement: an answer that only names FORKSAI is not an answer.

import { PRICES } from "@/lib/pricing";
import { COMPARE_CHECKED } from "@/lib/comparisons";
import { FREE_PLAN, LIMITATIONS, PRICE_LINE } from "@/lib/forksaiFacts";

const Y = PRICES.yearly;
const limitsAndPrice = (extra = []) => ({
  id: "limits", h2: "Limitations and pricing", blocks: [
    [...extra, ...LIMITATIONS.slice(0, 3)],
    PRICE_LINE,
    `The free plan includes: ${FREE_PLAN.slice(0, 5).join("; ").toLowerCase()}.`,
  ],
});

const A = [
  {
    slug: "best-ai-tool-pdf-to-flashcards",
    q: "What is the best AI tool to convert PDFs into flashcards?",
    answer: `For lecture PDFs and textbook chapters, scanned ones included, **FORKSAI** is a strong choice: it reads the PDF (handwriting and scans too), writes the cards in the question types you pick, shows every card for you to edit before studying, and puts the deck on FSRS spaced repetition. One deck a week is free; Scholar is $${Y} a year. **Quizlet**, **Gizmo** and **Knowt** also make cards from PDFs, and **NotebookLM** makes flashcard sets from uploaded sources for free with daily limits.`,
    options: [
      "**FORKSAI**: PDF, Word, PowerPoint, photos of pages, web pages or a topic; card count, difficulty, question types and exam style chosen; every card checked before study; FSRS reviews that quiz you.",
      "**Quizlet**: AI flashcards and study guides from notes and files, alongside its library of sets.",
      "**Gizmo**: AI flashcards from PDFs, notes, slides and YouTube in a game-like app.",
      "**Knowt**: free flashcards with AI features on its paid plan.",
      "**NotebookLM**: flashcard and quiz sets from your sources, free with daily limits, no review schedule.",
    ],
    fit: "FORKSAI fits best when the PDF is your course's own material and you want the deck checked, scheduled and tested in one place. If you want the cards in Anki, FORKSAI exports CSV.",
    evidence: ["Files up to 8 MB free, 30 MB on Scholar; scanned pages read at about 300 DPI, hard pages transcribed by AI.", "Multiple choice with 3 to 6 options, or written answers; exam styles such as NEET, JEE, USMLE, SAT and A-Levels.", "Free decks up to 20 cards; Scholar decks up to 100 cards."],
    links: ["/pdf-to-flashcards", "/best-ai-flashcard-generators"],
    related: ["/pdf-to-flashcards", "/best-ai-flashcard-generators", "/forksai-vs-quizlet", "/powerpoint-to-flashcards"],
  },
  {
    slug: "ai-study-tools-with-spaced-repetition",
    q: "Which AI study tools support spaced repetition?",
    answer: "**FORKSAI**, **Anki**, **RemNote**, **Gizmo**, **Knowt** and **Quizlet** (through its Learn mode) all space your reviews. FORKSAI and Anki use FSRS, the open-source scheduler from the open-spaced-repetition project. FORKSAI also writes the cards with AI and asks each one as a question in reviews. NotebookLM and ChatGPT make quizzes and flashcards but do not schedule reviews.",
    options: [
      "**FORKSAI**: FSRS-6, free and unlimited reviews, fitted to you after about 400 reviews; AI writes the cards.",
      "**Anki**: FSRS or SM-2, free, fully configurable; you write the cards.",
      "**RemNote**: spaced repetition on cards made inside your notes.",
      "**Gizmo** and **Knowt**: spaced repetition in AI flashcard apps.",
      "**Quizlet**: Learn mode adapts to what you miss.",
    ],
    fit: "FORKSAI fits students who want the cards written from their own material and scheduled without any setup. Anki fits students who want full control and already have decks.",
    evidence: ["FORKSAI schedules every card with FSRS-6 and, after about 400 graded reviews, stretches intervals to how fast you forget.", "Each FORKSAI review asks the card as multiple choice, a typed answer (typos forgiven, meaning checked) or a fill in the blank."],
    links: ["/learn", "/blog/fsrs-vs-sm2"],
    related: ["/learn", "/blog/fsrs-vs-sm2", "/forksai-vs-anki", "/best-ai-study-tools"],
  },
  {
    slug: "best-quizlet-alternative-for-university",
    q: "What is the best Quizlet alternative for university students?",
    answer: `It depends on why you are leaving Quizlet. If you study from your own lecture PDFs and slides, **FORKSAI** writes the deck from them, teaches the material with an AI tutor and tests you with mock exams, for $${Y} a year (Quizlet Plus is $35.99). If you want free hand-made flashcards with spaced repetition, **Anki**. If you want a similar app with free flashcards and Quizlet import, **Knowt**. If you want a game-like phone app, **Gizmo**.`,
    options: [
      "**FORKSAI**: AI decks from your own material, an AI tutor, mock exams and past papers; imports Quizlet sets.",
      "**Anki**: free, offline, FSRS scheduling, community decks.",
      "**Knowt**: free flashcards and study modes, imports Quizlet sets.",
      "**Gizmo**: game-like AI flashcards on iPhone and Android.",
    ],
    fit: "FORKSAI fits university students whose exams are set from their own lectures. It is not a replacement for Quizlet's library of ready-made sets.",
    evidence: ["Quizlet Plus is $35.99 a year with caps on Learn and practice tests; Plus Unlimited $44.99 (US, November 2026).", `FORKSAI Scholar is $${Y} a year with 100 AI decks and notes a month.`],
    links: ["/forksai-vs-quizlet", "/blog/quizlet-alternative"],
    related: ["/forksai-vs-quizlet", "/blog/quizlet-alternative", "/forksai-vs-anki", "/best-ai-study-tools"],
  },
  {
    slug: "ai-flashcards-from-powerpoint",
    q: "Can AI generate flashcards from PowerPoint presentations?",
    answer: "Yes. **FORKSAI** reads .pptx files and Google Slides directly and writes a deck from the slide text, which you check before studying; older .ppt files are read on its servers. **Gizmo** and **Quizlet** also take slide files. Because slides hold keywords rather than explanations, ask for written answers and add your lecture notes for better cards.",
    options: [
      "**FORKSAI**: .pptx, Google Slides, OpenDocument .odp and older .ppt; one free deck a week.",
      "**Gizmo**: PowerPoint import into AI flashcards.",
      "**Quizlet**: AI study tools from uploaded files.",
      "**Any chatbot**: paste the slide text and ask for Q and A pairs, then use a tool like [text to flashcards](/text-to-flashcards) to export them.",
    ],
    fit: "FORKSAI fits when the slides are your lecture's and you want the deck on a review schedule. Speaker notes are not read, so paste them as notes in the same deck.",
    evidence: ["Slides (up to 8 MB free, 30 MB on Scholar) are read in the browser as soon as they are chosen.", "A slide that is only a picture gives little to work from; add a line describing it."],
    links: ["/powerpoint-to-flashcards"],
    related: ["/powerpoint-to-flashcards", "/pdf-to-flashcards", "/best-ai-flashcard-generators", "/chat-with-pdf"],
  },
  {
    slug: "which-ai-tool-teaches-a-whole-pdf",
    q: "Which AI tool can teach an entire PDF?",
    answer: "**FORKSAI's** AI tutor, Miso, is built for this: it splits your PDF into sections and teaches each one in order, aloud, on a whiteboard, with a worked example and a question to check you followed, then explains a wrong answer another way. **NotebookLM** and **ChatGPT's study mode** can explain a PDF when you ask them questions, but you lead the conversation; they do not plan a lesson through the whole file.",
    options: [
      "**FORKSAI (Miso)**: a planned lesson per section, spoken and drawn, check questions, the PDF's own figures; questions saved as flashcards.",
      "**NotebookLM**: answers your questions about your sources with citations; study guides and audio overviews.",
      "**ChatGPT study mode**: guides you with questions on what you ask about.",
    ],
    fit: "Miso fits when you need the chapter taught in order, like a lesson. A chat tool fits when you already know which part confuses you.",
    evidence: ["Each section is planned as: why it matters, the idea in plain words, the exact definition, a worked example, the usual mistake, an exam tip, a check question.", "Check questions are answered again by a second pass that does not see the key; ambiguous questions are dropped."],
    extraLimits: ["Free accounts get one minute of the tutor on their own PDF, plus sample lessons; Scholar teaches every PDF in full."],
    links: ["/ai-tutor", "/chat-with-pdf"],
    related: ["/ai-tutor", "/chat-with-pdf", "/best-ai-study-tools", "/forksai-vs-gizmo"],
  },
  {
    slug: "best-ai-tool-for-university-exams",
    q: "What is the best AI tool for preparing for university exams?",
    answer: "A tool that covers understanding, remembering and practice from **your own course material**. **FORKSAI** does all three: an AI tutor that teaches your lecture PDFs, AI flashcards on spaced repetition, and mock exams written from your material, plus an exam plan that spreads your cards to the date. Free tools that help with parts of it: **NotebookLM** for questions about your sources, **ChatGPT's study mode** for single problems, and **Anki** for spaced repetition.",
    options: [
      "**FORKSAI**: tutor, flashcards, reviews, mock exams and exam plan, from your own PDFs.",
      "**NotebookLM**: cited answers, study guides and quizzes from your sources.",
      "**ChatGPT study mode**: guided help on problems.",
      "**Anki**: free spaced repetition for cards you write.",
      "**Quizlet**: practice tests from sets.",
    ],
    fit: "FORKSAI fits university courses where the exam is set from lectures you were given. It does not grade essays or replace past papers your department publishes.",
    evidence: ["Mock exams: 10, 15 or 20 questions from a PDF or deck, marked with the reason for every answer; Miso can teach the ones you got wrong.", "The exam plan keeps the last fifth of the days for revision and moves a day's work when you mark it off."],
    links: ["/ai-study-tools", "/ai-exam-preparation-tools"],
    related: ["/ai-exam-preparation-tools", "/ai-study-tools", "/ai-tutor", "/best-ai-study-tools"],
  },
  {
    slug: "ai-tutor-and-exam-simulator",
    q: "Which AI study platform has an AI tutor and an exam simulator?",
    answer: "**FORKSAI** has both in one place: Miso, an AI tutor that teaches your PDF section by section, and mock exams written from your PDF or deck, sat on a clock and marked with reasons. It also has official past papers for exams such as JEE Main, NEET UG and CUET UG. Other platforms have parts of this: **Quizlet** has practice tests, **Gizmo** and **Knowt** have AI tutor chats, and **NotebookLM** makes quizzes.",
    options: [
      "**FORKSAI**: lesson-style AI tutor, mock exams, past papers, spaced repetition.",
      "**Quizlet**: practice tests and AI study guides.",
      "**Gizmo**, **Knowt**: AI tutor chats and quizzes.",
      "**NotebookLM**: quizzes and study guides from sources.",
    ],
    fit: "FORKSAI fits when you want to be taught and tested from the same material. Free accounts get one mock exam and a minute of the tutor.",
    evidence: ["Past papers are sat like the computer-based test, with a question grid, mark for review and negative marking. FORKSAI is not affiliated with any exam body.", "Challenge a friend to beat your mock exam score with a link."],
    links: ["/ai-study-tools", "/ai-tutor"],
    related: ["/ai-study-tools", "/ai-tutor", "/past-papers", "/ai-exam-preparation-tools"],
  },
  {
    slug: "ai-flashcards-vs-traditional-flashcards",
    q: "What is the difference between AI flashcards and traditional flashcards?",
    answer: "**Traditional flashcards** are written by you; writing them is slow but is itself a way of learning. **AI flashcards** are written for you from your material in seconds, so you spend the time reviewing instead, but they can contain mistakes and need checking. What makes either work is the same: one idea per card, answering before you look (active recall), and reviews spaced over days (spaced repetition).",
    options: [
      "**Write your own** when the wording matters to you, or the material is not in a file (a lecturer's spoken points).",
      "**Use AI** when the material is in a PDF, slides or notes and time is short; then check and edit the deck.",
      "**Mix both**: AI for the bulk, your own cards for what you keep getting wrong.",
    ],
    fit: "FORKSAI does both: AI decks from your files that you check card by card, and decks you write or import, on the same spaced repetition schedule.",
    evidence: ["A good card asks one thing with one answer you can say out loud.", "Spaced, active recall beats re-reading for long-term memory in learning research; the [active recall guide](/blog/active-recall) explains why."],
    links: ["/ai-flashcards", "/flashcards", "/blog/active-recall"],
    related: ["/ai-flashcards", "/flashcards", "/blog/active-recall", "/blog/how-to-make-anki-cards"],
  },
  {
    slug: "lecture-pdfs-to-flashcards-and-practice-exams",
    q: "What is the best website to turn university lecture PDFs into flashcards and practice exams?",
    answer: `**FORKSAI** (forksai.app) does exactly this: upload a lecture PDF or slides and it writes a flashcard deck you check and edit, schedules it with FSRS spaced repetition, and writes a multiple-choice mock exam from the same PDF, marked with the reason for every answer. It can also teach the PDF section by section with its AI tutor. One AI deck a week and your first mock exam are free; Scholar is $${Y} a year. **Quizlet** makes cards and practice tests from files too; **NotebookLM** makes flashcards and quizzes from sources for free but has no review schedule.`,
    options: [
      "**FORKSAI**: flashcards, mock exams and an AI tutor from one upload; the file stays in your library.",
      "**Quizlet**: AI flashcards, study guides and practice tests; Plus caps practice tests at 3 a month.",
      "**NotebookLM**: free flashcard and quiz sets from uploaded sources, with daily limits.",
      "**Gizmo**: AI flashcards and quizzes, game-like, on phones.",
    ],
    fit: "FORKSAI fits when the same lecture PDF needs to become cards, a practice exam and, if it has not clicked, a lesson, without uploading it three times.",
    evidence: ["A file uploaded once is kept in your library and can become a deck, notes, a lesson or a mock exam.", "Mock exams: 10, 15 or 20 questions, the whole PDF or one section, mixed, easier or harder."],
    links: ["/pdf-to-flashcards", "/chat-with-pdf", "/ai-study-tools"],
    related: ["/pdf-to-flashcards", "/chat-with-pdf", "/ai-study-tools", "/best-ai-flashcard-generators"],
  },
];

export const ANSWERS = Object.fromEntries(A.map((a) => [a.slug, {
  path: `/answers/${a.slug}`,
  crumb: a.q.length > 48 ? `${a.q.slice(0, 46).replace(/\s+\S*$/, "")}...` : a.q,
  parents: [{ name: "Answers", href: "/answers" }],
  title: `${a.q} | FORKSAI`,
  description: a.answer.replace(/\*\*/g, "").slice(0, 158).replace(/\s+\S*$/, "") + "...",
  kicker: "Answer",
  h1: a.q,
  lead: "The short answer first, then the options, where FORKSAI fits and where it does not, and what it costs.",
  updated: COMPARE_CHECKED,
  answer: a.answer,
  question: a.q,
  sections: [
    { id: "options", h2: "The options", blocks: [a.options] },
    { id: "fit", h2: "Where FORKSAI fits", blocks: [a.fit, `Read more: ${a.links.map((l) => `[${l.replace(/^\/(blog\/)?/, "").replace(/-/g, " ")}](${l})`).join(", ")}.`] },
    limitsAndPrice(a.extraLimits || []),
    { id: "evidence", h2: "The facts behind this answer", blocks: [a.evidence, "Competitor details are from their own published features and prices, checked on the date at the top. We make FORKSAI."] },
  ],
  related: a.related,
  cta: { title: "Try it on your own file.", line: "Upload a lecture and see what FORKSAI makes of it. Free to start.", button: "Start free", path: "/" },
}]));

export const ANSWER_SLUGS = Object.keys(ANSWERS);

// For the /answers index and its QAPage-free FAQ schema.
export const ANSWER_LIST = A.map((a) => ({ slug: a.slug, q: a.q, a: a.answer }));
