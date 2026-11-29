"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// The link block near the foot of the home page, every blog post and every
// free tool. It used to send the same seven links from 70 pages, so the pages
// that most needed links (the past papers, the grade guides) got none. Now it
// picks the block for the page's topic, so a calculator for an entrance exam
// links the exam's papers, a grade calculator links the other grade tools and
// the GPA guide, and so on. A link to the page itself is written as plain text.

const EXAM = new Set([
  "/negative-marking-calculator", "/marks-percentage-calculator", "/percentage-calculator", "/study-planner",
  "/exam-photo-resizer", "/passport-photo-maker", "/age-calculator", "/blog/exam-prep", "/blog/study-schedule",
]);
const GRADES = new Set([
  "/gpa-calculator", "/sgpa-to-cgpa-calculator", "/cgpa-to-percentage-calculator", "/final-grade-calculator",
  "/attendance-calculator",
]);
const FOCUS = new Set(["/pomodoro-timer"]);
const FILE_TOOL = /pdf|image|photo|crop|watermark|favicon|qr-code|json|csv|base64|url-encode|diff-checker|lorem|password|case-converter|word-counter|unit-converter/;

const BLOCKS = {
  exam: {
    title: "Preparing for an entrance exam?",
    lines: [
      "Attempt the [JEE Main previous year papers](/past-papers/jee-main) or the [NEET UG papers](/past-papers/neet-ug) as timed mock tests, free, or find your exam among [every past paper](/past-papers). Where wrong answers cost marks, the [negative marking calculator](/negative-marking-calculator) shows when a guess is worth it.",
      "Then spread what is left over the weeks before the exam with the [exam study planner](/study-planner), and turn the topics behind your wrong answers into [AI flashcards](/ai-flashcards), so they come back before the next paper.",
    ],
  },
  grades: {
    title: "Keep track of your grades",
    lines: [
      "The [weighted GPA calculator](/gpa-calculator) walks through credits and weighting and does the sums. For Indian universities, convert with the [SGPA to CGPA calculator](/sgpa-to-cgpa-calculator) and the [CGPA to percentage calculator](/cgpa-to-percentage-calculator).",
      "To see what you need on the final, use the [final grade calculator](/final-grade-calculator), and check you are over the cutoff with the [attendance calculator](/attendance-calculator). Then plan the reviews with the [exam study planner](/study-planner) and make cards from your slides with [PDF to flashcards](/pdf-to-flashcards).",
    ],
  },
  focus: {
    title: "Make each session count",
    lines: [
      "The [Pomodoro study timer](/pomodoro-timer) runs focus blocks and breaks for you. Plan the week around them with the [exam study planner](/study-planner).",
      "Spend each block answering questions, not rereading: the [active recall guide](/blog/active-recall) explains why, and [AI flashcards](/ai-flashcards) give you the questions from your own notes.",
    ],
  },
  files: {
    title: "More free tools for students",
    lines: [
      "Every free tool is on the [tools page](/tools), all of them running in your browser. If you are studying from a lecture PDF, [PDF to flashcards](/pdf-to-flashcards) turns it into a deck you can edit, and the [AI summarizer](/ai-summarizer) turns it into notes.",
      "The [free student study kit](/resources/student-study-kit) has a week's revision plan, a flashcard quality check and a log for mistakes from practice questions.",
    ],
  },
  study: {
    title: "Plan your next review session",
    lines: [
      "Need a deck first? [Make one with AI from your notes](/ai-flashcards), [turn a lecture PDF into editable flashcards](/pdf-to-flashcards), or browse [free flashcard decks shared by students](/flashcard-decks). Then follow the [active recall guide](/blog/active-recall) and answer each card before you turn it over.",
      "Working toward an exam? Attempt [previous year papers](/past-papers) as timed mock tests, build a daily target with the [exam study planner](/study-planner), and protect each session with the [Pomodoro study timer](/pomodoro-timer). The [free student study kit](/resources/student-study-kit) has a revision plan and a mistake log to download.",
    ],
  },
};

function blockFor(path) {
  if (EXAM.has(path)) return BLOCKS.exam;
  if (GRADES.has(path)) return BLOCKS.grades;
  if (FOCUS.has(path)) return BLOCKS.focus;
  if (FILE_TOOL.test(path)) return BLOCKS.files;
  return BLOCKS.study;
}

function Line({ text, path }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(m[2] === path ? m[1] : <Link key={m.index} href={m[2]} className="underline">{m[1]}</Link>);
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export default function StudyResourceLinks({ dark = false }) {
  const path = (usePathname() || "/").replace(/\/$/, "") || "/";
  const block = blockFor(path);
  return (
    <section className={"max-w-4xl mx-auto my-10 px-6 py-8 rounded-xl border " + (dark ? "border-white/20 text-zinc-100" : "border-black/20 bg-white text-black")}>
      <h2 className="text-2xl font-bold mb-4">{block.title}</h2>
      {block.lines.map((text, i) => (
        <p key={i} className={"leading-relaxed" + (i < block.lines.length - 1 ? " mb-4" : "")}><Line text={text} path={path} /></p>
      ))}
    </section>
  );
}
