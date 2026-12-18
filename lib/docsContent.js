// The FORKSAI documentation (/docs), rewritten 4 Dec 2026 from how the app
// works today (the app repo's CLAUDE.md). The earlier docs described features
// that no longer exist (a separate quiz generator, Throw Cards, a 1-day plan)
// and said scanned PDFs could not be read and files were not kept, both now
// untrue. When the app changes, change the section here.

import { PRICES } from "@/lib/pricing";
import { FREE_PLAN, SCHOLAR_PLAN, BRAND } from "@/lib/forksaiFacts";

const Y = PRICES.yearly;

export const DOCS_UPDATED = "2026-12-08";

export const DOCS_SECTIONS = [
  { id: "what", h2: "What FORKSAI is", blocks: [
    BRAND.oneLine,
    "You bring the material: lecture PDFs, slides, Word documents, photos of your notes, a web page, or just a topic. FORKSAI turns it into what you need at each stage: a lesson when a topic is new, flashcards once it makes sense, and mock exams and past papers before the exam. Reviews on a spaced repetition schedule keep it in your head until the day.",
  ] },
  { id: "start", h2: "Getting started", blocks: [
    { h3: "Sign in" },
    "Open [dashboard.forksai.app](https://dashboard.forksai.app) and continue with Google. Accounts made earlier with an email and password still sign in the same way. FORKSAI is for anyone aged 13 or over.",
    "If Google refuses to sign you in inside TikTok, Instagram or another app's built-in browser, that is Google's rule, not FORKSAI's: FORKSAI offers to open the page in Chrome or Safari, where sign-in works.",
    { h3: "The first few questions" },
    "Miso asks what you are studying, your exam date if you have one, and how many minutes a day you have. The answers set your sample lesson, your daily goal and how many new cards a session brings in. Then pick how to start: have Miso teach a PDF, make AI flashcards from a PDF or a topic, or try a sample lesson.",
    { h3: "Your Today page" },
    "The dashboard opens on today: the cards due and how long they will take, rings for cards cleared, your daily XP goal and the days studied this week, and a short plan for the day built from your own cards. Start review is the one big button.",
  ] },
  { id: "add", h2: "Adding material", blocks: [
    "Press **Add** in the sidebar. Drop a file into the box at the top, or pick one, and choose what to do with it: study it with Miso, make flashcards, make notes, or just save it to your library. Under the box are four ways to start from scratch: AI Flashcards, AI Notes, notes you write yourself and flashcards you write yourself, plus Import for Quizlet, Anki and CSV decks.",
    "Files that open in FORKSAI: PDF (scanned ones too), Word (.docx), PowerPoint (.pptx), OpenDocument (.odt, .odp), and text or Markdown. Older .doc and .ppt files need saving as .docx, .pptx or PDF first, except that AI Flashcards can read an old .ppt directly. Files can be up to 8 MB on the free plan. On Scholar they can be up to 30 MB in AI Flashcards and AI Notes, and 25 MB in your library and the AI tutor.",
  ] },
  { id: "flashcards", h2: "AI flashcards", blocks: [
    "AI Flashcards writes a deck from your material in four steps.",
    [
      "**Add material:** upload a file or pick one from Google Drive or your library, paste notes, add up to 10 photos of pages, paste a web link, or type a topic. A topic becomes a one-page study sheet you read first, then the deck is written from it.",
      "**Deck blueprint:** how many cards, how hard, which question types (concepts, numericals, definitions, applications, lab methods, multiple choice with 3 to 6 options, with or without more than one right answer), and an exam style such as NEET, JEE, USMLE, MCAT, SAT, AP, A-Levels or IB.",
      "**AI focus:** FORKSAI lists the topics, formulas and dates it found in your material; pick the ones that matter and add your own instruction.",
      "**Generate:** cards appear in batches as they are written; a long deck takes a minute or two.",
    ],
    "The finished deck opens with a card that flips, a Quiz me round and every card listed underneath. Edit any card in place, have the AI rewrite a weak one (10 rewrites a deck) or delete it; every change is saved to your library at once. Read the deck once before you study it: AI can make mistakes, most often with numbers and names.",
    "Scanned pages and photos are read with text recognition on your device; pages it barely reads, such as handwriting, are transcribed by the AI before the cards are written.",
    { note: `On the free plan you get one AI deck a week, up to 20 cards of the theoretical question types. A generation that fails never uses up your deck. Scholar makes 100 AI decks and notes a month, up to 100 cards each.` },
  ] },
  { id: "files", h2: "Your files and Study with Miso", blocks: [
    "Every file you add is kept under **Files** in your library, so you never upload it twice. Open one and it shows on the left with Miso's panel on the right, in five tabs:",
    [
      "**Tutor:** start or carry on a lesson on any section.",
      "**Quiz:** make a mock exam from the whole file or one section.",
      "**Cards:** make a deck from the whole file, one section, or just your highlights.",
      "**Summary:** a summary of the whole file, with key ideas, terms and exam tips, and with Scholar a summary of any section. Made once and kept.",
      "**Explain it:** explain a section back in your own words and see what you missed.",
    ],
    "Select text on a page to highlight it, mark it important or copy it. With Scholar you can also have a passage explained, ask Miso questions answered from the file's own pages (with the page), and ask across all your files at once from the Files tab.",
    { note: "The free plan keeps 3 of your own files; Scholar keeps up to 20. Deleting a file deletes its summaries, highlights and lessons with it." },
  ] },
  { id: "tutor", h2: "Miso, the AI tutor", blocks: [
    "Upload a PDF on the AI Tutor page (or open a file and choose Tutor). Miso splits it into sections and teaches one at a time on a whiteboard, out loud: why it matters, the idea in plain words, the exact definition, an example worked line by line, the mistake students make, an exam tip, and a question to check you followed. He shows figures from your PDF and draws diagrams and circuits.",
    [
      "Get a question wrong and he explains it another way, with a new question.",
      "Use the quick asks under the caption (Explain it simpler, Another example, How is this examined?) or type your own question.",
      "Draw, highlight and write on the board yourself; your marks are saved with the lesson.",
      "At the end of a section, explain it back to Miso and he tells you what you missed. The section's questions are saved as flashcards.",
      "Mute him at any time, or set his voice in Settings, Sound.",
    ],
    "No PDF to hand? Try a sample lesson: the heart, electric circuits or Pythagoras' theorem.",
    { note: "Every account gets one minute of the tutor on its own PDF, plus the sample lessons. Scholar teaches every PDF in full, with voice. Free accounts can also try the tutor on one card from the study screen." },
  ] },
  { id: "notes", h2: "Notes", blocks: [
    "**AI Notes** writes notes from the same sources as AI Flashcards, in one of six styles: structured, Cornell, narrative, outline, revision sheet, or questions and answers. Pick the detail level, what to emphasise and your exam, and add your own instruction. The notes open as an editable page with a contents list; print them, save as PDF, download the text, or press **Make flashcards** to turn them into a deck.",
    "To write your own, choose Notes in the Add menu and start from a blank page or a template.",
    { note: "The free plan includes one set of AI notes. Scholar includes them in its 100 AI decks and notes a month." },
  ] },
  { id: "reviews", h2: "Reviews and spaced repetition", blocks: [
    "Each card is scheduled with **FSRS-6**, the open-source spaced repetition algorithm that predicts when you are about to forget. After about 400 graded reviews, FORKSAI also fits your intervals to how fast you forget (Settings, Studying, Memory).",
    "A review asks each card instead of just showing it:",
    [
      "**Pick from four** while a card is new or shaky; the wrong answers come from your own deck. Keys 1 to 4 pick.",
      "**Type the answer** once you know it. Capitals, accents, plurals and small typos are forgiven, and an answer that looks wrong is checked by AI for meaning before it is marked.",
      "**Fill in the blank** when the answer is long: one key term is hidden.",
    ],
    "Your answer suggests a rating (Forgot, Hard, Got it, Easy); press Enter to take it. To flip cards the classic way instead, turn off **Quiz me in reviews** on the study screen.",
    "A card missed again and again shows on the finish screen with **Rewrite**: the AI suggests smaller cards and a memory hook, and nothing changes until you accept (3 a week on the free plan). Give cards a colour (top priority, important, worth knowing, revise later, tricky) and study just one colour.",
    { h3: "Other ways to study a deck" },
    "Learn it (flip through), Test yourself (a quiz round), Fill in the blanks, Swipe it, Against the clock, and just the cards you keep missing are free. The AI ways are the AI tutor, Explain it back, mock exams, mind maps and case studies; the free plan includes one try of each (one card with the tutor, one with Explain it back, one mock exam and one mind map), and case studies are Scholar only. A focus timer can run beside any session.",
  ] },
  { id: "exams", h2: "Exams, mock exams and past papers", blocks: [
    { h3: "Your exam plan" },
    "Set your exam's name and date on the Exam page. FORKSAI spreads the new cards over the days left, brings each back as it comes due, keeps the last fifth of the days for a final pass, and shows it all on a calendar, with more than one exam in its own colour. Mark a day you cannot study and its cards move to the next day. Add your syllabus and today's topic shows with a button to study or make cards on it.",
    { h3: "Mock exams" },
    "Miso writes a multiple-choice paper of 10, 15 or 20 questions from a PDF (whole or one section) or from a deck, mixed, easier or harder, with the mistakes students make as the wrong options. It is marked with the right answer and the reason for every question and the topics to go over; Miso can then teach the ones you got wrong. Send a friend a link to challenge your score.",
    { h3: "Past papers" },
    "Under **Past papers**, sit official papers for exams that publish them (JEE Main, NEET UG, CUET UG, JEE Advanced, GATE, UPSC Prelims, CLAT and more) and same-style papers for exams that do not (such as USMLE and MCAT). Sitting is like the computer-based test: subjects along the top, a clock, a question grid, mark for review, numerical answers typed, negative marking. Your answers are saved as you go. The review shows your score by subject and every answer against the right one. FORKSAI is not affiliated with any exam body.",
    { note: "Sitting past papers is free. Ask Miso why is free 3 times, then Scholar. A new paper written by Miso in your exam's pattern is free once a month. Free accounts get one mock exam from their own material." },
  ] },
  { id: "quick", h2: "Quick Study", blocks: [
    "Ten questions from anything you paste, upload or pick, in a few minutes, without making a deck: multiple choice, typed answers, matching or a speed round. Good for checking yourself straight after reading. The free plan includes two sessions a week; Scholar has no limit.",
  ] },
  { id: "library", h2: "Your library", blocks: [
    [
      "**My Library** holds decks, notes, files, tutor lessons and mock exams, on one shelf or by type, with folders, tags and search.",
      "**Import** Quizlet sets (paste the text), Anki .apkg files, and CSV or text files; you check every card before it is saved.",
      "**Export** any deck as a PDF laid out for printing or as a CSV for a spreadsheet or another flashcard app.",
      "**Share** a deck by link, or make a deck of 8 or more cards public so other students find it in Explore Decks and on [free flashcard decks](/flashcard-decks). Report a public deck that is wrong or copied from its preview.",
      "**Study Desk** is an endless board for notes, arrows, frames, drawing and cards copied from your decks.",
    ],
  ] },
  { id: "progress", h2: "Streaks, XP and reminders", blocks: [
    "A day counts towards your **streak** when you study. One missed day in any seven is forgiven by a streak freeze, as long as you studied the day before. Reviews and lessons earn **XP** towards a daily goal you set (20 to 1,000; the default is 120), and your level, total and goal follow you to any device.",
    "Turn on a daily **study reminder** in Settings or after a session: a browser notification at 6pm your time on days you have not studied, or an email. Every email has a one-click unsubscribe.",
  ] },
  { id: "plans", h2: "Free and Scholar", blocks: [
    "The free plan is not a trial and does not end. It includes:",
    FREE_PLAN,
    `**Scholar** costs $${Y} a year (about $${(PRICES.yearly / 12).toFixed(2)} a month) or $${PRICES.monthly} a month. It includes:`,
    SCHOLAR_PLAN,
    [
      "Every paid plan renews until you cancel. Stop the renewal any time in Settings; Scholar stays until the end of the period you paid for, and then your account goes back to the free plan with everything you made kept.",
      "No card? On the plans page, **Ask someone to pay** makes a checkout link a parent or friend can pay without an account.",
      "If a renewal payment fails, the plan is paused rather than cancelled; update the card from the dashboard and it carries on.",
      "Payments are handled by Dodo Payments. Refunds follow the [refund policy](/refund-policy).",
    ],
    "The Android app does not sell plans; a plan bought on the website works in the app.",
  ] },
  { id: "affiliates", h2: "Affiliate program", blocks: [
    "The affiliate program is invite only. Sign in at [affiliate.forksai.app](https://affiliate.forksai.app) with the Google account you use for FORKSAI and send an application; the team reviews each one. Once approved, you pick a link name and start sharing.",
    [
      "**What you earn:** 20% of every payment from the students you bring, 30% after 10 paying students, on each payment for a year from the student's first. Campus ambassadors, approved by the team, earn 25% and then 35%.",
      "**What they get:** 15% off yearly Scholar, with no countdown, while they are on the free plan.",
      "**Tracking links:** make a link for each place you share it and see which one brings sign-ups.",
      "**Payouts:** each commission clears after 30 days, then goes to your Stripe account. Before the first payout the team checks the Stripe account is in your name.",
      "**Rules:** say you are paid whenever you share your link (\"#ad\" or \"affiliate link\"), no signing yourself up, no ads on the FORKSAI name, no spam. The full rules are in the [Affiliate Program Terms](/affiliate-terms).",
    ],
  ] },
  { id: "account", h2: "Account, settings and privacy", blocks: [
    [
      "**Language:** English, German, Spanish, French or Chinese, in Settings.",
      "**Theme:** light or dark.",
      "**Sign out of all devices** in Settings stops every other session within a minute.",
      "**Delete account** in Settings schedules deletion for seven days later; sign in within those seven days to reactivate. After that your decks, notes, files and history are removed. A running plan is cancelled with the account.",
    ],
    "What FORKSAI stores and why is in the [privacy policy](/privacy-policy). Your decks, notes and files are private unless you choose to share or publish a deck.",
  ] },
  { id: "android", h2: "Android app", blocks: [
    "FORKSAI for Android is in beta on Google Play: join the testers' group, then install it from Google Play's testing page (the steps are on [forksai.app/android](/android)). Your whole library is saved on the phone for offline reviews, and progress made offline is sent when you are back online. Making things with AI needs the internet. There is no iPhone app yet; on an iPhone, use FORKSAI in Safari.",
  ] },
  { id: "trouble", h2: "Troubleshooting", blocks: [
    { h3: "Google sign-in fails" },
    "In an app's built-in browser (TikTok, Instagram, Facebook and others), Google blocks sign-in. Open the page in Chrome or Safari; FORKSAI shows a button for it.",
    { h3: "Paid, but Scholar is not showing" },
    "Reload the page; the plan is confirmed with the server each time. If it still shows the free plan after a few minutes, contact support with the email you paid with. Please do not delete your account: it cancels the plan.",
    { h3: "A deck or notes failed to generate" },
    "Try again: a failed generation does not use up your free deck. If a file will not read, check it is not password-protected, and save .doc or .ppt files as .docx, .pptx or PDF.",
    { h3: "Cards from a scan look wrong" },
    "Faint scans and handwriting are the hardest to read. Check numbers and names against the page and fix them with the pencil, or retake the photo in good light.",
    { h3: "The page looks out of date" },
    "After an update, FORKSAI asks you to reload for the new version. If anything looks broken, a reload fixes it.",
  ] },
  { id: "ai", h2: "About the AI", blocks: [
    "FORKSAI writes flashcards, notes, lessons and exams with large language models, from your own material. AI can be wrong, so FORKSAI shows every card before you study it, checks its own tutor questions with a second pass, and keeps answers to questions about a file to that file's pages. Always check what matters against your course material. FORKSAI's AI refuses requests that have nothing to do with studying the file in front of you.",
  ] },
  { id: "contact", h2: "Contact and support", blocks: [
    `In the app, open **Help** from your profile menu to send a ticket; replies arrive in the same place. Or email [${BRAND.email}](mailto:${BRAND.email}).`,
  ] },
];
