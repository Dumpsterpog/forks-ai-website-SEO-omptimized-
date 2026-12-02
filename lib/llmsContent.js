import { PLAN_OFFERS } from "@/lib/pricing";
import { STUDENT_AUDIENCES } from "@/lib/studentAudiences";
import { SEARCH_OPPORTUNITY_POSTS } from "@/lib/searchOpportunityPosts";
import { FIELD_NOTES } from "@/lib/fieldNotes";
import { PAPER_EXAM_INFO, PAPER_EXAM_ORDER, papersByExam } from "@/lib/pastPaperPages";
import { COMPARE_PAGES } from "@/lib/comparePages";
import { getChangelogs, releaseDate } from "@/lib/changelogs";

// The paid plan is called Scholar in all copy; the offer list keeps its older names.
const paid = PLAN_OFFERS.filter((p) => p.price !== "0")
  .map((p) => `- ${p.name.replace(/^Premium/, "Scholar")}: USD ${p.price}. ${p.description}`)
  .join("\n");
const audiences = STUDENT_AUDIENCES.map((a) => `- [${a.label}](https://forksai.app/for/${a.slug}): ${a.description}`).join("\n");
// Only the exams with a published paper have a page (app/past-papers/[exam]).
const examLines = (byExam) => PAPER_EXAM_ORDER.filter((id) => PAPER_EXAM_INFO[id] && byExam[id]?.length)
  .map((id) => `- [${PAPER_EXAM_INFO[id].name} past papers](https://forksai.app/past-papers/${id}): previous ${PAPER_EXAM_INFO[id].name} papers to sit online, ${PAPER_EXAM_INFO[id].line}.`)
  .join("\n");
const guides = [...FIELD_NOTES, ...SEARCH_OPPORTUNITY_POSTS].map((p) => `- [${p.title}](https://forksai.app/blog/${p.slug})`).join("\n");
const compare = COMPARE_PAGES.map((p) => `- [${p.name}](https://forksai.app${p.href}): ${p.blurb}`).join("\n");

// Built with the site, like the pages it lists.
export async function buildLlmsTxt() {
  const exams = examLines(await papersByExam());
  const releases = await getChangelogs();
  // The ten newest releases; every one is linked from /changelog.
  const recent = releases.slice(0, 10).map((r) => `- [FORKSAI ${r.version}: ${r.title}](https://forksai.app/changelog/${r.slug})${r.date ? `, ${releaseDate(r)}` : ""}`).join("\n");
  return `# FORKSAI

> FORKSAI is an AI study app for university, high school and medical students and for entrance exam candidates. Students turn their own notes, PDFs and slides into flashcards and notes, study them with spaced repetition that quizzes each card, learn a chapter from an AI tutor that teaches their PDF on a whiteboard, and sit past papers and mock exams.

This file is a guide to FORKSAI's public pages for AI search and answer systems. The HTML pages it links to are the primary sources; prefer the Core Product Pages for what FORKSAI does and costs. Deck pages and some study material are made by students, so check a page's context before treating it as FORKSAI's own content.

## Product facts

- Flashcards are generated from notes, PDFs, Word and PowerPoint files, photos of pages, a web article or a typed topic. Students choose the card count, difficulty, question types and an exam style before generating, and can edit, rewrite or delete any card.
- Reviews use FSRS spaced repetition. Each card is asked as multiple choice, a typed answer or a fill in the blank, and a typed answer is marked on its meaning, not its exact wording.
- The AI tutor, Miso, teaches a section of the student's own PDF aloud on a whiteboard, with worked examples, the PDF's own figures and check questions.
- Mock exams are written from a student's PDF or decks. Past papers can be sat online in the exam's own pattern and are marked straight away.
- Decks can be imported from Quizlet, Anki (.apkg) and CSV files, and exported as PDF or CSV.
- AI output can contain errors, so students should check cards against their course material. Medical study material is not clinical advice.
- The free plan has one AI-generated flashcard deck a week, one set of AI notes, unlimited manual decks and reviews, two Quick Study sessions a week, a minute of the AI tutor, one mock exam a month, and sitting past papers. The paid plan, Scholar, opens everything:

${paid}

See the live [pricing](https://forksai.app/#pricing) for current allowances and billing terms.

## Core product pages

- [Home](https://forksai.app/): what FORKSAI is, with the plans.
- [AI flashcard generator](https://forksai.app/ai-flashcards): flashcards from notes, PDFs or a topic.
- [PDF to flashcards](https://forksai.app/pdf-to-flashcards): lecture PDFs and scanned pages to a deck.
- [Flashcard maker](https://forksai.app/flashcards): making and editing decks by hand, and importing them from Quizlet and Anki.
- [Study modes](https://forksai.app/learn): spaced repetition reviews that quiz each card, and the other ways to study a deck.
- [AI tutor, mock exams and past papers](https://forksai.app/ai-study-tools): the AI tutor for a student's own PDF, mock exams and past papers.
- [AI notes maker](https://forksai.app/notes): Cornell, outline and revision notes from a PDF.
- [AI PDF summarizer](https://forksai.app/ai-summarizer): a chapter cut down to the points to revise.
- [Android app](https://forksai.app/android): the FORKSAI app for Android phones.
- [Changelog](https://forksai.app/changelog): every FORKSAI release and what changed in it, newest first ([RSS](https://forksai.app/changelog/feed.xml)).
- [FAQ](https://forksai.app/faq)

## Study and exam content

- [Past papers](https://forksai.app/past-papers): previous years' papers for Indian entrance exams, to sit online and have marked. FORKSAI is not affiliated with any exam body.
${exams}
- [Shared flashcard decks](https://forksai.app/flashcard-decks): public decks made by students, by subject, free to study.
- [Active recall](https://forksai.app/blog/active-recall): studying by testing yourself.
- [FSRS and SM-2](https://forksai.app/blog/fsrs-vs-sm2): how the two review schedulers differ.
- [Exam preparation](https://forksai.app/blog/exam-prep) and [study schedules](https://forksai.app/blog/study-schedule).

## Who it is for

${audiences}

## Study guides

${guides}

## Comparisons

${compare}
- [Quizlet alternative](https://forksai.app/blog/quizlet-alternative)

## Study tools

- [Free study tools](https://forksai.app/tools): GPA, CGPA, attendance, final grade and negative marking calculators, a study planner, a Pomodoro timer, exam photo resizing and PDF tools. They run in the browser with no account.

${recent ? `## Recent releases

${recent}

` : ""}## Contact

- Website: https://forksai.app
- App: https://dashboard.forksai.app
- Support: team.forksai@gmail.com
`;
}
