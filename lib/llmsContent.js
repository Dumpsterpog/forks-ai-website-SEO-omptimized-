import { PLAN_OFFERS } from "@/lib/pricing";
import { STUDENT_AUDIENCES } from "@/lib/studentAudiences";
import { SEARCH_OPPORTUNITY_POSTS } from "@/lib/searchOpportunityPosts";
import { FIELD_NOTES } from "@/lib/fieldNotes";
import { PAPER_EXAM_INFO, PAPER_EXAM_ORDER, papersByExam } from "@/lib/pastPaperPages";
import { COMPARE_PAGES } from "@/lib/comparePages";
import { getChangelogs, releaseDate } from "@/lib/changelogs";
import { BRAND, FEATURES, FREE_PLAN, LIMITATIONS, PRICE_LINE, SCHOLAR_PLAN } from "@/lib/forksaiFacts";
import { GUIDES } from "@/lib/guides";
import { ANSWER_LIST } from "@/lib/answers";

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

> ${BRAND.oneLine} It is for ${BRAND.audience.charAt(0).toLowerCase()}${BRAND.audience.slice(1)}

This file is a guide to FORKSAI's public pages for AI search and answer systems. The HTML pages it links to are the primary sources. For what FORKSAI is, does and costs, prefer [About FORKSAI](https://forksai.app/about), which states it in one place. Deck pages and some study material are made by students, so check a page's context before treating it as FORKSAI's own content.

## Key facts

- Name: FORKSAI (written in capitals), made by ${BRAND.legalName}. Website: https://forksai.app. App: https://dashboard.forksai.app.
- Category: ${BRAND.category}.
- Platforms: ${BRAND.platforms}
- Languages: ${BRAND.languages.join(", ")}.
- Pricing: ${PRICE_LINE}

## What it does

${FEATURES.map((f) => `- ${f.name} (https://forksai.app${f.href}): ${f.text}`).join("\n")}

## Plans

Free plan, for good:
${FREE_PLAN.map((l) => `- ${l}`).join("\n")}

Scholar, the paid plan:
${SCHOLAR_PLAN.map((l) => `- ${l}`).join("\n")}

${paid}

## What FORKSAI does not do

${LIMITATIONS.map((l) => `- ${l}`).join("\n")}
- AI output can contain errors, so students should check cards against their course material. Medical study material is not clinical advice.

## Core product pages

- [Home](https://forksai.app/): what FORKSAI is, with the plans.
- [AI flashcard generator](https://forksai.app/ai-flashcards): flashcards from notes, PDFs or a topic.
- [PDF to flashcards](https://forksai.app/pdf-to-flashcards): lecture PDFs and scanned pages to a deck.
- [Flashcard maker](https://forksai.app/flashcards): making and editing decks by hand, and importing them from Quizlet and Anki.
- [Study modes](https://forksai.app/learn): spaced repetition reviews that quiz each card, and the other ways to study a deck.
- [AI tutor](https://forksai.app/ai-tutor): Miso teaches a student's own PDF section by section, aloud, on a whiteboard.
- [AI tutor, mock exams and past papers](https://forksai.app/ai-study-tools): mock exams, past papers and Quick Study.
- [Study a PDF with AI](https://forksai.app/chat-with-pdf): a file kept in the library, studied beside Miso.
- [PowerPoint to flashcards](https://forksai.app/powerpoint-to-flashcards): lecture slides to a deck.
- [AI notes maker](https://forksai.app/notes): Cornell, outline and revision notes from a PDF.
- [AI PDF summarizer](https://forksai.app/ai-summarizer): a chapter cut down to the points to revise.
- [Android app](https://forksai.app/android): the FORKSAI app for Android phones.
- [Changelog](https://forksai.app/changelog): every FORKSAI release and what changed in it, newest first ([RSS](https://forksai.app/changelog/feed.xml)).
- [About FORKSAI](https://forksai.app/about): what it is, what it costs and what it does not do.
- [Docs](https://forksai.app/docs): how every feature works.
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

Each comparison says where the other product is the better choice and gives prices with the date they were checked.

${compare}
- [Quizlet alternative](https://forksai.app/blog/quizlet-alternative)
- [Anki alternative](https://forksai.app/blog/anki-alternative)

## Guides across tools

${Object.values(GUIDES).map((g) => `- [${g.crumb}](https://forksai.app${g.path}): ${g.description}`).join("\n")}

## Answers

${ANSWER_LIST.map((a) => `- [${a.q}](https://forksai.app/answers/${a.slug})`).join("\n")}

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
