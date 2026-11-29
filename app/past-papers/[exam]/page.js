import { notFound } from "next/navigation";
import Link from "next/link";
import SitePage from "@/components/site/SitePage";
import CtaButton from "@/components/site/CtaButton";
import RelatedPages from "@/components/site/RelatedPages";
import Rich from "@/components/site/Rich";
import { Crumbs, PaperCard, disclaimer, noteStyle } from "@/components/site/PaperBits";
import { PAPER_EXAM_INFO, PAPER_EXAM_ORDER, markingLine, minutesLine, papersByExam, pastPaperUrl, patternOf, shortTitle, yearUrl, yearsOf } from "@/lib/pastPaperPages";

// One exam's previous year papers (PYQ), grouped by year, newest first, with
// the paper pattern read from the newest paper and the questions students
// ask. Written for the searches students type: "JEE Main previous year
// question papers", "JEE Main PYQ", "JEE Main 2025 question paper".
// Built for every exam with a published paper; any other address is a 404.
export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  const byExam = await papersByExam();
  return Object.keys(byExam).map((exam) => ({ exam }));
}

async function load(params) {
  const { exam } = await params;
  const info = PAPER_EXAM_INFO[exam];
  const byExam = await papersByExam();
  const list = byExam[exam] || [];
  if (!info || !list.length) return null;
  // The other exams with published papers, so each exam page links its
  // neighbours (JEE Main to JEE Advanced, NEET UG to CUET UG and so on).
  const others = PAPER_EXAM_ORDER.filter((id) => id !== exam && byExam[id]?.length).map((id) => ({ id, name: PAPER_EXAM_INFO[id].name, count: byExam[id].length }));
  return { exam, info, list, others };
}

const span = (years) => (years.length > 1 ? `${years.at(-1)} to ${years[0]}` : String(years[0] || ""));

function examFaqs(info, list) {
  const pattern = patternOf(list[0]);
  const marking = markingLine(pattern?.marking);
  const faqs = [
    { q: `Are these the real ${info.name} question papers?`, a: `Yes. They are the ${info.name} papers ${info.body} released publicly after each exam, with every question as it was set. FORKSAI is not affiliated with ${info.body}.` },
    { q: `Where is the ${info.name} answer key?`, a: `Attempt any paper in FORKSAI, free, and it is marked for you: your score, the right answer to every question and the topics to go over. For your final marks, always check ${info.body}'s official answer key.` },
  ];
  if (pattern) {
    const parts = pattern.sections.map((s) => `${s.count} in ${s.name}`).join(", ");
    faqs.push({ q: `How many questions are in the ${info.name} paper?`, a: `The latest paper here has ${pattern.total} questions${parts ? `: ${parts}` : ""}${pattern.numeric ? `, including ${pattern.numeric} with a numerical answer` : ""}${pattern.minutes ? `, to be done in ${minutesLine(pattern.minutes)}` : ""}.` });
  }
  if (marking) faqs.push({ q: `What is the ${info.name} marking scheme?`, a: `${marking[0].toUpperCase()}${marking.slice(1)}. The negative marking calculator on FORKSAI shows what that does to a score and when guessing is worth it.` });
  faqs.push({ q: `Can I attempt ${info.name} papers online as a mock test?`, a: "Yes. Every paper here can be sat in FORKSAI on the clock, like the computer-based test, with a question grid, mark for review and the exam's own marking. Sitting papers is free." });
  return faqs;
}

export async function generateMetadata({ params }) {
  const got = await load(params);
  if (!got) return {};
  const { exam, info, list } = got;
  const years = yearsOf(list);
  const title = `${info.name} Previous Year Question Papers (PYQ)${years.length ? ` ${span(years)}` : ""} | FORKSAI`;
  const description = `${list.length} ${info.name} previous year question papers${years.length ? ` from ${span(years)}` : ""}, every shift, free to read. Attempt any PYQ as a timed mock test and get your score and answers.`;
  const url = `https://forksai.app/past-papers/${exam}`;
  return { title: { absolute: title }, description, alternates: { canonical: url }, openGraph: { type: "website", siteName: "FORKSAI", title, description, url, images: [{ url: "/product/paper-sitting.webp", width: 1600, height: 1000 }] }, twitter: { card: "summary_large_image", title, description, images: ["/product/paper-sitting.webp"] } };
}

export default async function ExamPapers({ params }) {
  const got = await load(params);
  if (!got) notFound();
  const { exam, info, list, others } = got;
  const url = `https://forksai.app/past-papers/${exam}`;
  const years = yearsOf(list);
  const pattern = patternOf(list[0]);
  const marking = markingLine(pattern?.marking);
  const faqs = examFaqs(info, list);
  const where = `papers_${exam.replace(/-/g, "_")}`;
  const undated = list.filter((p) => !p.year);
  const schema = [
    { "@context": "https://schema.org", "@type": "CollectionPage", name: `${info.name} previous year question papers`, url, hasPart: list.map((p) => ({ "@type": "LearningResource", name: `${info.name} ${p.year || ""} ${p.title}`.trim(), url: `https://forksai.app${pastPaperUrl(p)}` })) },
    { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "FORKSAI", item: "https://forksai.app" },
      { "@type": "ListItem", position: 2, name: "Past papers", item: "https://forksai.app/past-papers" },
      { "@type": "ListItem", position: 3, name: info.name, item: url },
    ] },
  ];
  const card = (p) => (
    <li key={p.id}>
      <PaperCard href={pastPaperUrl(p)} tag={p.year ? String(p.year) : null} title={`${info.name} ${p.year || ""} ${shortTitle(p.title) || "paper"}`.replace(/\s+/g, " ")} line={`${p.questions.length} questions${p.minutes ? `, ${minutesLine(p.minutes)}` : ""}. Read it, then attempt it.`} />
    </li>
  );
  return (
    <SitePage where={where}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="sx-sec" style={{ maxWidth: 960, paddingTop: 130, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, textAlign: "center" }}>
        <Crumbs items={[["FORKSAI", "/"], ["Past papers", "/past-papers"], [info.name]]} />
        <h1 className="sx-h1" style={{ fontSize: "clamp(38px, 6vw, 76px)" }}>{info.name} previous year question papers</h1>
        <p className="sx-lead">{list.length} {info.name} PYQ paper{list.length === 1 ? "" : "s"}{years.length ? ` from ${span(years)}` : ""}, every question free to read. Attempt any of them as a timed mock test in FORKSAI and see your score and the answer to every question, free.</p>
        <CtaButton where={`${where}_hero`} path={`/papers/${exam}`}>Attempt a {info.name} paper free</CtaButton>
        {marking && <span className="sx-note" style={{ marginTop: -6 }}>Marked as in the exam: {marking}.</span>}
        {years.length > 1 && (
          <nav aria-label="Jump to a year" style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 8, marginTop: 6 }}>
            {years.map((y) => <Link key={y} href={yearUrl(exam, y)} className="sx-chip" style={{ height: 38, padding: "0 14px", textDecoration: "none", fontWeight: 800 }}>{info.name} {y}</Link>)}
          </nav>
        )}
      </section>

      {years.map((y) => (
        <section key={y} className="sx-sec" style={{ marginTop: 70 }} aria-labelledby={`pp-${y}`}>
          <h2 id={`pp-${y}`} className="sx-h3" style={{ marginBottom: 22 }}><Link href={yearUrl(exam, y)} style={{ textDecoration: "none" }}>{info.name} {y} question papers</Link></h2>
          <ul className="sx-related">{list.filter((p) => p.year === y).map(card)}</ul>
        </section>
      ))}
      {undated.length > 0 && (
        <section className="sx-sec" style={{ marginTop: 70 }}>
          <h2 className="sx-h3" style={{ marginBottom: 22 }}>More {info.name} papers</h2>
          <ul className="sx-related">{undated.map(card)}</ul>
        </section>
      )}

      <article className="sx-sec sx-narrow sx-prose" style={{ marginTop: 100 }}>
        {pattern && (
          <section>
            <h2>{info.name} paper pattern</h2>
            <p>The newest paper here has {pattern.total} questions{pattern.sections.length ? `: ${pattern.sections.map((s) => `${s.count} in ${s.name}`).join(", ")}` : ""}{pattern.numeric ? `, with ${pattern.numeric} numerical-answer questions` : ""}{pattern.minutes ? `, in ${minutesLine(pattern.minutes)}` : ""}.{marking ? ` Marking: ${marking}.` : ""} Check {info.body}&apos;s information bulletin for this year&apos;s exact pattern before your exam.</p>
          </section>
        )}
        <section>
          <h2>How to use {info.name} previous year papers</h2>
          <p>{info.name} is {info.line}. The best use of its PYQs is to attempt them as the real exam: one sitting, the full time, no notes, and then a careful review of every question you got wrong or left.</p>
          <p><Rich text={`Start with the latest year, since it is closest to this year's pattern, then work back. Keep a list of the topics behind your wrong answers and turn them into [flashcards](/ai-flashcards), so they come back on a schedule before your next paper. ${marking ? "With negative marking, the [negative marking calculator](/negative-marking-calculator) shows when a guess is worth it." : ""} Spread the papers over the weeks you have left with the [study planner](/study-planner).`} /></p>
        </section>
        <section>
          <h2>Questions students ask</h2>
          {faqs.map((f) => (
            <div key={f.q} style={{ marginBottom: 18 }}>
              <h3 style={{ fontSize: 19, fontWeight: 800, color: "#11002e", margin: "0 0 6px" }}>{f.q}</h3>
              <p style={{ margin: 0 }}>{f.a}</p>
            </div>
          ))}
        </section>
        <p style={noteStyle}>{disclaimer(info.body)}</p>
      </article>

      {others.length > 0 && (
        <section className="sx-sec" style={{ marginTop: 90 }} aria-labelledby="pp-others">
          <h2 id="pp-others" className="sx-h3" style={{ marginBottom: 22 }}>Previous year papers for other exams</h2>
          <ul className="sx-related">
            {others.map((o) => <li key={o.id}><PaperCard href={`/past-papers/${o.id}`} title={`${o.name} previous year papers`} line={`${o.count} paper${o.count === 1 ? "" : "s"}, free to read and attempt.`} /></li>)}
          </ul>
        </section>
      )}

      <RelatedPages hrefs={["/past-papers", "/negative-marking-calculator", "/ai-study-tools", "/study-planner", "/ai-flashcards", "/marks-percentage-calculator"]} />
      <div style={{ height: 110 }} />
    </SitePage>
  );
}
