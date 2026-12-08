import ArticlePage, { articleJsonLd, articleMetadata, JsonLd } from "@/components/site/ArticlePage";
import { BRAND } from "@/lib/forksaiFacts";

// The guide behind "Miso is AI and can make mistakes. How to use Miso" under
// Ask Miso's chat in the app (AskTools.jsx MistakesLine, Dec 2026): what Ask
// Miso is, that it can be wrong, every command, how to get good answers and
// how to report a bad one. When the app's commands (src/utils/askCommands.js)
// or limits (lib/user/ask.js ASK_LIMITS) change, change them here.

const UPDATED = "2026-12-06";
const REPORT = "https://dashboard.forksai.app/support?subject=Ask%20Miso%3A%20";

const page = {
  path: "/ask-miso",
  crumb: "Ask Miso",
  title: "Ask Miso: How to Use FORKSAI's Study Chat (Beta)",
  description: "How to use Ask Miso, FORKSAI's study chat: every command, how to get good answers from your own decks, notes and files, what the free plan includes, and how to report a wrong answer.",
  kicker: "Ask Miso · Beta",
  h1: "How to use Ask Miso",
  lead: "Ask Miso is the box at the top of your Today page. Ask him about anything you're studying and he answers from your own decks, notes and files first. It's in beta, so here is how to get the best from it, and what to do when he gets something wrong.",
  updated: UPDATED,
  toc: true,
  sections: [
    { id: "what", h2: "What Ask Miso does", blocks: [
      "Type a question, a topic or a command into the box. Miso looks through your library for what matches, answers from it, and shows which deck, note or file the answer came from. When your library has nothing on it, he answers from what he knows and says so.",
      "He can also find a topic across everything you've saved, quiz you from your own cards, plan your week or month to your exam, set you a timed mock exam or a past paper, solve a photo of a question step by step, make flashcards or notes, and start today's review, all without leaving the chat.",
      "Your chats are saved to your account and show under **Chats** on every device you sign in on. Rename or delete one from its row.",
    ] },
    { id: "mistakes", h2: "Miso is AI and can make mistakes", blocks: [
      "Miso writes his answers with an AI model, and AI can be wrong while sounding sure. He is most often wrong about exact numbers, dates, names and the steps of a long calculation, and about anything your own material doesn't cover.",
      [
        "**Check the source.** Each answer names the deck, note or file it used. Tap it to read the original.",
        "**Your material wins.** If Miso says one thing and your lecture notes, syllabus or teacher say another, go with them.",
        "**Ask him to show the working.** \"Explain step by step\" makes a mistake easier to spot.",
        "**Don't use him for decisions about your health, money or legal matters.** He's a study partner, not a professional.",
      ],
      { note: "To answer, Miso sends your question and the parts of your library that match it to an AI model. Nothing is shared with other students. Read more in the [Privacy Policy](/privacy-policy)." },
    ] },
    { id: "commands", h2: "Commands", blocks: [
      "Type **/** in the box to see every command, then pick one with the arrow keys and Enter, or keep typing. You can also just say it in plain words: \"quiz me on Electric circuits\" or \"make flashcards on the Krebs cycle\" work the same.",
      { table: {
        caption: "Ask Miso's commands",
        head: ["Command", "What it does", "Try"],
        rows: [
          ["/teach", "Finds the topic in your decks, notes and files and shows what they say. Then Miso can explain it simply, or start a full lesson with the AI tutor.", "/teach photosynthesis"],
          ["/quiz", "Five quick questions from your own cards, marked as you go. Name a deck or a topic, or leave it blank to pick a deck.", "/quiz Electric circuits"],
          ["/find", "Every place a word or topic appears in your library, with the matching lines. Tap one to open it.", "/find Krebs cycle"],
          ["/cards", "Makes a flashcard deck from a topic, a file, pasted notes or a web link. Miso asks what to use and how many cards.", "/cards second law of thermodynamics"],
          ["/notes", "Makes notes in the style you pick: structured, Cornell, outline, revision sheet and more.", "/notes Ohm's law"],
          ["/plan", "A plan for your week or the next five weeks, worked back from your exam dates over your own cards and reviews. Take a day off and its cards move to the next study day. It's the same plan as your exam page.", "/plan month"],
          ["/exam", "A timed mock exam from your own cards, marked when you hand in, with the ones you missed and a lesson on them. If your exam has past papers in FORKSAI, it offers those too.", "/exam Biology"],
          ["/stats", "Your study at a glance: streak, cards due, recall, today's XP and what's in your library.", "/stats"],
          ["/review", "Starts a review of the cards due today.", "/review"],
        ],
      } },
      { note: "**/quiz**, **/find**, **/plan**, **/exam**, **/stats** and **/review** run on your own cards and library, so they never use up your questions, on any plan." },
      { h3: "A photo of a question" },
      "Stuck on a question in a book or worksheet? Tap the + in the box and choose Photos of a question (up to 5, so a question over two pages works), or paste a screenshot, and add a note if you like (\"just part b\"). Miso writes out what he read, works through it step by step, gives the answer and the mistake to avoid. If he misread something, tell him what it says. Photo questions are part of Scholar.",
      "The photo is shrunk on your phone before it's sent, and it isn't kept with the chat.",
    ] },
    { id: "tips", h2: "Getting good answers", blocks: [
      [
        "**Give Miso your material.** He's best on what you've added. Tap the + to add a PDF, Word file or slides (Scholar can add up to 5 at once), paste your notes, or paste a link to a page, and he reads it the way AI Flashcards does.",
        "**Name the deck or file.** \"Explain the hardest idea in Design of Springs\" beats \"explain springs\".",
        "**Ask for one thing at a time.** A short, specific question gets a sharper answer than three questions at once.",
        "**Follow up.** \"Explain it simpler\", \"give me another example\" or \"how is this examined?\" carry on from his last answer.",
        "**Learn, then test.** After /teach, tap Quiz me on these. Getting a question wrong is the fastest way to find what didn't stick.",
        "**Turn a good answer into cards.** Ask him to make flashcards from it, so it comes back in your reviews.",
        "**Keep it to your studies.** Miso stays on what you're learning and politely skips anything else.",
      ],
    ] },
    { id: "plans", h2: "What's free", blocks: [
      { table: {
        head: ["", "Free", "Scholar"],
        rows: [
          ["Questions to Miso", "3 a day", "60 a day"],
          ["Photos of a question", "Not included", "20 a day, up to 5 photos each"],
          ["Files at once", "1", "Up to 5"],
          ["/quiz, /find, /plan, /exam, /stats, /review", "Unlimited", "Unlimited"],
          ["Flashcards made in the chat", "Your free AI deck each week", "Same as AI Flashcards"],
          ["Notes made in the chat", "Your one free set of AI notes", "Same as AI Notes"],
          ["Full lessons from /teach", "Your free AI tutor minute", "Every lesson, with voice"],
        ],
      } },
      "Questions reset at midnight. A photo question is also one of the day's questions. Making cards and notes in the chat uses the same allowance as the AI Flashcards and AI Notes pages, not an extra one.",
    ] },
    { id: "report", h2: "Report a wrong or strange answer", blocks: [
      "Ask Miso is in beta, and your reports are how it gets better. If he got something wrong, made something up, misread your file, or answered something he shouldn't have:",
      [
        "**Tap Report under the answer.** Pick what went wrong and, if you know it, say what the right answer is. Your question and Miso's answer are sent with it, so you don't have to copy anything.",
        `**For anything bigger**, open a support ticket: [report a problem](${REPORT}). It opens with the subject started for you.`,
      ],
      `Can't get into the app? Email [${BRAND.email}](mailto:${BRAND.email}). A person reads every report.`,
    ] },
  ],
  faqs: [
    { q: "Is Ask Miso the same as the AI tutor?", a: "No. Ask Miso is a quick chat for questions, finding things and short quizzes. The AI tutor teaches a whole PDF section by section on a whiteboard, out loud. /teach can start a tutor lesson when you want the full version." },
    { q: "Can Miso see my other chats or other students' files?", a: "He uses your own library and the chat you're in. He never sees other students' decks, notes or files." },
    { q: "Why did Miso say he can't help with that?", a: "Ask Miso stays on your studies. Questions about something else, or requests to write code, get a short reply instead of an answer." },
    { q: "Will my chats be deleted?", a: "Your chats stay until you delete them. Deleting your account deletes them too." },
  ],
  related: ["/docs", "/ai-tutor", "/faq", "/ai-flashcards"],
  cta: { title: "Ask Miso about your own notes.", line: "Add a PDF or a deck and ask him anything about it. Free to start.", button: "Open FORKSAI", path: "/" },
};

export const metadata = articleMetadata(page);

export default function AskMisoPage() {
  return (
    <>
      <JsonLd data={articleJsonLd(page)} />
      <ArticlePage page={page} />
    </>
  );
}
