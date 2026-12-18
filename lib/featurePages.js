// The product pages, one entry each, drawn by components/site/FeaturePage.jsx
// and given their metadata by app/<path>/page.js through featureMetadata().
//
// Rewritten 28 Nov 2026 for the home page's design. Every claim here is how
// the app works today (see the app repo's CLAUDE.md): limits, sources and
// study modes. No invented statistics, no reviews that were not sent to us.
// Each page owns one search intent, so they do not compete with each other:
//   /ai-flashcards      AI flashcard generator (any material)
//   /pdf-to-flashcards  a PDF in particular, scans included
//   /notes              AI notes maker, the six note styles
//   /ai-summarizer      summarising a PDF or chapter for revision
//   /flashcards         making and studying your own decks
//   /learn              the study modes and the review quiz
//   /ai-study-tools     the AI tutor, mock exams, past papers, Quick Study
//   /chat-with-pdf      studying a file beside Miso: summary, highlights,
//                       quiz, cards, asking (added 4 Dec 2026)
//   /powerpoint-to-flashcards  lecture slides in particular (4 Dec 2026)
//   /ai-tutor           Miso, the AI tutor, on its own (4 Dec 2026)
// A page may carry `updated` (its sitemap date) and `appPath` (the app page
// its buttons open, no query string).
// "[words](/path)" in any copy becomes a link to that page.

import { examFlashcardPages } from "@/lib/examFlashcards";

const shot = (name, w, h, alt) => ({ src: `/product/${name}.webp`, w, h, alt });

const SHOTS = {
  generator: shot("generator", 1600, 1000, "FORKSAI's AI flashcard generator on its first step: upload a file, type a topic, paste notes, read photos or bring in a web page, with the deck's settings beside it"),
  deckResult: shot("deck-result", 1200, 1029, "A finished AI flashcard deck on photosynthesis: Study now, Quiz me, Download PDF and New deck above a card that flips, with every card listed under it to edit"),
  notes: shot("notes", 1600, 1000, "AI notes on photosynthesis in FORKSAI: a contents list, the notes as an editable page with headings and bullet points, and buttons to print, download or make flashcards"),
  notesMaker: shot("notes-maker", 1600, 1000, "FORKSAI's AI notes maker on its first step: upload a file, type a topic, paste notes, read photos or a web page, with the note style and detail level beside it"),
  reviewQuiz: shot("review-quiz", 1100, 926, "A FORKSAI review asking 'Which organelle produces most of the cell's ATP?' with four answers to pick from, numbered 1 to 4 for the keyboard"),
  studyStart: shot("study-start", 1100, 1316, "The start of a study session in FORKSAI: Start review for the cards due, Learn it, Test yourself, and more ways to study such as fill in the blanks, swipe, AI tutor, Explain it back, mock exam and mind map"),
  tutor: shot("tutor", 1600, 1000, "The FORKSAI AI tutor home: drop in a PDF and Miso splits it into sections and teaches each one on a whiteboard, out loud"),
  pastPapers: shot("past-papers", 1400, 1110, "FORKSAI past papers: exam cards for NEET UG, JEE Main, USMLE Step 1, CLAT, Gaokao, NCEA, GATE, MCAT and CUET UG"),
  paperSitting: shot("paper-sitting", 1600, 1000, "Sitting a JEE Main paper in FORKSAI: subjects along the top, the clock, the question with four options and a grid of every question"),
  quickStudy: shot("quick-study", 1600, 1000, "FORKSAI Quick Study: paste text, a PDF, photos or a deck, pick multiple choice, typed answers, matching or a speed round, and start"),
  pdfWorkspace: shot("pdf-workspace", 1600, 1000, "A PDF on enzymes open in FORKSAI with Study with Miso beside it: tabs for Tutor, Quiz, Cards, Summary and Explain it, a tutoring session to carry on and the PDF's sections with their progress"),
  slides: shot("slides-workspace", 1600, 1000, "A PowerPoint deck on organic chemistry open in FORKSAI, shown slide by slide with its titles and bullet points, and a Study with Miso button"),
  deckPage: shot("deck-page", 1600, 1000, "A flashcard deck in FORKSAI with a card showing its question, Show answer, a focus timer, spaced repetition with the cards due, and other ways to study"),
};

const FREE_DECK = "One AI flashcard deck a week, up to 20 cards";

export const FEATURE_PAGES = {
  "/ai-flashcards": {
    path: "/ai-flashcards",
    crumb: "AI flashcard generator",
    title: "AI Flashcard Generator From Notes, PDFs or a Topic | FORKSAI",
    description: "Make flashcards with AI from a PDF, slides, photos of your notes or just a topic. Edit every card, then study with spaced repetition. One free deck a week.",
    appName: "FORKSAI AI Flashcard Generator",
    h1: "AI flashcards,\nfrom your own notes.",
    lead: "Drop in a PDF, slides, photos of your notes or just a topic. FORKSAI writes the cards from your material, you check and edit them, and reviews keep them in your head.",
    cta: "Make flashcards free",
    ctaNote: "One free AI deck every week. No card needed.",
    props: ["card_index_dividers", "light_bulb", "books"],
    shot: SHOTS.generator,
    chipsLabel: "Make a deck from",
    chips: ["PDF", "Word (.docx)", "PowerPoint", "OpenDocument", "Text and Markdown", "Google Drive", "Pasted notes", "Up to 10 photos", "A web page", "Just a topic"],
    stepsTitle: "From your notes to a deck you can trust",
    steps: [
      { title: "Add your material", body: "Upload a file (up to 8 MB free, 30 MB on Scholar), paste your notes, photograph up to 10 pages or paste a link. No notes yet? Type a topic and FORKSAI writes a one-page study sheet first, which you read before it becomes the deck.", shot: SHOTS.generator },
      { title: "Say what you need", body: "Pick how many cards, how hard, and the kinds of question: concepts, numericals, definitions, applications, lab methods or multiple choice with 3 to 6 options. Match an exam such as NEET, JEE, USMLE, SAT or A-Levels, and name the topics or formulas to focus on.", shot: SHOTS.deckResult },
      { title: "Check it, then study it", body: "Every card is shown before you study. Edit a card in place, have the AI rewrite a weak one or delete it, and every change is saved to your library. Then start a review that [quizzes you](/learn).", shot: SHOTS.reviewQuiz },
    ],
    plan: {
      free: [FREE_DECK, "Every source above, including photos and a typed topic", "Edit, rewrite and delete cards", "Unlimited reviews with spaced repetition"],
      scholar: ["100 AI decks and notes a month", "Decks up to 100 cards, every question type", "Miso explains every card you get wrong", "Mock exams and mind maps from any deck"],
    },
    guide: [
      { h2: "What makes an AI flashcard worth studying", paras: [
        "A good card asks one thing and has one answer you can say out loud. FORKSAI writes from your own pages rather than from what a model happens to know, so the wording matches your lecturer and your textbook. That matters in an exam that marks the words, not the idea.",
        "AI can still get things wrong. Read the deck once before you study it, the same way you would check a friend's notes. Fix a card with the pencil, ask for a rewrite (10 a deck) or delete it. The guide on [how to make good flashcards](/blog/how-to-make-anki-cards) has the rules worth checking against.",
      ] },
      { h2: "Written answers or multiple choice?", paras: [
        "Written answers are better for recall: you have to produce the answer, not recognise it. Multiple choice suits exams that are multiple choice, like [NEET or JEE](/negative-marking-calculator), and is quicker for a first pass through new material. FORKSAI can mix both in one deck, and a review asks each card the way that fits how well you know it.",
      ] },
      { h2: "From a deck to remembering it", paras: [
        "Making cards is the easy half. FORKSAI schedules each card with FSRS, the [spaced repetition](/blog/fsrs-vs-sm2) algorithm that predicts when you are about to forget, and its reviews ask you to [recall the answer](/blog/active-recall) before you see it. Cards you keep missing come back sooner and can be rewritten into smaller ones.",
        "Coming from Quizlet or Anki? [Import your sets](/flashcards) and they go on the same schedule; the guides to moving from [Quizlet](/quizlet-alternative#move) and from [Anki](/blog/anki-alternative) say what changes and what stays the same. If your material is a PDF, the [PDF to flashcards](/pdf-to-flashcards) page explains how scanned pages and slides are read.",
      ] },
    ],
    faqs: [
      { q: "Is the AI flashcard generator free?", a: "Yes. The free plan makes one AI deck a week, up to 20 cards, from any source, and reviews are unlimited. Scholar raises it to 100 AI decks and notes a month with decks of up to 100 cards." },
      { q: "What can I make flashcards from?", a: "PDF, Word, PowerPoint, OpenDocument, text and Markdown files (up to 8 MB free, 30 MB on Scholar), files from Google Drive, pasted notes, up to 10 photos of pages, a web page, or a topic you type." },
      { q: "Can I edit the cards the AI writes?", a: "Yes. Every card can be edited, rewritten by the AI or deleted on the results page, and changes are saved to the deck in your library straight away." },
      { q: "Does it work for handwritten notes?", a: "Photos and scanned pages are read on your device first. Pages it can barely read, such as handwriting or faint scans, are sent to the AI to transcribe before the cards are written." },
      { q: "Can I export the deck?", a: "Yes. A deck downloads as a PDF to print or as a CSV file you can open in a spreadsheet or bring into another flashcard app." },
      { q: "Which exams does it know?", a: "You can match a deck to NEET, JEE, USMLE, MCAT, CBSE, SAT, AP, A-Levels or IB, which changes the style of question and what it focuses on. Any subject works without picking one." },
    ],
    related: ["/pdf-to-flashcards", "/learn", "/notes", "/flashcards", "/blog/how-to-make-anki-cards", "/flashcard-decks", "/best-ai-flashcard-generators", "/for/medical-students"],
    finalTitle: "Your next deck is one upload away.",
    finalLine: "Bring the PDF you have open right now. The first deck is free this week.",
  },

  "/pdf-to-flashcards": {
    path: "/pdf-to-flashcards",
    crumb: "PDF to flashcards",
    title: "PDF to Flashcards: Lecture PDFs and Scans to a Deck | FORKSAI",
    description: "Convert any PDF into flashcards with AI: lecture slides, textbook chapters, even scanned pages. Edit the deck, export to PDF or CSV. One free deck a week.",
    appName: "FORKSAI PDF to Flashcards",
    h1: "PDF to flashcards,\nscans included.",
    lead: "Upload a lecture PDF, a textbook chapter or a scan of your notes. FORKSAI reads every page, writes the cards from what is on them and shows you the deck to check before you study.",
    cta: "Convert a PDF free",
    ctaNote: "One free AI deck every week. No card needed.",
    props: ["page_facing_up", "card_index_dividers", "memo"],
    shot: SHOTS.generator,
    chipsLabel: "PDFs students bring",
    chips: ["Lecture slides", "Textbook chapters", "Revision guides", "Scanned notes", "Past paper solutions", "Lab manuals", "Research papers", "Handouts"],
    stepsTitle: "How a PDF becomes a deck",
    steps: [
      { title: "Upload the PDF", body: "Drag in a PDF or pick one from Google Drive, up to 8 MB free and 30 MB on Scholar. The text is read in your browser as soon as you choose it. A scanned PDF is read with text recognition, and pages it cannot read well go to the AI to transcribe.", shot: SHOTS.generator },
      { title: "Choose the deck", body: "Set the number of cards, the difficulty and the question types, and match an exam if you have one. The AI Focus step lists the topics, formulas and dates found in your PDF so you can point the deck at the parts that matter.", shot: SHOTS.deckResult },
      { title: "Study what came out", body: "The deck opens with a card that flips, a Quiz me round and every card listed to edit. Download it as a PDF, or start a review straight away and let [spaced repetition](/blog/fsrs-vs-sm2) decide what comes back when.", shot: SHOTS.deckPage },
    ],
    plan: {
      free: [FREE_DECK, "Scanned PDFs and photos read for you", "Download as PDF or CSV", "Unlimited reviews"],
      scholar: ["100 AI decks and notes a month", "Decks up to 100 cards from a long PDF", "Miso teaches the PDF itself, out loud", "Mock exams written from your deck"],
    },
    guide: [
      { h2: "Slides, chapters and scans read differently", paras: [
        "Lecture slides are short and full of keywords, so a deck from slides works best with written answers that make you fill in what the lecturer said. A textbook chapter has the explanations, so multiple choice and \"why\" questions work well. With a scan, check the cards against the page once: a smudged number on a scan can become a wrong number on a card.",
        "Long PDF? Make a deck per lecture or per chapter rather than one deck for the whole term. Small decks are easier to check, and the [exam study planner](/study-planner) can spread them over the days you have left.",
      ] },
      { h2: "Want the PDF taught, not just carded?", paras: [
        "Flashcards test what you already understand. If a chapter has not clicked yet, give the same PDF to [Miso, the AI tutor](/ai-tutor), who teaches it section by section on a whiteboard and asks questions as he goes. Or turn it into [notes in one of six styles](/notes) first.",
      ] },
      { h2: "Getting a deck out of FORKSAI", paras: [
        "Every deck downloads as a PDF for printing, with each card kept whole on a page, or as a CSV file. If you already have questions and answers written out, [text to flashcards](/text-to-flashcards) turns them into a CSV or Anki file without AI at all.",
        "Making cards from lecture slides at medical school? [How to choose a flashcard app for medical school](/blog/best-flashcard-app-medical-school) has a one-lecture test to run first, and if you already have Anki decks, [the Anki alternative guide](/blog/anki-alternative) covers moving them.",
      ] },
    ],
    faqs: [
      { q: "Can I convert a PDF to flashcards for free?", a: "Yes. The free plan converts one PDF into a deck of up to 20 cards every week. Scholar allows 100 AI decks and notes a month with up to 100 cards each." },
      { q: "Does it work with scanned PDFs?", a: "Yes. Scanned pages are read with text recognition at about 300 DPI, and pages it struggles with, such as handwriting, are transcribed by the AI before the cards are written." },
      { q: "How big can the PDF be?", a: "Up to 8 MB on the free plan and 30 MB on Scholar. For a long book, make a deck per chapter: smaller decks are easier to check and to study." },
      { q: "Is my PDF kept private?", a: "Your decks are private unless you choose to make one public. The PDF's text is used to write your cards and is not shared with other students." },
      { q: "Can I turn my PDF into an Anki deck?", a: "Download the FORKSAI deck as a CSV and import it into Anki, or keep it in FORKSAI, which schedules reviews with FSRS, the algorithm Anki also offers." },
    ],
    related: ["/ai-flashcards", "/text-to-flashcards", "/notes", "/ai-summarizer", "/ai-study-tools", "/blog/anki-alternative", "/for/university-students", "/study-planner"],
    finalTitle: "That PDF won't learn itself.",
    finalLine: "Upload it now and have a deck to check in a couple of minutes.",
  },

  "/notes": {
    path: "/notes",
    crumb: "AI notes maker",
    title: "AI Notes Maker: Cornell and Revision Notes From PDFs | FORKSAI",
    description: "Make study notes with AI from a PDF, slides or photos, in six styles: Cornell, outline, revision sheet and more. Edit, print, or turn them into flashcards.",
    appName: "FORKSAI AI Notes Maker",
    h1: "AI notes, in the\nstyle you study with.",
    lead: "Give FORKSAI a PDF, slides or photos of a page and pick how the notes should look. Cornell, an outline, a one-page revision sheet: written from your material, ready to edit.",
    cta: "Make notes free",
    ctaNote: "One free set of AI notes. No card needed.",
    props: ["spiral_notepad", "memo", "light_bulb"],
    shot: SHOTS.notes,
    chipsLabel: "Six note styles",
    chips: ["Structured", "Cornell", "Narrative", "Outline", "Revision sheet", "Questions and answers"],
    stepsTitle: "Notes that match how you revise",
    steps: [
      { title: "Add what you are studying", body: "The same sources as the flashcard generator: PDF, Word, PowerPoint and text files, Google Drive, pasted notes, up to 10 photos, a web page or a topic you type.", shot: SHOTS.notesMaker },
      { title: "Shape the notes", body: "Pick a style, how much detail, what to emphasise (definitions, processes, examples) and an exam to write for. Add your own instruction, such as \"keep the drug names\" or \"explain like a first-year\".", shot: SHOTS.notes },
      { title: "Edit, keep and study", body: "The notes open as a page you can edit, with a contents list beside them. Print them or save as PDF, download the text, or press Make flashcards to turn them into [a deck you review](/ai-flashcards).", shot: SHOTS.deckResult },
    ],
    plan: {
      free: ["One set of AI notes", "All six styles and every source", "Edit, print and download", "Turn your notes into a flashcard deck"],
      scholar: ["100 AI decks and notes a month", "Notes from long PDFs", "Miso teaches the PDF on a whiteboard", "Mock exams and mind maps"],
    },
    guide: [
      { h2: "Which note style to pick", paras: [
        [
          "**Cornell** splits each page into cues and notes, with a summary underneath. Good for lectures you will quiz yourself on.",
          "**Outline** is headings and nested points. Good for a chapter with a clear structure.",
          "**Revision sheet** fits a topic onto one page. Good for the last week before an exam.",
          "**Questions and answers** writes the notes as questions. Good if you will turn them into flashcards.",
          "**Structured** and **narrative** are the everyday choices: sections with bullet points, or explained in full sentences.",
        ],
        "The [guide to making notes from a PDF](/ai-summarizer) goes through each style with an example. Weighing up note apps? [RemNote vs Notion for studying](/blog/remnote-vs-notion) compares the two most students ask about.",
      ] },
      { h2: "Notes, a summary or flashcards?", paras: [
        "Notes are for understanding: they keep the explanation. A [summary](/ai-summarizer) is for a quick look back at a chapter you already know. Flashcards are for remembering, because they make you answer. Most students use all three: notes when a topic is new, cards once it makes sense, and a revision sheet near the exam.",
      ] },
    ],
    faqs: [
      { q: "Is the AI notes maker free?", a: "The free plan includes one set of AI notes, in any of the six styles. Scholar includes 100 AI decks and notes a month." },
      { q: "Can AI make Cornell notes?", a: "Yes. Pick Cornell on the blueprint step and the notes come with cue questions, the notes themselves and a summary for each section." },
      { q: "Can I edit the notes?", a: "Yes. The notes open as an editable page with headings, lists and text formatting, and your changes are saved." },
      { q: "Can I turn my notes into flashcards?", a: "Yes. Make flashcards sends the notes to the flashcard generator as your material, so the deck comes from exactly what you kept." },
      { q: "Can I print the notes?", a: "Yes. Print them or save them as a PDF from the notes page, or download them as plain text." },
    ],
    related: ["/ai-summarizer", "/ai-flashcards", "/blog/remnote-vs-notion", "/pdf-to-flashcards", "/remnote-alternative", "/for/high-school-students", "/resources/student-study-kit"],
    finalTitle: "Better notes than the ones you'd skip.",
    finalLine: "Pick a style, give it your chapter, and edit what comes back.",
  },

  "/ai-summarizer": {
    path: "/ai-summarizer",
    crumb: "AI PDF summarizer",
    title: "AI PDF Summarizer for Students: Chapters to One Page | FORKSAI",
    description: "Summarize a PDF, lecture slides or a textbook chapter with AI into a one-page revision sheet you can edit, print or turn into flashcards. Free to try.",
    appName: "FORKSAI AI PDF Summarizer",
    h1: "A whole chapter,\non one page.",
    lead: "Upload a PDF or slides and get a summary written for revision: the definitions, the processes and the bits examiners ask about, on a page you can edit and print.",
    cta: "Summarize a PDF free",
    ctaNote: "One free set of AI notes. No card needed.",
    props: ["page_facing_up", "bullseye", "alarm_clock"],
    shot: SHOTS.notes,
    chipsLabel: "Summarize",
    chips: ["A textbook chapter", "Lecture slides", "A research paper", "Your own notes", "Photos of a page", "A web article"],
    stepsTitle: "From a long PDF to what you need",
    steps: [
      { title: "Upload the file", body: "PDF, Word, PowerPoint or text (up to 8 MB free, 30 MB on Scholar), or photos of the pages. Scanned pages are read for you.", shot: SHOTS.notesMaker },
      { title: "Pick revision sheet or outline", body: "A revision sheet fits the chapter on one page. An outline keeps its structure. Set the detail level and name your exam so the summary keeps what it tests.", shot: SHOTS.notes },
      { title: "Keep it or test yourself on it", body: "Edit the summary, print it, or turn it into flashcards. Reading a summary feels like revising; [answering questions on it](/blog/active-recall) is what makes it stay.", shot: SHOTS.reviewQuiz },
    ],
    plan: {
      free: ["One set of AI notes or summary", "Every file type, scans included", "Edit, print and download", "Turn it into flashcards"],
      scholar: ["100 AI decks and notes a month", "Long PDFs summarized in full", "Miso teaches the chapter out loud", "Mock exams written from it"],
    },
    guide: [
      { h2: "How to use an AI summary well", paras: [
        "Read the chapter, or at least skim it, before the summary. A summary is a map of something you have seen; on its own it gives you the headings without the reasons. Check the numbers and names against the PDF, since those are what a summary most often gets subtly wrong.",
        "Then turn the summary into something you answer. Press Make flashcards for a deck, or use [Quick Study](/ai-study-tools) for ten questions on it in a few minutes.",
      ] },
      { h2: "Summary or notes?", paras: [
        "The summarizer is the [AI notes maker](/notes) set to the shortest styles. Choose notes when the topic is new and you need the explanation; choose a summary when you know the topic and want it on one page for the run-up to an exam. The [exam prep guide](/blog/exam-prep) has where each fits in the weeks before.",
      ] },
    ],
    faqs: [
      { q: "Is the AI PDF summarizer free?", a: "The free plan includes one set of AI notes, which can be a summary in any style. Scholar includes 100 AI decks and notes a month." },
      { q: "Can it summarize a scanned PDF?", a: "Yes. Scanned pages and photos are read with text recognition, and hard pages are transcribed by the AI first." },
      { q: "How long is the summary?", a: "You choose the detail level. A revision sheet aims for one page per topic; an outline keeps every heading with short points under it." },
      { q: "Can I summarize lecture slides?", a: "Yes. PowerPoint files and slide PDFs both work, and the summary fills in the connections the slides leave out from the rest of your material." },
    ],
    related: ["/notes", "/ai-flashcards", "/pdf-to-flashcards", "/ai-study-tools", "/blog/active-recall", "/for/university-students", "/study-planner"],
    finalTitle: "Less reading, more remembering.",
    finalLine: "Summarize the chapter, then let FORKSAI quiz you on it.",
  },

  "/flashcards": {
    path: "/flashcards",
    crumb: "Online flashcard maker",
    title: "Free Flashcard Maker With Quizlet and Anki Import | FORKSAI",
    description: "Make flashcards online free, with images, or import from Quizlet, Anki and CSV. Study with spaced repetition and quizzes, and export to PDF. No limit.",
    appName: "FORKSAI Online Flashcard Maker",
    h1: "Your flashcards,\nfree, without limits.",
    lead: "Write your own cards, add pictures, or bring your sets from Quizlet and Anki. Then study them in a review that quizzes you, on any device.",
    cta: "Make a deck free",
    ctaNote: "Your own decks are free, with no limit.",
    props: ["card_index_dividers", "brain", "trophy"],
    shot: SHOTS.deckPage,
    chipsLabel: "Bring your decks from",
    chips: ["Quizlet", "Anki (.apkg)", "CSV", "Text files", "A deck a friend shared", "Free public decks"],
    stepsTitle: "Make it, keep it, study it",
    steps: [
      { title: "Write or import the cards", body: "Type questions and answers, add an image to a card and drag cards into order. Or import a Quizlet set, an Anki .apkg file or a CSV, check the cards, and save. Short on time? The [AI flashcard generator](/ai-flashcards) writes a deck from your notes.", shot: SHOTS.deckPage },
      { title: "Organise your library", body: "Decks go in folders, carry tags and can be colour-coded card by card: top priority, important, worth knowing, tricky. Study just the colour you need, or share a deck by link.", shot: SHOTS.studyStart },
      { title: "Study in the way that fits", body: "Start a review and each card is asked as a multiple-choice pick, a typed answer or a fill-in-the-blank, depending on how well you know it. Or flip through, test yourself, swipe or race the clock. See all the [study modes](/learn).", shot: SHOTS.reviewQuiz },
    ],
    plan: {
      free: ["Unlimited decks you make or import", "Every non-AI study mode", "Spaced repetition and the review quiz", "Export to PDF and CSV"],
      scholar: ["100 AI decks and notes a month", "Miso explains each card you get wrong", "Mock exams and mind maps from a deck", "The AI tutor on your own PDFs"],
    },
    guide: [
      { h2: "Moving from Quizlet or Anki", paras: [
        "Export a Quizlet set as text or copy it, and paste it into the import window; an Anki deck comes in as its .apkg file. You see every card before it is saved, so you can fix the ones that came across oddly. The guides for [switching from Quizlet](/quizlet-alternative#move) and [switching from Anki](/blog/anki-alternative) go step by step.",
        "In medical school? [How to choose a flashcard app for medical school](/blog/best-flashcard-app-medical-school) compares Anki, RemNote and FORKSAI on the things that matter there.",
      ] },
      { h2: "Writing cards that work", paras: [
        "One fact per card. Ask a question with one answer, not \"tell me about the heart\". Put the reason on the back, not only the answer, so you learn why. And make cards about what you keep forgetting, not what you already know. There is more in [how to make good flashcards](/blog/how-to-make-anki-cards), and the [free study kit](/resources/student-study-kit) has a checklist to run your deck against.",
      ] },
      { h2: "Decks other students made", paras: [
        "Before you start from a blank page, look through the [free flashcard decks](/flashcard-decks) students have made public: biology, chemistry, medicine, history and more. Copy one into your library and change it as you like.",
      ] },
    ],
    faqs: [
      { q: "Is the flashcard maker free?", a: "Yes. Decks you write or import are free with no limit, and so are all the non-AI study modes and spaced repetition reviews." },
      { q: "Can I import from Quizlet?", a: "Yes. Paste a Quizlet set's text into the import window, check the cards and save. Anki .apkg files and CSV or text files import the same way." },
      { q: "Can I add images to flashcards?", a: "Yes. A card made by hand can carry an image, and you can drag cards into the order you want before saving." },
      { q: "Can I print my flashcards?", a: "Yes. Any deck downloads as a PDF laid out for printing, or as a CSV file." },
      { q: "Does it work on my phone?", a: "Yes, in any phone browser, and there is an Android app in beta with reviews that work offline." },
    ],
    related: ["/ai-flashcards", "/learn", "/flashcard-decks", "/quizlet-alternative", "/blog/anki-alternative", "/blog/best-flashcard-app-medical-school", "/blog/how-to-make-anki-cards", "/android"],
    finalTitle: "Every deck in one place.",
    finalLine: "Make one, import one, or copy a free deck and start reviewing.",
  },

  "/learn": {
    path: "/learn",
    crumb: "Study modes",
    title: "Flashcard Study Modes and Spaced Repetition | FORKSAI",
    description: "Flashcard reviews that quiz you: pick from four, type the answer or fill the blank, scheduled by FSRS spaced repetition. Plus learn, test and swipe modes.",
    appName: "FORKSAI Study Modes",
    h1: "Reviews that\nmake you answer.",
    lead: "Each card is asked the way that tests you best right now: picked from four while it is new, typed once you know it, a blank to fill when the answer is long. FSRS decides when it comes back.",
    cta: "Start studying free",
    ctaNote: "Reviews are free, with no limit.",
    props: ["brain", "bullseye", "alarm_clock"],
    shot: SHOTS.studyStart,
    chipsLabel: "Ways to study a deck",
    chips: ["Review (spaced repetition)", "Learn it", "Test yourself", "Fill in the blanks", "Swipe it", "Against the clock", "AI tutor", "Explain it back", "Mock exam", "Mind map"],
    stepsTitle: "How a review works",
    steps: [
      { title: "It asks, you answer", body: "New and shaky cards are picked from four, with the wrong answers taken from your own deck. Cards you know are typed. A long answer becomes a sentence with the key term blanked out. Keys 1 to 4 pick an answer.", shot: SHOTS.reviewQuiz },
      { title: "Typos are forgiven, meaning is checked", body: "A typed answer is marked on your device first: capitals, accents, plurals and small typos do not count against you. If it looks wrong, the AI checks whether you said the same thing in other words before marking it.", shot: SHOTS.reviewQuiz },
      { title: "The schedule follows you", body: "Your [answer is checked](/blog/flashcard-reviews-that-quiz-you) and suggests a rating (Forgot, Hard, Got it, Easy) and FSRS sets the next review from it. After 400 reviews it [fits the intervals to how fast you forget](/blog/spaced-repetition-fitted-to-you). Cards missed again and again can be [rewritten into smaller cards](/blog/flashcards-you-keep-forgetting). Read more on [spaced repetition](/blog/fsrs-vs-sm2).", shot: SHOTS.studyStart },
    ],
    plan: {
      free: ["Unlimited reviews, quiz included", "Learn it, test yourself, fill in the blanks, swipe", "One card each with the AI tutor and Explain it back", "One mock exam and one mind map"],
      scholar: ["Miso explains every card you get wrong", "Explain-it-in-your-own-words questions", "Mock exams, mind maps and case studies whenever you need them", "The AI tutor on your own PDFs"],
    },
    guide: [
      { h2: "Which mode when", paras: [
        [
          "**Review** every day: it holds only the cards due, so it stays short.",
          "**Learn it** for a first look at a new deck, flipping through at your own pace.",
          "**Test yourself** the week before an exam: every card, multiple choice, marked.",
          "**Fill in the blanks** for definitions you need word for word.",
          "**Against the clock** when you know a deck and want speed.",
          "**Mock exam** to practise in exam conditions, written from your deck.",
        ],
        
      ] },
      { h2: "Why being asked beats flipping", paras: [
        "Flipping a card and thinking \"yes, I knew that\" is easy to fool yourself with. Picking or typing an answer is a decision, and being wrong is information. That is [active recall](/blog/active-recall), and it is why the review asks rather than shows. Spreading those questions out over days, rather than cramming them in one night, is what [FSRS](/blog/fsrs-vs-sm2) is for.",
        "Studying for a fixed date? The exam plan in FORKSAI spreads new cards over the days before it, and the [study planner](/study-planner) does the same sums for pages and chapters.",
      ] },
    ],
    faqs: [
      { q: "What spaced repetition algorithm does FORKSAI use?", a: "FSRS-6, the algorithm also offered by Anki. Once you have about 400 graded reviews, FORKSAI also fits your intervals to how quickly you forget." },
      { q: "Are reviews free?", a: "Yes. Reviews, the review quiz and every non-AI study mode are free with no limit." },
      { q: "Can I turn off the quiz and just flip cards?", a: "Yes. Switch off \"Quiz me in reviews\" on the study screen and reviews show the question, then the answer, as classic flashcards." },
      { q: "Does a typo mark my answer wrong?", a: "No. Case, accents, \"the\", plurals and small typos are forgiven, and an answer that looks wrong is checked for meaning before it is marked." },
      { q: "Can I study only the cards I keep missing?", a: "Yes. The study screen offers just the cards you keep missing, and you can also study by the colour you gave cards, such as top priority." },
    ],
    related: ["/blog/fsrs-vs-sm2", "/blog/active-recall", "/flashcards", "/ai-study-tools", "/pomodoro-timer", "/for/medical-students"],
    finalTitle: "Ten minutes of reviews a day.",
    finalLine: "That is all it takes to keep a deck. Start with yours.",
  },

  "/ai-study-tools": {
    path: "/ai-study-tools",
    crumb: "AI study tools",
    title: "AI Tutor for Your PDFs, Mock Exams and Past Papers | FORKSAI",
    description: "Miso, an AI tutor that teaches your PDF on a whiteboard out loud, plus mock exams from your notes and real past papers for JEE, NEET and more. Free to try.",
    appName: "FORKSAI AI Study Tools",
    h1: "An AI tutor\nfor your own PDF.",
    lead: "Miso teaches your chapter on a whiteboard, out loud, and checks you followed. Then sit a mock exam written from it, or a real past paper in your exam's pattern.",
    cta: "Try a lesson free",
    ctaNote: "Your first minute with Miso is free. No card needed.",
    props: ["brain", "graduation_cap", "memo"],
    shot: SHOTS.tutor,
    chipsLabel: "Past papers to sit, timed and marked",
    chips: ["JEE Main", "NEET UG", "CUET UG", "GATE", "CLAT", "MCAT style", "USMLE style", "Gaokao", "NCEA"],
    stepsTitle: "Learn it, test it, sit the exam",
    steps: [
      { title: "Miso teaches the PDF", body: "Upload a chapter and Miso splits it into sections. Each lesson builds the idea in plain words, draws it on the board, works an example out loud and asks a question. Get one wrong and he explains it another way. No PDF? Try a sample lesson.", shot: SHOTS.tutor },
      { title: "Sit a mock exam", body: "Miso writes a multiple-choice paper from the whole PDF or one section, 10 to 20 questions, with the mistakes students make as the wrong answers and why for each. Challenge a friend to beat your score with a link.", shot: SHOTS.studyStart },
      { title: "Practise real past papers", body: "Sit official papers on the clock, like the computer-based test, with a question grid, marking for review and negative marking. Free to sit. Work out what the penalty does to your score with the [negative marking calculator](/negative-marking-calculator).", shot: SHOTS.paperSitting },
    ],
    plan: {
      free: ["One minute of the AI tutor, and sample lessons", "One mock exam", "Past papers to sit, free", "Two Quick Study sessions a week"],
      scholar: ["The AI tutor on every PDF, with voice", "Mock exams and mind maps whenever you want", "Ask Miso why on any past paper answer", "Quick Study with no weekly limit"],
    },
    guide: [
      { h2: "What the AI tutor does differently", paras: [
        "A chatbot answers what you ask. A tutor decides what you need next. Miso plans each section like a teacher would: why it matters, the idea in everyday words, the exact definition, an example worked line by line, the mistake students make, then a check question. Questions are checked by a second pass before you see them, so a question with a wrong key is dropped.",
        "Each finished section saves its questions as [flashcards](/ai-flashcards), so what Miso taught goes onto your review schedule.",
      ] },
      { h2: "Quick Study for ten spare minutes", paras: [
        "Paste a page, a PDF, photos or pick a deck, and choose multiple choice, typed answers, matching or a speed round. It is the fastest way to check yourself on something you just read, with no deck to make first. Pair it with a [Pomodoro timer](/pomodoro-timer) for a focused block.",
      ] },
      { h2: "Planning to the exam date", paras: [
        "Add your exam's date and FORKSAI spreads your cards over the days left, keeps the last fifth for revision and moves a day's work when you can't study. Use the [study planner](/study-planner) for books and chapters, and the [marks percentage calculator](/marks-percentage-calculator) to see where a mock score puts you.",
      ] },
    ],
    faqs: [
      { q: "Is the AI tutor free?", a: "Every account gets one minute of the AI tutor on its own PDF and the sample lessons. Scholar teaches every PDF in full, with Miso's voice." },
      { q: "Which past papers are there?", a: "Official papers for exams that release them, such as JEE Main, NEET UG and CUET UG, and same-style papers written by FORKSAI for exams that do not, such as USMLE and MCAT. FORKSAI is not affiliated with any exam body." },
      { q: "Are mock exams marked?", a: "Yes. They are marked on the server with the right answer and the reason for every question, and the topics to go over. Miso can then teach the ones you got wrong." },
      { q: "What is Quick Study?", a: "Ten questions from anything you paste, upload or pick, in a few minutes, without making a deck. Free accounts get two sessions a week." },
      { q: "Does the AI tutor talk?", a: "Yes. Miso speaks each step aloud while drawing on the board, with captions, and you can mute him at any time." },
    ],
    related: ["/ai-tutor", "/past-papers", "/ai-exam-preparation-tools", "/negative-marking-calculator", "/study-planner", "/blog/exam-prep", "/for/medical-students", "/answers/ai-tutor-and-exam-simulator"],
    finalTitle: "A tutor who's free at 2am.",
    finalLine: "Upload the chapter you are stuck on. The first minute is on us.",
  },

  "/ai-tutor": {
    path: "/ai-tutor",
    updated: "2026-12-04",
    appPath: "/tutor",
    crumb: "AI tutor",
    title: "AI Tutor for Your Own PDFs: Miso Teaches It Out Loud | FORKSAI",
    description: "An AI tutor that teaches your lecture PDF section by section on a whiteboard, out loud, with worked examples and check questions. Not a chatbot: a lesson. Free to try.",
    appName: "FORKSAI AI Tutor",
    h1: "An AI tutor that\nteaches your PDF.",
    lead: "Upload a chapter and Miso teaches it like a good teacher would: one section at a time, drawn on a whiteboard and said out loud, with an example worked through and a question to check you followed.",
    cta: "Try a lesson free",
    ctaNote: "Your first minute with Miso is free, plus sample lessons. No card needed.",
    props: ["brain", "graduation_cap", "light_bulb"],
    shot: SHOTS.tutor,
    chipsLabel: "What Miso does in every section",
    chips: ["Why it matters", "The idea in plain words", "The exact definition", "A worked example", "The usual mistake", "An exam tip", "A check question", "Your PDF's own figures"],
    stepsTitle: "A lesson, not a chat",
    steps: [
      { title: "Upload the PDF", body: "Give Miso a lecture PDF or a textbook chapter. He splits it into titled sections and plans each one as a lesson, using the pages' text and figures. No PDF to hand? Start a sample lesson on the heart, electric circuits or Pythagoras' theorem.", shot: SHOTS.tutor },
      { title: "He teaches, you follow", body: "Each step is drawn on an endless whiteboard while Miso says it, with a caption you can read along. Ask for it simpler, another example or how it is examined, or type your own question. Draw and highlight on the board yourself; your marks are saved.", shot: SHOTS.pdfWorkspace },
      { title: "He checks you got it", body: "After each idea comes a question. Get it wrong and Miso explains it another way, from a new angle, with a new question. At the end, explain the section back in your own words and see what you missed. The questions become [flashcards](/ai-flashcards) on your review schedule.", shot: SHOTS.deckResult },
    ],
    plan: {
      free: ["One minute of Miso on your own PDF", "The sample lessons, in full", "One card from your decks with the tutor", "One mock exam"],
      scholar: ["Miso on every PDF, every section, with voice", "Ask Miso questions about your files", "Miso explains every card you get wrong", "Mock exams on what he taught, whenever you want"],
    },
    guide: [
      { h2: "Why a lesson beats a chatbot for learning a chapter", paras: [
        "A chatbot answers what you ask. But on a new chapter you do not yet know what to ask, so the parts you never ask about are the parts you never learn. Miso goes through every section in order, the way a teacher plans a lesson, and asks you questions rather than waiting for yours.",
        "He teaches from your own PDF, so the terms, the notation and the examples match your course. When the PDF does not cover something, he says so instead of filling the gap from elsewhere.",
      ] },
      { h2: "Can you trust what an AI tutor says?", paras: [
        "AI can be wrong, so Miso is built to keep it in check: every lesson is planned from your pages, his check questions are answered again by a second pass that does not see the answer key (a question it answers differently is dropped), and the figures he shows are crops of your PDF's own pages. Still check what matters against your notes, especially numbers and names.",
        "For questions about one passage, open the file in your library and select the line: [study a PDF with AI](/chat-with-pdf) explains the passage from the pages around it.",
      ] },
      { h2: "From a lesson to the exam", paras: [
        "Being taught is the start. Once a section makes sense, review its cards with [spaced repetition](/learn) so it stays, then sit a [mock exam](/ai-study-tools) written from the same PDF; Miso can teach the questions you got wrong. Preparing for a specific exam? Compare the [AI tools for exam preparation](/ai-exam-preparation-tools).",
      ] },
    ],
    faqs: [
      { q: "Is the AI tutor free?", a: "Every account gets one minute of Miso on its own PDF and the sample lessons in full. Scholar teaches every PDF in full, with voice." },
      { q: "Does the AI tutor talk?", a: "Yes. Miso speaks each step aloud with a caption, at 1.25x by default; you can mute him or change his voice in Settings." },
      { q: "What can Miso teach from?", a: "PDFs, including their figures. Word files and slides can be studied in your library beside Miso too, and a set of flashcards you keep missing can be turned into a lesson." },
      { q: "How is this different from ChatGPT or NotebookLM?", a: "Those answer the questions you ask. Miso plans a lesson through the whole section and asks you questions, then turns them into flashcards. Many students use a chat tool for one stubborn problem and Miso for a chapter." },
      { q: "Can I go back to a lesson?", a: "Yes. Every section you studied is saved with the board, your own marks, what Miso said and each question with its answer, under Tutor canvases in your library." },
    ],
    related: ["/chat-with-pdf", "/ai-study-tools", "/pdf-to-flashcards", "/answers/which-ai-tool-teaches-a-whole-pdf", "/best-ai-study-tools", "/forksai-vs-gizmo", "/for/university-students", "/learn"],
    finalTitle: "Stuck on a chapter?",
    finalLine: "Upload it and let Miso teach the first section. The first minute is on us.",
  },

  "/chat-with-pdf": {
    path: "/chat-with-pdf",
    updated: "2026-12-19",
    crumb: "Study a PDF with AI",
    title: "Chat With Your PDF to Study It: Tutor, Quiz, Summary | FORKSAI",
    description: "Open your PDF, Word file or slides beside Miso, an AI tutor: lessons, a free summary of the file, a quiz and flashcards from it. Upload it once.",
    appName: "FORKSAI Study With Your PDF",
    h1: "Your PDF,\nwith a tutor beside it.",
    lead: "Upload a file once and it stays in your library. Open it and Miso sits next to the page: he teaches it section by section, sums it up, quizzes you on it and turns it into flashcards.",
    cta: "Open your PDF free",
    ctaNote: "Keep 3 files on the free plan. No card needed.",
    props: ["page_facing_up", "brain", "light_bulb"],
    shot: SHOTS.pdfWorkspace,
    chipsLabel: "Open and study",
    chips: ["PDF", "Word (.docx)", "PowerPoint (.pptx)", "OpenDocument", "Text and Markdown", "Lecture notes", "Textbook chapters", "Revision guides"],
    stepsTitle: "Upload it once, study it every way",
    steps: [
      { title: "Add the file to your library", body: "Drop in a PDF, a Word document or PowerPoint slides. FORKSAI reads the pages, splits the file into titled sections and keeps it under Files in your library, so you never upload it again for the next tool.", shot: SHOTS.pdfWorkspace },
      { title: "Read it with Miso beside the page", body: "The file opens on the left and Miso on the right. Start a tutoring session on any section, get a summary of the whole file (or, with Scholar, of one section), sit a quiz on it, or explain it back in your own words and see what you missed. Highlight lines and mark the important ones as you read.", shot: SHOTS.tutor },
      { title: "Turn it into something to revise", body: "Make [flashcards](/ai-flashcards) or [notes](/notes) from the same file without uploading it again, and make a deck from just your highlights. The cards go on a [spaced repetition](/blog/fsrs-vs-sm2) schedule so the chapter stays learnt.", shot: SHOTS.deckResult },
    ],
    plan: {
      free: ["Keep 3 of your own files", "A summary of each whole file", "Highlights and marks, saved with the file", FREE_DECK + " from it"],
      scholar: ["Ask Miso anything, answered from your file", "Select any passage and have it explained", "The AI tutor on every section, out loud", "A summary of every section", "Up to 20 files kept"],
    },
    guide: [
      { h2: "Chatting with a PDF is not the same as learning it", paras: [
        "Asking a PDF questions is quick, but you only learn what you thought to ask. Most of what is in a chapter you do not know to ask about yet. That is why the first thing beside your file is a tutoring session, not a chat box: Miso goes through every section in order, explains it and checks you followed with a question.",
        "Asking still has its place. When a line does not make sense, select it and have it explained, or ask Miso a question; the answer is written from your file's own pages, so it uses your lecturer's terms and says when the file does not cover something.",
      ] },
      { h2: "Summaries you can trust for revision", paras: [
        "A summary of the whole file is good for the night before. A summary of one section is better while you are still learning it, because it keeps the detail the exam will ask about; section summaries are part of Scholar. Each summary is made once and kept with the file, so opening it again is instant. For a longer write-up in a style you choose, such as Cornell or a revision sheet, use [AI notes](/notes) on the same file.",
      ] },
      { h2: "Word files and slides open here too", paras: [
        "Not everything comes as a PDF. Word documents and PowerPoint decks open in the same place, shown page by page or slide by slide with their headings, lists, tables and pictures, and every tool works on them the same way. Files are read safely: one that carries macros is refused, and links to outside content are never followed. Slides in particular have their own page: [PowerPoint to flashcards](/powerpoint-to-flashcards).",
      ] },
    ],
    faqs: [
      { q: "Can I chat with my PDF for free?", a: "Asking Miso questions about your file is a Scholar feature. On the free plan you can keep 3 files, read them, highlight them, get a summary of each whole file, try a minute of the AI tutor and make your weekly free flashcard deck from a file." },
      { q: "Which files can I open?", a: "PDF, Word (.docx), PowerPoint (.pptx), OpenDocument text and slides, and text or Markdown files. Older .ppt and .doc files need saving as .pptx or .docx, or as a PDF, first." },
      { q: "Do I have to upload the file again for flashcards?", a: "No. Every file you add is kept in your library under Files, and AI Flashcards and AI Notes let you pick it instead of uploading it again." },
      { q: "Are the answers taken from my file?", a: "Yes. Summaries, explanations and answers are written from the pages of your file. If your file does not cover what you asked, Miso says so rather than inventing it." },
      { q: "Is my file private?", a: "Your files are kept in your own account and are not shown to other students. Delete a file from your library and its summaries, highlights and lessons go with it." },
    ],
    related: ["/ai-study-tools", "/pdf-to-flashcards", "/powerpoint-to-flashcards", "/ai-summarizer", "/notes", "/ai-flashcards", "/for/university-students", "/blog/active-recall"],
    finalTitle: "Stop reading it twice.",
    finalLine: "Add the file you are working from and let Miso go through it with you.",
  },

  "/powerpoint-to-flashcards": {
    path: "/powerpoint-to-flashcards",
    updated: "2026-12-04",
    appPath: "/aiflashcard",
    crumb: "PowerPoint to flashcards",
    title: "PowerPoint to Flashcards: Lecture Slides to a Deck | FORKSAI",
    description: "Turn PowerPoint lecture slides into flashcards with AI, Google Slides included. Edit the deck, then study it with spaced repetition. One free deck a week.",
    appName: "FORKSAI PowerPoint to Flashcards",
    h1: "Lecture slides\nto flashcards.",
    lead: "Upload the PowerPoint your lecturer shared. FORKSAI reads every slide, writes the cards from what is on them and shows you the deck to check before you study.",
    cta: "Convert your slides free",
    ctaNote: "One free AI deck every week. No card needed.",
    props: ["card_index_dividers", "memo", "graduation_cap"],
    shot: SHOTS.slides,
    chipsLabel: "Slides students bring",
    chips: ["PowerPoint (.pptx)", "Google Slides", "OpenDocument (.odp)", "Older .ppt", "Lecture decks", "Seminar slides", "Revision slides", "Lab briefings"],
    stepsTitle: "How a slide deck becomes flashcards",
    steps: [
      { title: "Upload the slides", body: "Drag in a .pptx (up to 8 MB free, 30 MB on Scholar) or pick a Google Slides deck from Google Drive. Slides are read in your browser as soon as you choose them; an older .ppt file is read on our servers when the deck is made.", shot: SHOTS.slides },
      { title: "Fill in what the lecturer said", body: "Slides are short on purpose, so the deck matters more than the slide. Choose written answers to make yourself supply the explanation, pick the number of cards and the difficulty, and point the deck at the topics that come up in the exam.", shot: SHOTS.generator },
      { title: "Check the cards, then study", body: "Every card is shown before you study it: edit one, have the AI rewrite it or delete it. Then review the deck on a schedule that [quizzes you](/learn), and download it as a PDF or CSV if you want a copy.", shot: SHOTS.deckResult },
    ],
    plan: {
      free: [FREE_DECK, "PowerPoint, Google Slides and OpenDocument", "Edit, rewrite and delete cards", "Unlimited reviews with spaced repetition"],
      scholar: ["100 AI decks and notes a month", "Decks up to 100 cards from a long deck", "Miso teaches the slides, out loud", "Mock exams written from your deck"],
    },
    guide: [
      { h2: "Why slides make thin flashcards, and how to fix it", paras: [
        "A slide holds the keywords, not the explanation: the explanation was said out loud in the lecture. Cards copied straight off slides test whether you recognise a term, not whether you understand it. Ask for written answers and \"why\" or \"how\" questions, and add your own notes from the lecture as pasted text in the same deck when you have them.",
        "One deck per lecture works better than one deck per module. A 40-slide lecture makes a deck you can check in a few minutes, and the cards from each week join the same review schedule.",
      ] },
      { h2: "When the slides are mostly diagrams", paras: [
        "Cards are written from the words on your slides. A slide that is only a picture, such as a labelled diagram, gives little to work from, so add a line describing it or photograph the page of the textbook that explains it: [photos of notes](/ai-flashcards) are read too.",
      ] },
      { h2: "Keep the slides, not just the cards", paras: [
        "Every file you add is kept in your library, shown slide by slide. Open it with Miso beside it to have a lecture taught section by section or summarised before the exam, as on [studying a file with AI](/chat-with-pdf). The same file can become [notes](/notes) too, without uploading it again.",
      ] },
    ],
    faqs: [
      { q: "Can I turn a PowerPoint into flashcards for free?", a: "Yes. The free plan makes one AI deck a week, up to 20 cards, from a PowerPoint or any other source. Scholar allows 100 AI decks and notes a month with up to 100 cards each." },
      { q: "Does it work with Google Slides?", a: "Yes. Pick the deck from Google Drive inside FORKSAI and it is read like a PowerPoint file. You can also download it from Google Slides as .pptx and upload that." },
      { q: "What about older .ppt files?", a: "AI Flashcards can read an older .ppt file on our servers. To open the slides themselves in your library, save them as .pptx or PDF first." },
      { q: "Are speaker notes used?", a: "The cards are written from the text on the slides. If the explanation is in the speaker notes or in what the lecturer said, paste it in as notes for the same deck." },
      { q: "Can I export the deck to Anki?", a: "Download it as a CSV and import that into Anki, or study it in FORKSAI, which schedules reviews with FSRS." },
    ],
    related: ["/pdf-to-flashcards", "/ai-flashcards", "/chat-with-pdf", "/notes", "/text-to-flashcards", "/for/university-students", "/blog/how-to-make-anki-cards", "/learn"],
    finalTitle: "Last week's lecture, in cards tonight.",
    finalLine: "Upload the slides and check your deck in a couple of minutes.",
  },
};

Object.assign(FEATURE_PAGES, examFlashcardPages({ SHOTS }));

export const FEATURE_PATHS = Object.keys(FEATURE_PAGES);

// Next metadata for a feature page, from its entry.
export function featureMetadata(path) {
  const p = FEATURE_PAGES[path];
  const url = `https://forksai.app${path}`;
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: "FORKSAI",
      title: p.title,
      description: p.description,
      url,
      images: [{ url: p.shot.src, width: p.shot.w, height: p.shot.h, alt: p.shot.alt }],
    },
    twitter: { card: "summary_large_image", title: p.title, description: p.description, images: [p.shot.src] },
  };
}
