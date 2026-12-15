// One map of the site's own pages, for the shared footer, the "Keep going"
// links on every feature page and the sitemap's feature list. A page added
// here reaches all three, so internal links never drift from what exists.
//
// Every href must be a page that is built (app/<path>/page.js or a blog
// slug). `line` is the short reason to click, written for a student.

export const PAGES = {
  // Make study material
  "/ai-flashcards": { title: "AI flashcard generator", line: "Flashcards from a PDF, slides, photos of notes or a topic." },
  "/pdf-to-flashcards": { title: "PDF to flashcards", line: "Upload a lecture PDF or a scanned chapter and get a deck." },
  "/powerpoint-to-flashcards": { title: "PowerPoint to flashcards", line: "Lecture slides, Google Slides included, to a deck." },
  "/text-to-flashcards": { title: "Text to flashcards", line: "Paste Q and A lines and export to CSV, Anki or print." },
  "/notes": { title: "AI notes maker", line: "Cornell, outline, revision sheet and three more note styles." },
  "/ai-summarizer": { title: "AI PDF summarizer", line: "A chapter cut down to what you need to revise." },
  "/flashcards": { title: "Online flashcard maker", line: "Make, import and study your own decks, free." },
  // Study
  "/learn": { title: "Study modes", line: "Reviews that quiz you four ways, plus learn, test and swipe." },
  "/ai-study-tools": { title: "AI study tools", line: "The AI tutor, mock exams, past papers and Quick Study." },
  "/chat-with-pdf": { title: "Study a PDF with AI", line: "Your file beside Miso: lessons, summaries, a quiz and cards." },
  "/flashcard-decks": { title: "Free flashcard decks", line: "Decks other students made public, by subject." },
  "/android": { title: "Android app", line: "FORKSAI on your phone, with offline reviews." },
  // Exams and planning
  "/past-papers": { title: "Previous year papers", line: "JEE Main, NEET, CUET and more, free to read and sit." },
  "/study-planner": { title: "Exam study planner", line: "How many pages or cards a day until your exam." },
  "/pomodoro-timer": { title: "Pomodoro study timer", line: "25 minutes on, 5 off, in your browser." },
  "/negative-marking-calculator": { title: "Negative marking calculator", line: "What 1/3 or 0.25 negative marking does to your score." },
  "/marks-percentage-calculator": { title: "Marks to percentage", line: "Every subject's marks to one overall percentage." },
  "/gpa-calculator": { title: "GPA calculator", line: "Weighted GPA from grades and credit hours." },
  "/attendance-calculator": { title: "Attendance calculator", line: "Classes to attend to reach 75%, or how many you can skip." },
  "/tools": { title: "All free student tools", line: "Calculators, PDF and image tools in one place." },
  // Guides
  "/blog/active-recall": { title: "Active recall guide", line: "Answer before you look, and why it works." },
  "/blog/fsrs-vs-sm2": { title: "FSRS vs SM-2", line: "The two scheduling algorithms compared." },
  "/blog/exam-prep": { title: "Exam prep guide", line: "A plan for the weeks before an exam." },
  "/blog/study-schedule": { title: "Build a study schedule", line: "A week of revision you can keep to." },
  "/resources/student-study-kit": { title: "Free student study kit", line: "A revision plan, card checklist and mistake log." },
  // Compare
  "/quizlet-alternative": { title: "Quizlet alternatives", line: "Eight options compared, free and with AI." },
  "/blog/anki-alternative": { title: "Anki alternative", line: "Import .apkg decks and keep spaced repetition." },
  "/blog/how-to-make-anki-cards": { title: "How to make Anki cards", line: "Card types, and a faster way to write them." },
  "/remnote-alternative": { title: "RemNote alternatives", line: "Seven options compared, free and with AI." },
  "/forksai-vs-remnote": { title: "FORKSAI vs RemNote", line: "Side by side, including where RemNote is better." },
  "/forksai-vs-notion": { title: "FORKSAI vs Notion", line: "A notes app against a study app." },
  "/blog/remnote-vs-notion": { title: "RemNote vs Notion", line: "Which one suits studying." },
  "/flashcards-and-notes-app": { title: "Flashcards and notes in one app", line: "One library for decks and notes." },
  // Exam flashcards, added 6 Dec 2026
  "/flashcards/neet-biology": { title: "NEET biology flashcards", line: "Cards from your NCERT chapters and notes." },
  "/flashcards/neet-chemistry": { title: "NEET chemistry flashcards", line: "Reactions, trends and numericals, checked by you." },
  "/flashcards/jee-main-physics": { title: "JEE Main physics flashcards", line: "Formulas, units and the idea behind each." },
  "/flashcards/jee-main-maths": { title: "JEE Main maths flashcards", line: "Identities, standard results and methods." },
  // Students
  "/for/university-students": { title: "For university students", line: "Lecture slides to a deck, one lecture at a time." },
  "/for/medical-students": { title: "For medical students", line: "High-volume facts, kept on a schedule." },
  "/for/high-school-students": { title: "For high school students", line: "GCSE, A-level, AP and board exam revision." },
  "/blog/best-flashcard-app-medical-school": { title: "Best flashcard app for medical school", line: "What to look for, compared honestly." },
  "/blog/ai-study-tool-nursing-students": { title: "AI study tools for nursing students", line: "NCLEX-style practice from your notes." },
  // Added 4 Dec 2026: the AI tutor page, the comparisons, guides, answers
  // and the pages that describe FORKSAI itself.
  "/ai-tutor": { title: "AI tutor for your PDFs", line: "Miso teaches your chapter section by section, out loud." },
  "/compare": { title: "All comparisons", line: "FORKSAI against Quizlet, Gizmo, Anki, RemNote and Notion." },
  "/forksai-vs-quizlet": { title: "FORKSAI vs Quizlet", line: "Your own notes or a library of sets, and the prices." },
  "/forksai-vs-gizmo": { title: "FORKSAI vs Gizmo", line: "A tutor that teaches, or a game-like phone app." },
  "/forksai-vs-anki": { title: "FORKSAI vs Anki", line: "Same FSRS scheduling; who writes the cards." },
  "/best-ai-study-tools": { title: "Best AI study tools", line: "Twelve tools sorted by the job each does best." },
  "/best-ai-flashcard-generators": { title: "Best AI flashcard generators", line: "Which read your PDFs and let you check the cards." },
  "/ai-tools-for-medical-students": { title: "AI tools for medical students", line: "Decks, question banks and lecture material." },
  "/ai-exam-preparation-tools": { title: "AI exam preparation tools", line: "Past papers, mock exams, tutors and a plan." },
  "/answers": { title: "Straight answers", line: "Short answers to what students ask about AI study tools." },
  "/answers/best-ai-tool-pdf-to-flashcards": { title: "Best AI tool for PDF to flashcards", line: "The options, and where FORKSAI fits." },
  "/answers/ai-study-tools-with-spaced-repetition": { title: "AI tools with spaced repetition", line: "Which schedule your reviews, and which do not." },
  "/answers/best-quizlet-alternative-for-university": { title: "Best Quizlet alternative for university", line: "It depends on why you are leaving." },
  "/answers/ai-flashcards-from-powerpoint": { title: "Flashcards from PowerPoint with AI", line: "Yes, and how to get good cards from slides." },
  "/answers/which-ai-tool-teaches-a-whole-pdf": { title: "Which AI can teach a whole PDF", line: "A planned lesson, or a chat you lead." },
  "/answers/best-ai-tool-for-university-exams": { title: "Best AI tool for university exams", line: "Understand, remember, practise." },
  "/answers/ai-tutor-and-exam-simulator": { title: "AI tutor and exam simulator in one", line: "Where to find both." },
  "/answers/ai-flashcards-vs-traditional-flashcards": { title: "AI vs traditional flashcards", line: "What changes and what does not." },
  "/answers/lecture-pdfs-to-flashcards-and-practice-exams": { title: "Lecture PDFs to flashcards and exams", line: "One upload, cards and a practice exam." },
  "/about": { title: "What FORKSAI is", line: "The product, the plans and what it does not do." },
  "/docs": { title: "Docs", line: "How every part of FORKSAI works." },
  "/ask-miso": { title: "How to use Ask Miso", line: "Every command, good answers, and reporting a wrong one." },
  "/faq": { title: "FAQ", line: "Plans, features, account and troubleshooting." },
  "/changelog": { title: "What's new", line: "Every FORKSAI release, newest first." },
};

// The shared footer's columns. Order is the order shown.
export const FOOTER_COLUMNS = [
  { label: "Make", links: ["/ai-flashcards", "/pdf-to-flashcards", "/powerpoint-to-flashcards", "/notes", "/ai-summarizer", "/flashcards", "/text-to-flashcards"] },
  { label: "Study", links: ["/ai-tutor", "/learn", "/ai-study-tools", "/chat-with-pdf", "/flashcard-decks", "/android", "/blog/active-recall", "/blog/fsrs-vs-sm2"] },
  { label: "Exams", links: ["/past-papers", "/study-planner", "/negative-marking-calculator", "/marks-percentage-calculator", "/gpa-calculator", "/attendance-calculator", "/blog/exam-prep", "/blog/study-schedule", "/flashcards/neet-biology", "/flashcards/neet-chemistry", "/flashcards/jee-main-physics", "/flashcards/jee-main-maths"] },
  { label: "Compare", links: ["/forksai-vs-quizlet", "/forksai-vs-anki", "/forksai-vs-gizmo", "/forksai-vs-remnote", "/forksai-vs-notion", "/quizlet-alternative", "/remnote-alternative", "/best-ai-study-tools", "/best-ai-flashcard-generators", "/compare"] },
  { label: "Students", links: ["/for/university-students", "/for/medical-students", "/for/high-school-students", "/blog/best-flashcard-app-medical-school", "/blog/ai-study-tool-nursing-students", "/resources/student-study-kit"] },
];

// Short labels for the footer, where the long titles would wrap.
export const FOOTER_LABEL = {
  "/flashcards/neet-biology": "NEET biology cards",
  "/flashcards/neet-chemistry": "NEET chemistry cards",
  "/flashcards/jee-main-physics": "JEE physics cards",
  "/flashcards/jee-main-maths": "JEE maths cards",
  "/ai-flashcards": "AI flashcards",
  "/pdf-to-flashcards": "PDF to flashcards",
  "/powerpoint-to-flashcards": "PowerPoint to flashcards",
  "/chat-with-pdf": "Study a PDF with AI",
  "/notes": "AI notes",
  "/ai-summarizer": "AI summarizer",
  "/flashcards": "Flashcard maker",
  "/text-to-flashcards": "Text to flashcards",
  "/learn": "Study modes",
  "/ai-study-tools": "AI tutor and tools",
  "/flashcard-decks": "Free decks",
  "/android": "Android app",
  "/blog/active-recall": "Active recall",
  "/blog/fsrs-vs-sm2": "FSRS vs SM-2",
  "/past-papers": "Past papers",
  "/study-planner": "Study planner",
  "/negative-marking-calculator": "Negative marking",
  "/marks-percentage-calculator": "Marks to percentage",
  "/gpa-calculator": "GPA calculator",
  "/attendance-calculator": "Attendance calculator",
  "/blog/exam-prep": "Exam prep guide",
  "/blog/study-schedule": "Study schedule",
  "/quizlet-alternative": "Quizlet alternatives",
  "/blog/anki-alternative": "Anki alternative",
  "/remnote-alternative": "RemNote alternatives",
  "/forksai-vs-remnote": "FORKSAI vs RemNote",
  "/forksai-vs-notion": "FORKSAI vs Notion",
  "/blog/remnote-vs-notion": "RemNote vs Notion",
  "/flashcards-and-notes-app": "Flashcards and notes",
  "/for/university-students": "University students",
  "/for/medical-students": "Medical students",
  "/for/high-school-students": "High school students",
  "/blog/best-flashcard-app-medical-school": "Best app for med school",
  "/blog/ai-study-tool-nursing-students": "Nursing students",
  "/resources/student-study-kit": "Study kit",
  "/ai-tutor": "AI tutor",
  "/compare": "All comparisons",
  "/forksai-vs-quizlet": "FORKSAI vs Quizlet",
  "/forksai-vs-gizmo": "FORKSAI vs Gizmo",
  "/forksai-vs-anki": "FORKSAI vs Anki",
  "/best-ai-study-tools": "Best AI study tools",
  "/best-ai-flashcard-generators": "Best AI flashcard makers",
  "/ai-tools-for-medical-students": "AI for med students",
  "/ai-exam-preparation-tools": "AI exam prep tools",
  "/answers": "Answers",
  "/about": "About FORKSAI",
};

export function pageLink(href) {
  const p = PAGES[href];
  if (!p) throw new Error(`siteLinks: no page for ${href}`);
  return { href, ...p };
}
