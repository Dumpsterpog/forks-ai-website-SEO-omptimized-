// The FAQ (/faq), grouped, rewritten 4 Dec 2026 from how the app works
// today. The page and its FAQPage structured data both read this list, so
// what is shown and what search engines read cannot differ. The earlier FAQ
// answered questions about features that no longer exist (the Quiz
// Generator, Throw Cards, study goals) and said Premium where the plan is
// called Scholar.

import { PRICES } from "@/lib/pricing";
import { BRAND, FREE_PLAN } from "@/lib/forksaiFacts";

const Y = PRICES.yearly;

export const FAQ_GROUPS = [
  { id: "about", h2: "About FORKSAI", faq: [
    { q: "What is FORKSAI?", a: `${BRAND.oneLine} It is for ${BRAND.audience.charAt(0).toLowerCase()}${BRAND.audience.slice(1)} See [what FORKSAI is](/about).` },
    { q: "Who is FORKSAI for?", a: "University and school students who study from their own lecture PDFs, slides and notes, and anyone preparing for a big exam such as university finals, JEE, NEET, CUET, the USMLE or the MCAT." },
    { q: "Who is Miso?", a: "Miso is FORKSAI's AI tutor, a shiba dog that teaches your PDF one section at a time on a whiteboard, out loud. It also asks the onboarding questions and explains the cards you get wrong." },
    { q: "Does FORKSAI work on my phone?", a: `${BRAND.platforms} See the [Android app](/android).` },
    { q: "Which languages does FORKSAI support?", a: `The app is in ${BRAND.languages.join(", ")}. You can make flashcards and notes from material in other languages too.` },
    { q: "How is FORKSAI different from Quizlet, Anki or Gizmo?", a: "Those start from a deck. FORKSAI starts from the material you were given and builds the deck, the notes, a lesson and a practice exam from it. Each comparison says where the other app is better: [Quizlet](/forksai-vs-quizlet), [Anki](/forksai-vs-anki), [Gizmo](/forksai-vs-gizmo), [RemNote](/forksai-vs-remnote)." },
  ] },
  { id: "plans", h2: "Plans and pricing", faq: [
    { q: "Is FORKSAI free?", a: `Yes. The free plan never ends and includes: ${FREE_PLAN.join("; ").toLowerCase()}.` },
    { q: "How much does Scholar cost?", a: `$${Y} a year (about $${(PRICES.yearly / 12).toFixed(2)} a month) or $${PRICES.monthly} a month, in US dollars; checkout shows your local price. Every plan renews until you cancel, and you can cancel any time.` },
    { q: "What does Scholar include?", a: "100 AI decks and notes a month, decks of up to 100 cards, the AI tutor on your PDFs with voice, asking Miso about your files, mock exams, mind maps and case studies whenever you need them, Miso explaining every card you get wrong, unlimited Quick Study and up to 20 files kept." },
    { q: "Is Scholar the same as Premium or Pro?", a: "Yes. The paid plan is called Scholar. Older pages and emails may say Premium." },
    { q: "What happens if I cancel?", a: "Scholar stays until the end of the period you paid for, then your account returns to the free plan. Your decks, notes, files, streak and history are all kept." },
    { q: "Can someone else pay for me?", a: "Yes. On the plans page, Ask someone to pay makes a checkout link a parent or friend can pay without an account; Scholar switches on for your account." },
    { q: "Who processes payments?", a: "Dodo Payments. FORKSAI never sees or stores your card details." },
    { q: "Can I get a refund?", a: "See the [refund policy](/refund-policy) for when refunds are given and how to ask." },
    { q: "I got a link from a friend. What do I get?", a: "If you sign up through an affiliate's link, yearly Scholar is 15% off for you while you are on the free plan, for 90 days after you sign up, with no countdown. Everything else is the same as signing up on your own." },
  ] },
  { id: "affiliates", h2: "Affiliate program", faq: [
    { q: "Does FORKSAI have an affiliate program?", a: "Yes, by invitation. Sign in at [affiliate.forksai.app](https://affiliate.forksai.app) and send an application; the team reviews each one. Approved affiliates get their own link and earn 20% of every payment from the students they bring (30% after 10 paying students), for a year from each student's first payment. Campus ambassadors, approved by the team, earn 25% and then 35%." },
    { q: "How do affiliates get paid?", a: "Each commission clears 30 days after the payment, in case of a refund, and is then sent to the affiliate's Stripe account. Before the first payout the team checks that the Stripe account is in the affiliate's own name." },
    { q: "Where are the affiliate rules?", a: "In the [Affiliate Program Terms](/affiliate-terms). Affiliates must say they are paid whenever they share their link." },
  ] },
  { id: "making", h2: "Making flashcards and notes", faq: [
    { q: "What can FORKSAI make flashcards from?", a: "PDF (scanned too), Word, PowerPoint, OpenDocument, text and Markdown files (up to 8 MB free, 30 MB on Scholar), Google Drive files, pasted notes, up to 10 photos of pages, a web page, or a topic you type. You can also import Quizlet sets, Anki .apkg files and CSV." },
    { q: "Can I edit the cards the AI writes?", a: "Yes. Every card is shown before you study: edit it in place, have the AI rewrite it or delete it, and changes are saved straight away." },
    { q: "Does it read handwriting and scanned PDFs?", a: "Yes. Pages are read with text recognition on your device, and pages it barely reads, such as handwriting, are transcribed by the AI before the cards are written." },
    { q: "Are my uploaded files kept?", a: "Yes. Every file you add stays in your library under Files, so you can study it with Miso and make decks and notes from it without uploading it again. The free plan keeps 3 files and Scholar 20. Delete a file and everything made from it inside the file goes with it." },
    { q: "Can AI make notes too?", a: "Yes, in six styles: structured, Cornell, narrative, outline, revision sheet, or questions and answers, editable and printable, and one tap turns them into flashcards. See [AI notes](/notes)." },
    { q: "Can I export my flashcards?", a: "Yes. Any deck downloads as a PDF to print or a CSV you can open in a spreadsheet or import into Anki." },
  ] },
  { id: "studying", h2: "Studying", faq: [
    { q: "What spaced repetition algorithm does FORKSAI use?", a: "FSRS-6, the open-source algorithm Anki also offers. After about 400 graded reviews, FORKSAI also fits your intervals to how fast you forget." },
    { q: "How do reviews work?", a: "Each card is asked rather than just shown: picked from four while it is new, typed once you know it (typos forgiven, meaning checked by AI), or a blank to fill when the answer is long. Your answer suggests the rating. You can turn the quiz off and flip cards instead. See [study modes](/learn)." },
    { q: "Are reviews limited on the free plan?", a: "No. Reviews and every non-AI way of studying are free and unlimited." },
    { q: "What does the AI tutor do?", a: "Miso teaches your PDF section by section on a whiteboard, out loud, with a worked example and a check question, and explains a wrong answer another way. The sample lessons are free; your own PDFs are part of Scholar. See [the AI tutor](/ai-tutor)." },
    { q: "How is my streak counted?", a: "A day counts when you study. One missed day in any seven is forgiven by a streak freeze, as long as you studied the day before." },
  ] },
  { id: "exams", h2: "Exams", faq: [
    { q: "Does FORKSAI have past papers?", a: "Yes. Official papers for exams that publish them, such as JEE Main, NEET UG, CUET UG, JEE Advanced, GATE and CLAT, sat online in the exam's pattern with negative marking, free. FORKSAI is not affiliated with any exam body. See [previous year papers](/past-papers)." },
    { q: "What are mock exams?", a: "Multiple-choice papers of 10, 15 or 20 questions written from your PDF or deck, marked with the reason for every answer. Free accounts get one a month." },
    { q: "Can FORKSAI plan my revision to an exam date?", a: "Yes. Set the date on the Exam page and FORKSAI spreads your cards over the days left, keeps the last fifth for revision and moves a day's work when you mark a day off." },
  ] },
  { id: "account", h2: "Account and privacy", faq: [
    { q: "How do I sign in?", a: "With Google, at dashboard.forksai.app. Accounts made earlier with an email and password still work." },
    { q: "Is my data private?", a: "Your decks, notes and files are private unless you share or publish a deck. What is stored and why is in the [privacy policy](/privacy-policy)." },
    { q: "How do I delete my account?", a: "Settings, Account, Delete account. Deletion happens seven days later; sign in before then to reactivate. A running plan is cancelled with the account." },
  ] },
  { id: "trouble", h2: "Troubleshooting", faq: [
    { q: "Google sign-in does not work.", a: "Inside TikTok, Instagram or another app's built-in browser, Google blocks sign-in. Open the page in Chrome or Safari; FORKSAI offers a button for it." },
    { q: "I paid but Scholar is not showing.", a: `Reload the page. If it still shows the free plan after a few minutes, email ${BRAND.email} with the email you paid with. Do not delete your account: that cancels the plan.` },
    { q: "Generation failed.", a: "Try again; a failed generation never uses up your free deck. Check the file is not password-protected, and save .doc or .ppt files as .docx, .pptx or PDF." },
    { q: "Where do I get help?", a: `In the app, open Help from your profile menu to send a ticket, or email ${BRAND.email}.` },
  ] },
];

export const FAQ_UPDATED = "2026-12-08";
export const ALL_FAQS = FAQ_GROUPS.flatMap((g) => g.faq);
