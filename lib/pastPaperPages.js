import { BUILD_STAMP } from "@/lib/buildStamp";
// The team's published past papers, read from the app when the site is built
// (userHandler?action=seoPapers, the app's lib/user/pastPapers.js), for one
// page per exam and per paper under /past-papers. Questions and options only:
// the answers, the marking and Miso's explanations are what sitting the paper
// in the app gives, which is where every page sends the reader.
//
// Only the exams whose papers their bodies release publicly are served by
// the app (SEO_PAPER_EXAMS there). A paper published or unpublished in the
// admin panel shows (or goes) at the next deploy of this site.

const APP_ORIGIN = process.env.FORKSAI_APP_ORIGIN || "https://dashboard.forksai.app";

// What a reader needs to know about each exam, written once. Only facts that
// do not change year to year: the paper's own numbers come from the paper.
export const PAPER_EXAM_INFO = {
  "jee-main": { name: "JEE Main", body: "NTA", line: "the engineering entrance for NITs, IIITs and the first step to JEE Advanced", emoji: "spiral_calendar" },
  "neet-ug": { name: "NEET UG", body: "NTA", line: "the entrance exam for MBBS, BDS and other medical courses in India", emoji: "brain" },
  "cuet-ug": { name: "CUET UG", body: "NTA", line: "the entrance test for undergraduate courses at central universities", emoji: "books" },
  "jee-advanced": { name: "JEE Advanced", body: "the IITs", line: "the entrance exam for the IITs", emoji: "light_bulb" },
  gate: { name: "GATE", body: "the IITs and IISc", line: "the postgraduate engineering entrance and PSU recruitment exam", emoji: "memo" },
  "upsc-prelims": { name: "UPSC Prelims", body: "UPSC", line: "the first stage of the Civil Services Examination", emoji: "page_facing_up" },
  clat: { name: "CLAT", body: "the Consortium of NLUs", line: "the entrance exam for the National Law Universities", emoji: "graduation_cap" },
};

export const PAPER_EXAM_ORDER = ["jee-main", "neet-ug", "cuet-ug", "jee-advanced", "gate", "upsc-prelims", "clat"];

const slugify = (s) => String(s || "").normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/, "");

// "2026-6-april-shift-2", unique within its exam.
function withSlugs(papers) {
  const used = new Set();
  return papers.map((p) => {
    let slug = slugify(`${p.year || ""} ${p.title || ""}`) || "paper";
    // A bare year is the address of that year's list (/past-papers/jee-main/2026).
    if (/^\d+$/.test(slug)) slug = `${slug}-paper`;
    if (used.has(`${p.examId}/${slug}`)) slug = `${slug}-${String(p.id).slice(0, 6).toLowerCase()}`;
    used.add(`${p.examId}/${slug}`);
    return { ...p, slug };
  });
}

let pending = null;

// One request per build process.
export function getPastPapers() {
  if (!pending) {
    pending = (async () => {
      try {
        const res = await fetch(`${APP_ORIGIN}/api/userHandler?action=seoPapers&build=${BUILD_STAMP}`, { cache: "force-cache" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const body = await res.json();
        const papers = Array.isArray(body?.papers) ? body.papers : [];
        return withSlugs(papers.filter((p) => PAPER_EXAM_INFO[p.examId] && Array.isArray(p.questions) && p.questions.length))
          .sort((a, b) => (b.year || 0) - (a.year || 0) || String(a.title).localeCompare(String(b.title)));
      } catch (err) {
        // A build without papers still ships the rest of the site.
        console.warn("[pastPapers] could not load past papers:", err?.message || err);
        return [];
      }
    })();
  }
  return pending;
}

export async function papersByExam() {
  const papers = await getPastPapers();
  const out = {};
  for (const p of papers) (out[p.examId] ||= []).push(p);
  return out;
}

export async function getPastPaper(examId, slug) {
  const papers = await getPastPapers();
  return papers.find((p) => p.examId === examId && p.slug === slug) || null;
}

// "JEE Main 2026, 6 April Shift 2" for titles; the year leads when known.
export function paperName(p) {
  const exam = PAPER_EXAM_INFO[p.examId]?.name || p.examName || "";
  const title = String(p.title || "").replace(/,\s*(?=Shift)/i, " ").trim();
  const head = [exam, p.year].filter(Boolean).join(" ");
  return (title && !/^paper$/i.test(title) ? `${head}, ${title}` : head).replace(/\s+/g, " ").trim();
}

export function markingLine(m) {
  if (!m || typeof m.right !== "number") return "";
  const wrong = Math.abs(m.wrong || 0);
  return wrong ? `+${m.right} for a right answer, -${wrong} for a wrong one, 0 if left blank` : `+${m.right} for a right answer, no negative marking`;
}

export const pastPaperUrl = (p) => `/past-papers/${p.examId}/${p.slug}`;
export const yearUrl = (examId, year) => `/past-papers/${examId}/${year}`;

// "23 January, Shift 1" as students type it in a search: "23 Jan Shift 1".
const MONTHS = { January: "Jan", February: "Feb", March: "Mar", April: "Apr", August: "Aug", September: "Sept", October: "Oct", November: "Nov", December: "Dec" };
export function shortTitle(title) {
  return String(title || "").replace(/,\s*/g, " ").replace(/\b(January|February|March|April|August|September|October|November|December)\b/g, (m) => MONTHS[m]).replace(/\s+/g, " ").trim();
}

// The years with papers, newest first, for one exam's list.
export function yearsOf(list) {
  return [...new Set(list.map((p) => p.year).filter(Boolean))].sort((a, b) => b - a);
}

// The exam's paper as the newest paper has it: sections with their question
// counts, the time and the marking. Read from the paper, never assumed.
export function patternOf(paper) {
  if (!paper) return null;
  const sections = (paper.sections || []).map((s) => ({ name: s.name, count: s.to - s.from + 1 }));
  const numeric = paper.questions.filter((q) => q.type === "numeric").length;
  return { total: paper.questions.length, sections, numeric, minutes: paper.minutes || null, marking: paper.marking || null };
}

export const minutesLine = (m) => (m >= 60 ? `${m / 60} hour${m === 60 ? "" : "s"}` : `${m} minutes`);
