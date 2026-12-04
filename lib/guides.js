// The "best X" guides (Dec 2026), drawn by components/site/ArticlePage.jsx.
// Each owns one search: "best AI study tools", "AI flashcard generator",
// "AI tools for medical students", "AI exam preparation tools".
//
// The same rules as lib/comparisons.js: name the other tools fairly, say what
// each is best at and what it costs (with when that was read), no invented
// tests or ratings, and say plainly when another tool fits better. A guide
// that only recommends FORKSAI helps nobody and is not trusted by search or
// answer engines either.

import { PRICES } from "@/lib/pricing";
import { COMPARE_CHECKED } from "@/lib/comparisons";

const Y = PRICES.yearly;
const HOW = "How we put this together: from each tool's own published features and prices, checked on the date above. We make FORKSAI, so it is on the list; the others are here because students use them and they are good at something. Prices are US prices and change, so check before you pay.";

const T = {
  forksai: { title: "FORKSAI", tag: "Your own material", href: "/about", body: `Turns your PDFs, slides, photos of notes or a topic into a deck you check and edit, teaches the PDF with Miso (an AI tutor that explains each section aloud on a whiteboard), writes mock exams from it, and has official past papers for exams like JEE Main and NEET UG. FSRS spaced repetition that quizzes every card, free and unlimited. Free plan: one AI deck a week. Scholar $${Y} a year. Web and Android; no iPhone app yet.` },
  notebooklm: { title: "NotebookLM (Google)", tag: "Free, cited answers", body: "Upload your sources and ask questions; answers cite the passage they came from. Also makes study guides, audio overviews, flashcards and quizzes from your sources. Free with a Google account, with daily limits (about 10 flashcard sets and 10 quizzes a day on the free tier); higher limits with Google's AI plans. No spaced repetition schedule." },
  chatgpt: { title: "ChatGPT study mode", tag: "Free, Socratic", body: "A mode in ChatGPT that guides you with questions instead of handing over answers. Good for working through a problem or a concept you are stuck on. Free on every ChatGPT plan. It does not keep a deck or schedule reviews, and like any chatbot it can be wrong." },
  quizlet: { title: "Quizlet", tag: "Biggest library", href: "/forksai-vs-quizlet", body: "Millions of ready-made sets, games, classes, and AI study guides and practice tests from your notes. Free plan with limited Learn rounds and ads. Plus $35.99 a year (caps on Learn and practice tests); Plus Unlimited $44.99 a year." },
  anki: { title: "Anki", tag: "Free spaced repetition", href: "/forksai-vs-anki", body: "Free, open-source flashcards with FSRS scheduling, offline, endlessly customisable, with large shared decks. You write the cards yourself. Free on desktop, web and Android; iPhone app $24.99 once." },
  gizmo: { title: "Gizmo", tag: "Game-like, mobile", href: "/forksai-vs-gizmo", body: "AI flashcards and quizzes from PDFs, notes, slides and YouTube videos, in a game-like app with spaced repetition and an AI tutor chat. Free plan with limits; prices are not listed on its website (App Store: Gizmo Unlimited from $6.99 to $154.99)." },
  knowt: { title: "Knowt", tag: "Free flashcards", body: "Free flashcards, notes and study modes including Learn and spaced repetition, with Quizlet import. AI summaries, the AI tutor and more on Knowt Ultra, $95.99 a year or $24.99 a month (November 2026)." },
  remnote: { title: "RemNote", tag: "Notes plus cards", href: "/forksai-vs-remnote", body: "A notes app where your notes become flashcards, with spaced repetition and PDF annotation. Free plan; Pro $96 a year; Pro with AI $216 a year." },
};

export const GUIDES = {
  "/best-ai-study-tools": {
    path: "/best-ai-study-tools",
    crumb: "Best AI study tools",
    parents: [{ name: "Compare", href: "/compare" }],
    title: "Best AI Study Tools for University Students (2026), Compared | FORKSAI",
    description: "The best AI study tools for university students in 2026, by what each is best at: FORKSAI, NotebookLM, ChatGPT study mode, Quizlet, Anki, Gizmo, Knowt and RemNote. Free plans and prices.",
    kicker: "Guide · AI study tools",
    h1: "The best AI study tools\nfor university students",
    lead: "No single tool does everything well. The useful question is what you need right now: to understand a chapter, to remember it, or to practise the exam. Here is what each tool is best at.",
    updated: COMPARE_CHECKED,
    answer: "To **understand** your own lecture material, NotebookLM (free, cited answers) or FORKSAI (an AI tutor that teaches your PDF section by section). To **remember** it, a spaced repetition app: Anki if you write your own cards, FORKSAI if you want them written from your PDFs. To **practise the exam**, FORKSAI's mock exams and past papers, or Quizlet's practice tests. ChatGPT's study mode is a good free helper when you are stuck on one problem.",
    toc: true,
    sections: [
      { id: "by-need", h2: "Best tool for each job", blocks: [
        { table: {
          head: ["Job", "Best picks", "Why"],
          rows: [
            ["Understand a chapter", "FORKSAI, NotebookLM", "FORKSAI's Miso teaches the PDF section by section and checks you followed; NotebookLM answers your questions with citations from your sources"],
            ["Get stuck on one problem", "ChatGPT study mode", "Walks you through it with questions; free"],
            ["Turn lectures into flashcards", "FORKSAI, Gizmo, Quizlet, Knowt", "All write cards from your files; FORKSAI shows every card to check first"],
            ["Remember it until the exam", "Anki, FORKSAI, RemNote", "Real spaced repetition schedules; FORKSAI and Anki use FSRS"],
            ["Practise exam questions", "FORKSAI, Quizlet", "Mock exams from your material; FORKSAI has official past papers for exams like JEE Main and NEET UG"],
            ["Find ready-made material", "Quizlet, Anki shared decks", "The biggest libraries of sets made by other students"],
          ],
        } },
      ] },
      { id: "tools", h2: "The tools", blocks: [
        { cards: [T.forksai, T.notebooklm, T.chatgpt, T.quizlet, T.anki, T.gizmo, T.knowt, T.remnote] },
        { note: HOW },
      ] },
      { id: "prices", h2: "Free plans and prices", blocks: [
        { table: {
          head: ["Tool", "Free plan", "Paid from"],
          rows: [
            ["FORKSAI", "One AI deck a week, unlimited reviews, a minute of the AI tutor, past papers", `$${Y}/year`],
            ["NotebookLM", "Yes, with daily limits", "Google AI plans"],
            ["ChatGPT", "Study mode on the free plan", "ChatGPT paid plans"],
            ["Quizlet", "Flashcards and games, limited Learn", "$35.99/year"],
            ["Anki", "Free (desktop, web, Android)", "$24.99 once for iPhone"],
            ["Gizmo", "Yes, with limits", "Not listed on its site"],
            ["Knowt", "Free flashcards and study modes", "$95.99/year"],
            ["RemNote", "Unlimited notes and cards", "$96/year"],
          ],
        } },
      ] },
      { id: "stack", h2: "A simple setup that covers everything", blocks: [
        [
          "**When a topic is new:** have it taught. Miso in [FORKSAI](/ai-tutor), or ask NotebookLM about your sources.",
          "**Once it makes sense:** turn it into flashcards from the same PDF, and review a little every day. Spaced repetition is what stops it fading.",
          "**In the last weeks:** sit mock exams and past papers on the clock, and go back over what you got wrong.",
        ],
        "Whatever you use, check AI output against your own material. Every one of these tools can be wrong, and the exam marks your course's version of the facts.",
      ] },
    ],
    faqs: [
      { q: "What is the best AI study tool for university students?", a: "It depends on the job. For understanding your own PDFs: FORKSAI's AI tutor or NotebookLM. For remembering: a spaced repetition app such as Anki or FORKSAI. For exam practice: FORKSAI's mock exams and past papers. Many students combine two." },
      { q: "Which AI study tools are free?", a: "NotebookLM and ChatGPT's study mode are free with limits, Anki is free on desktop and Android, and FORKSAI, Quizlet, Gizmo, Knowt and RemNote all have free plans." },
      { q: "Which AI study tool has an AI tutor and an exam simulator?", a: "FORKSAI has both: Miso teaches your PDF section by section, and mock exams are written from your PDF or deck and marked with reasons." },
    ],
    related: ["/best-ai-flashcard-generators", "/ai-exam-preparation-tools", "/ai-tools-for-medical-students", "/compare", "/ai-tutor", "/answers"],
    cta: { title: "Try it on your own PDF.", line: "Upload a chapter: have it taught, carded and tested. Free to start.", button: "Start free", path: "/" },
  },

  "/best-ai-flashcard-generators": {
    path: "/best-ai-flashcard-generators",
    crumb: "Best AI flashcard generators",
    parents: [{ name: "Compare", href: "/compare" }],
    title: "Best AI Flashcard Generators (2026): From PDFs, Slides and Notes | FORKSAI",
    description: "The best AI flashcard generators compared: which read PDFs, slides and handwriting, which let you check the cards, which schedule spaced repetition, and what they cost.",
    kicker: "Guide · AI flashcard generator",
    h1: "The best AI\nflashcard generators",
    lead: "An AI flashcard generator is only as good as two things: whether it reads the material you actually have, and whether it lets you check the cards before you trust them. Here is how the main ones compare.",
    updated: COMPARE_CHECKED,
    answer: "For lecture PDFs, slides and photos of notes, with every card shown to check and FSRS spaced repetition built in: **FORKSAI** (one free AI deck a week). For YouTube videos and a game-like phone app: **Gizmo**. For a huge library alongside AI: **Quizlet**. For free flashcards with Quizlet import: **Knowt**. For quick cards inside a research notebook: **NotebookLM**. Anki does not generate cards itself, but takes exports from any of these.",
    toc: true,
    sections: [
      { id: "what-matters", h2: "What matters in an AI flashcard generator", blocks: [
        [
          "**It reads what you have.** Lecture slides, scanned chapters, handwriting, not only clean text.",
          "**You check the cards.** AI makes mistakes; a good generator shows every card and lets you edit, rewrite or delete it.",
          "**One idea per card,** with question types you choose (written answers recall better; multiple choice suits multiple-choice exams).",
          "**What happens next.** Cards are worthless unless you review them: spaced repetition built in, or an export to an app that has it.",
        ],
      ] },
      { id: "compare", h2: "How they compare", blocks: [
        { table: {
          head: ["", "Sources", "Check before study", "Spaced repetition", "Free plan", "Paid from"],
          rows: [
            ["FORKSAI", "PDF, Word, PowerPoint, photos (handwriting), web page, notes, topic", "Yes, every card", "FSRS-6, quizzes each card", "1 AI deck a week, 20 cards", `$${Y}/year`],
            ["Quizlet", "Notes and files", "Yes", "Learn mode", "Limited", "$35.99/year"],
            ["Gizmo", "PDF, notes, PowerPoint, YouTube, photos", "Editable", "Yes, gamified", "With limits", "Not listed on site"],
            ["Knowt", "Notes, files, lectures", "Editable", "Yes", "Free flashcards; AI limited", "$95.99/year"],
            ["NotebookLM", "Your uploaded sources", "Cards are generated sets", "No schedule", "About 10 sets a day", "Google AI plans"],
            ["RemNote", "Notes, PDFs", "Yes", "Yes", "Free; AI credits limited", "$96/year ($216 with AI)"],
          ],
        } },
        { note: HOW },
      ] },
      { id: "tools", h2: "The generators", blocks: [{ cards: [T.forksai, T.quizlet, T.gizmo, T.knowt, T.notebooklm, T.remnote, T.anki] }] },
      { id: "tips", h2: "Getting good cards from any of them", blocks: [
        "Give it one lecture or one chapter, not a whole term. Pick written answers for anything you must recall, and multiple choice only if the exam is multiple choice. Then read the deck once before studying it: fix numbers and names first, because those are what AI gets subtly wrong. There is more in [how to make good flashcards](/blog/how-to-make-anki-cards).",
      ] },
    ],
    faqs: [
      { q: "What is the best AI flashcard generator?", a: "For lecture PDFs, slides and handwritten notes, with every card checked before you study and spaced repetition built in, FORKSAI. Gizmo suits YouTube and phone-first study, Quizlet suits students who also want its library." },
      { q: "Is there a free AI flashcard generator?", a: "Yes. FORKSAI makes one AI deck a week free (up to 20 cards), NotebookLM makes flashcard sets with daily limits, and Quizlet, Gizmo and Knowt have free plans with limits." },
      { q: "Can AI make flashcards from PowerPoint slides?", a: "Yes. FORKSAI reads .pptx files and Google Slides directly, as does Gizmo. Slides are short, so choose written answers and add your lecture notes for better cards. See PowerPoint to flashcards." },
      { q: "Can AI make flashcards from handwritten notes?", a: "FORKSAI reads up to 10 photos of pages; pages its text recognition struggles with, like handwriting, are transcribed by the AI before the cards are written. Gizmo also scans handwritten notes." },
    ],
    related: ["/ai-flashcards", "/pdf-to-flashcards", "/powerpoint-to-flashcards", "/best-ai-study-tools", "/forksai-vs-quizlet", "/answers/best-ai-tool-pdf-to-flashcards", "/compare"],
    cta: { title: "Check a deck yourself.", line: "Upload one lecture and judge the cards. The first deck this week is free.", button: "Make a deck free", path: "/aiflashcard" },
  },

  "/ai-tools-for-medical-students": {
    path: "/ai-tools-for-medical-students",
    crumb: "AI tools for medical students",
    parents: [{ name: "Compare", href: "/compare" }],
    title: "Best AI Tools for Medical Students (2026): Decks, Q-Banks, Lectures | FORKSAI",
    description: "The AI and study tools medical students actually use in 2026: spaced repetition decks, question banks, and AI for lecture PDFs. What each is for, free options and prices.",
    kicker: "Guide · Medical school",
    h1: "AI tools for\nmedical students",
    lead: "Medical school is a volume problem: thousands of facts, kept for years, then tested in board-style questions. No AI replaces a good question bank or the time you put in, but the right tools cut the hours spent making material.",
    updated: COMPARE_CHECKED,
    answer: "Most medical students use three kinds of tool: **a spaced repetition app** (Anki with a community deck, or FORKSAI with decks written from your own lectures), **a question bank** for board-style questions (paid, from established providers), and **an AI for your lecture material** (FORKSAI to turn lecture PDFs into decks and have them taught, NotebookLM to ask questions of your sources). Check AI output against your lectures and references: medicine is where small errors matter most.",
    toc: true,
    sections: [
      { id: "kinds", h2: "The three kinds of tool", blocks: [
        { h3: "1. Spaced repetition for the volume" },
        "Anki is the long-standing choice, mostly because of large community decks mapped to the boards. If one fits your curriculum, it is hard to beat. If your school's lectures do not line up with a shared deck, [FORKSAI](/pdf-to-flashcards) writes decks from your own lecture PDFs and slides, with the same FSRS scheduling, and you check every card first.",
        { h3: "2. A question bank for the exam's style" },
        "Board exams test applying knowledge to vignettes. A dedicated question bank from an established provider is the standard here, and worth its price near the exam. FORKSAI's mock exams are written from your own material and its USMLE and MCAT papers are same-style practice, not real exam questions: useful for your coursework, not a replacement for a question bank.",
        { h3: "3. AI for your lecture material" },
        "When a lecture has not made sense, have it explained. [Miso](/ai-tutor) teaches a lecture PDF section by section, with the PDF's own figures, and asks a question after each idea. NotebookLM answers questions about your sources with citations to the passage.",
      ] },
      { id: "tools", h2: "The tools", blocks: [{ cards: [T.anki, T.forksai, T.notebooklm, T.chatgpt, T.remnote] }, { note: HOW }] },
      { id: "week", h2: "A week that uses them well", blocks: [
        [
          "After each lecture: make a deck from the slides (check it the same day while the lecture is fresh), or add to your shared deck.",
          "Every day: clear your due reviews first. Little and often beats a weekend of catch-up.",
          "When something will not stick: have the lecture taught, and rewrite cards you keep forgetting into smaller ones.",
          "Near the exam: question bank blocks under time, and review every explanation, including for questions you got right.",
        ],
        "There is more in [how to choose a flashcard app for medical school](/blog/best-flashcard-app-medical-school) and the page [for medical students](/for/medical-students).",
      ] },
    ],
    faqs: [
      { q: "What AI tools do medical students use?", a: "A spaced repetition app (Anki or FORKSAI), a board question bank, and an AI for lecture material such as FORKSAI's AI tutor or NotebookLM. ChatGPT's study mode helps with single concepts." },
      { q: "Is AI reliable enough for medical studying?", a: "As a study aid, with checking. AI can make mistakes, especially with numbers, doses and names. Use tools that write from your own lecture material and show every card to check, and confirm against your lectures and references." },
      { q: "Can FORKSAI replace a question bank?", a: "No. Its mock exams are written from your own material and its USMLE-style papers are practice in the exam's format, not real exam questions. Use it for lectures and memorisation, and a question bank for board practice." },
    ],
    related: ["/for/medical-students", "/blog/best-flashcard-app-medical-school", "/forksai-vs-anki", "/pdf-to-flashcards", "/ai-tutor", "/best-ai-study-tools", "/compare"],
    cta: { title: "Tonight's lecture, carded.", line: "Upload the slides and check a deck written from them. Free to try.", button: "Make a deck free", path: "/aiflashcard" },
  },

  "/ai-exam-preparation-tools": {
    path: "/ai-exam-preparation-tools",
    crumb: "AI exam preparation tools",
    parents: [{ name: "Compare", href: "/compare" }],
    title: "Best AI Exam Preparation Tools (2026): Past Papers, Mock Exams, Tutors | FORKSAI",
    description: "AI tools for exam preparation: past papers, mock exams from your notes, AI tutors, spaced repetition and a plan to the exam date. What each is good for, free options and prices.",
    kicker: "Guide · Exam preparation",
    h1: "AI tools for\nexam preparation",
    lead: "Preparing for an exam has four parts: understanding the syllabus, remembering it, practising the questions, and pacing it to the date. AI helps with each, if you use the right tool for the part.",
    updated: COMPARE_CHECKED,
    answer: "Start with **past papers** from the exam body, sat on the clock. Use **spaced repetition** (Anki, or FORKSAI with decks from your notes) to keep what you learn. Use an **AI tutor** when a topic will not click (FORKSAI's Miso teaches your PDF; ChatGPT's study mode helps with single problems). **FORKSAI** puts these together: official past papers for exams like JEE Main, NEET UG and CUET UG, mock exams from your material, and an exam plan that spreads your cards to the date. Free to start.",
    toc: true,
    sections: [
      { id: "parts", h2: "The four parts, and the tools for each", blocks: [
        { table: {
          head: ["Part", "What helps", "Tools"],
          rows: [
            ["Understand", "Being taught, then asked", "FORKSAI's AI tutor on your PDF, NotebookLM, ChatGPT study mode"],
            ["Remember", "Spaced repetition, a little every day", "FORKSAI, Anki, RemNote"],
            ["Practise", "Real past papers on the clock, then mock exams on weak topics", "The exam body's own papers; FORKSAI's past papers and mock exams; Quizlet practice tests"],
            ["Pace", "A plan from today to the exam date", "FORKSAI's exam plan, the [study planner](/study-planner)"],
          ],
        } },
      ] },
      { id: "papers", h2: "Past papers first", blocks: [
        "Nothing shows you an exam like the exam. Sit the last few years' papers under exam conditions early, not only at the end: they tell you what the examiners care about, which changes what you study. For JEE Main, NEET UG, CUET UG and other exams that publish their papers, FORKSAI has them to sit online in the exam's own pattern, with negative marking, free. See [previous year papers](/past-papers) and the [negative marking calculator](/negative-marking-calculator).",
      ] },
      { id: "tools", h2: "The tools", blocks: [{ cards: [T.forksai, T.chatgpt, T.notebooklm, T.anki, T.quizlet] }, { note: HOW }] },
      { id: "plan", h2: "A plan that works backwards from the date", blocks: [
        [
          "Set the exam date first, then count the topics and the days. [Why the date comes first](/blog/set-your-exam-date-first).",
          "Learn new material in the first four fifths of the time; keep the last fifth for revision and full papers.",
          "Review your cards every day; it takes minutes when you keep up.",
          "After each mock exam, go back over every question you got wrong, and have those topics taught again.",
        ],
        "More in the [exam prep guide](/blog/exam-prep).",
      ] },
    ],
    faqs: [
      { q: "What is the best AI tool for exam preparation?", a: "One that covers the whole process: understanding, remembering, practice and pacing. FORKSAI does all four from your own material, with official past papers for exams like JEE Main and NEET UG. Free tools like ChatGPT's study mode and NotebookLM help with understanding." },
      { q: "Which AI study platform has an AI tutor and an exam simulator?", a: "FORKSAI: Miso teaches your PDF section by section, and mock exams are written from your PDF or deck, marked with the reason for every answer." },
      { q: "Can I practise JEE Main or NEET papers online for free?", a: "Yes. FORKSAI has official JEE Main, NEET UG, CUET UG and other papers to sit online in the exam's pattern, with negative marking, free. FORKSAI is not affiliated with any exam body." },
    ],
    related: ["/past-papers", "/ai-study-tools", "/ai-tutor", "/study-planner", "/blog/exam-prep", "/best-ai-study-tools", "/answers/best-ai-tool-for-university-exams"],
    cta: { title: "Start with a past paper.", line: "Sit one free, on the clock, then let FORKSAI plan the rest.", button: "Start free", path: "/papers" },
  },
};

export const GUIDE_PATHS = Object.keys(GUIDES);
