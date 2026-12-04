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
  "/blog/quizlet-alternative": { title: "Quizlet alternative", line: "Bring your Quizlet sets across and keep studying." },
  "/blog/anki-alternative": { title: "Anki alternative", line: "Import .apkg decks and keep spaced repetition." },
  "/blog/how-to-make-anki-cards": { title: "How to make Anki cards", line: "Card types, and a faster way to write them." },
  "/remnote-alternative": { title: "RemNote alternative", line: "Notes and flashcards from the same material." },
  "/forksai-vs-remnote": { title: "FORKSAI vs RemNote", line: "Side by side, including where RemNote is better." },
  "/forksai-vs-notion": { title: "FORKSAI vs Notion", line: "A notes app against a study app." },
  "/blog/remnote-vs-notion": { title: "RemNote vs Notion", line: "Which one suits studying." },
  "/flashcards-and-notes-app": { title: "Flashcards and notes in one app", line: "One library for decks and notes." },
  // Students
  "/for/university-students": { title: "For university students", line: "Lecture slides to a deck, one lecture at a time." },
  "/for/medical-students": { title: "For medical students", line: "High-volume facts, kept on a schedule." },
  "/for/high-school-students": { title: "For high school students", line: "GCSE, A-level, AP and board exam revision." },
  "/blog/best-flashcard-app-medical-school": { title: "Best flashcard app for medical school", line: "What to look for, compared honestly." },
  "/blog/ai-study-tool-nursing-students": { title: "AI study tools for nursing students", line: "NCLEX-style practice from your notes." },
};

// The shared footer's columns. Order is the order shown.
export const FOOTER_COLUMNS = [
  { label: "Make", links: ["/ai-flashcards", "/pdf-to-flashcards", "/powerpoint-to-flashcards", "/notes", "/ai-summarizer", "/flashcards", "/text-to-flashcards"] },
  { label: "Study", links: ["/learn", "/ai-study-tools", "/chat-with-pdf", "/flashcard-decks", "/android", "/blog/active-recall", "/blog/fsrs-vs-sm2"] },
  { label: "Exams", links: ["/past-papers", "/study-planner", "/negative-marking-calculator", "/marks-percentage-calculator", "/gpa-calculator", "/attendance-calculator", "/blog/exam-prep", "/blog/study-schedule"] },
  { label: "Compare", links: ["/blog/quizlet-alternative", "/blog/anki-alternative", "/remnote-alternative", "/blog/remnote-vs-notion", "/forksai-vs-remnote", "/forksai-vs-notion", "/flashcards-and-notes-app"] },
  { label: "Students", links: ["/for/university-students", "/for/medical-students", "/for/high-school-students", "/blog/best-flashcard-app-medical-school", "/blog/ai-study-tool-nursing-students", "/resources/student-study-kit"] },
];

// Short labels for the footer, where the long titles would wrap.
export const FOOTER_LABEL = {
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
  "/blog/quizlet-alternative": "Quizlet alternative",
  "/blog/anki-alternative": "Anki alternative",
  "/remnote-alternative": "RemNote alternative",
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
};

export function pageLink(href) {
  const p = PAGES[href];
  if (!p) throw new Error(`siteLinks: no page for ${href}`);
  return { href, ...p };
}
