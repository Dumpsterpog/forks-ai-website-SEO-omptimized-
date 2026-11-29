// The one offer under each calculator's result: the next step a student who
// just used it most likely needs, opening that page of the app (goToDashboard
// with a path). Drawn by components/ToolOffer.jsx. A new student meets
// onboarding first and lands on the page after it.
//
// Added 28 Nov 2026: the calculators had about 1,900 search impressions a week
// and their only way into the app was a general box at the very bottom.

export const TOOL_OFFERS = {
  "/negative-marking-calculator": {
    heading: "Now try it on a real paper, marked this way.",
    body: "Sit a full past paper on the clock, with the exam's own negative marking, free. You get your score, every wrong answer and what it cost you.",
    buttons: [
      { label: "JEE Main papers", path: "/papers/jee-main" },
      { label: "NEET UG papers", path: "/papers/neet-ug" },
      { label: "CUET UG papers", path: "/papers/cuet-ug" },
      { label: "All exams", path: "/papers" },
    ],
    note: "Sitting papers is free. No card needed.",
    link: { label: "Or read the previous year papers first", href: "/past-papers" },
  },
  "/attendance-calculator": {
    heading: "Missed a few lectures? Catch up from the slides.",
    body: "Upload the lecture PDF or slides you missed and FORKSAI turns them into flashcards you can review in ten minutes a day.",
    buttons: [{ label: "Make flashcards from my slides", path: "/aiflashcard" }],
    note: "One free AI deck every week. No card needed.",
  },
  "/marks-percentage-calculator": {
    heading: "Want a higher percentage next time?",
    body: "Put your exam date in and FORKSAI spreads your chapters over the days left, with flashcards made from your own notes and a review each day.",
    buttons: [{ label: "Make flashcards from my notes", path: "/aiflashcard" }, { label: "Plan to my exam", path: "/exam" }],
    note: "Free to start. No card needed.",
  },
  "/final-grade-calculator": {
    heading: "Know the score you need. Now plan for it.",
    body: "Add your final's date and FORKSAI spreads every card over the days left, keeping the last stretch for revision.",
    buttons: [{ label: "Plan to my final", path: "/exam" }, { label: "Make flashcards", path: "/aiflashcard" }],
    note: "Free to start. No card needed.",
  },
  "/gpa-calculator": {
    heading: "Raise next semester's GPA one lecture at a time.",
    body: "Turn each lecture's slides into a deck the day you get them, and ten minutes of reviews a day keeps it in your head for the exam.",
    buttons: [{ label: "Make flashcards from a lecture", path: "/aiflashcard" }],
    note: "One free AI deck every week. No card needed.",
  },
  "/cgpa-to-percentage-calculator": {
    heading: "Studying for the next semester already?",
    body: "Upload your notes or slides and FORKSAI writes the flashcards, then quizzes you on them until they stick.",
    buttons: [{ label: "Make flashcards free", path: "/aiflashcard" }],
    note: "One free AI deck every week. No card needed.",
  },
  "/sgpa-to-cgpa-calculator": {
    heading: "Studying for the next semester already?",
    body: "Upload your notes or slides and FORKSAI writes the flashcards, then quizzes you on them until they stick.",
    buttons: [{ label: "Make flashcards free", path: "/aiflashcard" }],
    note: "One free AI deck every week. No card needed.",
  },
  "/study-planner": {
    heading: "Let FORKSAI keep the plan for you.",
    body: "Add your exam date and decks, and FORKSAI works out each day's cards, moves them when you miss a day and keeps the last fifth for revision.",
    buttons: [{ label: "Plan to my exam", path: "/exam" }],
    note: "Free to start. No card needed.",
  },
  "/pomodoro-timer": {
    heading: "Spend the next 25 minutes answering, not rereading.",
    body: "Start a review that quizzes you on your own flashcards, with a focus timer built in.",
    buttons: [{ label: "Start a review", path: "/" }, { label: "Make a deck first", path: "/aiflashcard" }],
    note: "Reviews are free, with no limit.",
  },
};
