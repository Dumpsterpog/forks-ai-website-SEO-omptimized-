import { notFound } from "next/navigation";
import Link from "next/link";
import SitePage from "@/components/site/SitePage";
import CtaButton from "@/components/site/CtaButton";
import { Crumbs, Facts, PaperCard, disclaimer, noteStyle } from "@/components/site/PaperBits";
import { INK, LINE, MUTED, SOFT } from "@/components/site/theme";
import { PAPER_EXAM_INFO, getPastPaper, getPastPapers, markingLine, minutesLine, paperName, pastPaperUrl, shortTitle, yearUrl, yearsOf } from "@/lib/pastPaperPages";
import RelatedPages from "@/components/site/RelatedPages";

// One past paper, every question and its options in the page, the answers in
// the app; or, when the address ends in a year (/past-papers/jee-main/2026),
// every paper of that exam's year, for "JEE Main 2026 question paper".
// Built for every published paper and year; any other address is a 404.
export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  const papers = await getPastPapers();
  const years = new Set(papers.filter((p) => p.year).map((p) => `${p.examId}/${p.year}`));
  return [
    ...papers.map((p) => ({ exam: p.examId, paper: p.slug })),
    ...[...years].map((k) => { const [exam, year] = k.split("/"); return { exam, paper: year }; }),
  ];
}

const isYear = (s) => /^\d{4}$/.test(String(s));

async function yearPapers(exam, year) {
  const papers = await getPastPapers();
  return papers.filter((p) => p.examId === exam && String(p.year) === String(year));
}

const LETTERS = "ABCDEFGH";
const clip = (s, n) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}...` : s);

export async function generateMetadata({ params }) {
  const { exam, paper } = await params;
  const info = PAPER_EXAM_INFO[exam];
  if (isYear(paper)) {
    const list = await yearPapers(exam, paper);
    if (!list.length || !info) return {};
    const title = `${info.name} ${paper} Question Papers: All ${list.length > 1 ? `${list.length} Shifts` : "Papers"} | FORKSAI`;
    const description = clip(`${info.name} ${paper} question papers for every shift: ${list.map((p) => shortTitle(p.title)).filter(Boolean).join(", ")}. Every question free to read; attempt any paper as a timed mock test and get your score and answers.`, 158);
    const url = `https://forksai.app${yearUrl(exam, paper)}`;
    return { title: { absolute: title }, description, alternates: { canonical: url }, openGraph: { type: "website", siteName: "FORKSAI", title, description, url, images: [{ url: "/product/paper-sitting.webp", width: 1600, height: 1000 }] } };
  }
  const p = await getPastPaper(exam, paper);
  if (!p) return {};
  const short = shortTitle(p.title);
  // Under 60 characters, so Google shows it whole: "JEE Main 2026 21 Jan Shift 1 Question Paper, Mock Test".
  const title = `${info.name} ${p.year || ""} ${short ? `${short} ` : ""}Question Paper, Mock Test`.replace(/\s+/g, " ");
  const description = clip(`${paperName(p)} question paper: all ${p.questions.length} questions${p.sections?.length > 1 ? ` (${p.sections.map((x) => x.name).join(", ")})` : ""} free to read. Attempt it as a timed mock test with ${info.name} marking and get your score and the answer key.`, 158);
  const url = `https://forksai.app${pastPaperUrl(p)}`;
  return { title: { absolute: title }, description, alternates: { canonical: url }, openGraph: { type: "article", siteName: "FORKSAI", title, description, url, images: [{ url: "/product/paper-sitting.webp", width: 1600, height: 1000 }] } };
}

function SitBand({ p, where, first }) {
  return (
    <div className="sx-band" style={{ padding: "34px 24px", borderRadius: 28, margin: "40px 0" }}>
      <p style={{ margin: 0, fontWeight: 800, fontSize: 22, color: "#fff", lineHeight: 1.25 }}>{first ? "Want the answers?" : "How many have you got right so far?"}</p>
      <p style={{ margin: 0, color: "#C9C1DA", fontSize: 16, maxWidth: 520, lineHeight: 1.5 }}>Sit this paper in FORKSAI on the clock and it is marked for you: your score, the right answer to every question and the topics to go over.</p>
      <CtaButton where={where} path={`/papers/sit/${p.id}`} tone="lime" size="md">Sit this paper free</CtaButton>
    </div>
  );
}

export default async function PaperPage({ params }) {
  const { exam, paper } = await params;
  if (isYear(paper)) return <YearPage exam={exam} year={paper} />;
  const p = await getPastPaper(exam, paper);
  if (!p) notFound();
  const info = PAPER_EXAM_INFO[exam];
  const name = paperName(p);
  const url = `https://forksai.app${pastPaperUrl(p)}`;
  const marking = markingLine(p.marking);
  const where = `paper_${exam.replace(/-/g, "_")}`;
  const others = (await getPastPapers()).filter((x) => x.examId === exam && x.id !== p.id).slice(0, 6);
  const sections = p.sections?.length ? p.sections : [{ name: "Questions", from: 0, to: p.questions.length - 1 }];

  const schema = [
    { "@context": "https://schema.org", "@type": "LearningResource", name: `${name} question paper`, url, learningResourceType: "Past exam paper", educationalUse: "Practice", isAccessibleForFree: true, inLanguage: "en", about: info.name, timeRequired: p.minutes ? `PT${p.minutes}M` : undefined, publisher: { "@type": "Organization", name: "FORKSAI", url: "https://forksai.app" } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "FORKSAI", item: "https://forksai.app" },
      { "@type": "ListItem", position: 2, name: "Past papers", item: "https://forksai.app/past-papers" },
      { "@type": "ListItem", position: 3, name: info.name, item: `https://forksai.app/past-papers/${exam}` },
      ...(p.year ? [{ "@type": "ListItem", position: 4, name: `${info.name} ${p.year}`, item: `https://forksai.app${yearUrl(exam, p.year)}` }] : []),
      { "@type": "ListItem", position: p.year ? 5 : 4, name: shortTitle(p.title) || "Paper", item: url },
    ] },
  ];

  return (
    <SitePage where={where}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="sx-sec" style={{ maxWidth: 960, paddingTop: 130, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, textAlign: "center" }}>
        <Crumbs items={[["FORKSAI", "/"], ["Past papers", "/past-papers"], [info.name, `/past-papers/${exam}`], ...(p.year ? [[String(p.year), yearUrl(exam, p.year)]] : []), [shortTitle(p.title) || "Paper"]]} />
        <h1 className="sx-h1" style={{ fontSize: "clamp(34px, 5.4vw, 68px)" }}>{info.name} {p.year || ""} question paper{p.title && !/^paper$/i.test(p.title) ? <><br /><span style={{ fontSize: "0.6em" }}>{p.title}</span></> : null}</h1>
        <p className="sx-lead">The {name} paper as {info.body} set it, all {p.questions.length} questions{sections.length > 1 ? ` (${sections.map((s) => `${s.name} ${s.to - s.from + 1}`).join(", ")})` : ""}, free to read below. To check your answers, attempt it in FORKSAI as a timed mock test: it is marked for you and shows the answer to every question.</p>
        <Facts items={[`${p.questions.length} questions`, p.minutes ? minutesLine(p.minutes) : null, ...sections.map((s) => `${s.name}: ${s.to - s.from + 1}`)]} />
        {marking && <p className="sx-note" style={{ margin: 0 }}>Marking: {marking}.</p>}
        <CtaButton where={`${where}_hero`} path={`/papers/sit/${p.id}`}>Sit this paper free</CtaButton>
        <span className="sx-note" style={{ marginTop: -6 }}>On the clock, marked for you, with every answer. No card needed.</span>
      </section>

      <article className="sx-sec sx-narrow" style={{ marginTop: 70 }}>
        {sections.map((sec, si) => (
          <section key={sec.name + sec.from} aria-label={sec.name}>
            <h2 className="sx-h3" style={{ margin: "40px 0 20px" }}>{sec.name}</h2>
            <ol start={sec.from + 1} style={{ margin: 0, paddingLeft: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 18 }}>
              {p.questions.slice(sec.from, sec.to + 1).map((q, k) => {
                const n = sec.from + k + 1;
                return (
                  <li key={n} id={`q${n}`} style={{ background: "#fff", border: `2px solid ${LINE}`, borderRadius: 20, padding: "18px 20px" }}>
                    <p style={{ margin: "0 0 12px", fontSize: 17, lineHeight: 1.6, color: INK }}><strong style={{ fontFamily: "var(--font-jetbrains), monospace", marginRight: 8 }}>Q{n}.</strong>{q.q}</p>
                    {q.figure && <p style={{ margin: "0 0 10px", fontSize: 14, color: MUTED }}>This question has a diagram. You will see it when you sit the paper.</p>}
                    {q.type === "numeric"
                      ? <p style={{ margin: 0, fontSize: 15, color: SOFT }}>Numerical answer: type the value.</p>
                      : (
                        <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: 8 }}>
                          {q.options.map((o, i) => (
                            <li key={i} style={{ display: "flex", gap: 10, fontSize: 16, lineHeight: 1.5, color: SOFT }}>
                              <span style={{ fontWeight: 800, color: INK, minWidth: 18 }}>{LETTERS[i]}</span>{o}
                            </li>
                          ))}
                        </ol>
                      )}
                    {q.type === "multi" && <p style={{ margin: "10px 0 0", fontSize: 14, color: MUTED }}>More than one option can be correct.</p>}
                  </li>
                );
              })}
            </ol>
            {si < sections.length - 1 && <SitBand p={p} where={`${where}_mid`} />}
          </section>
        ))}
        <SitBand p={p} where={`${where}_end`} first />
        <p style={noteStyle}>{disclaimer(info.body)}</p>
      </article>

      {others.length > 0 && (
        <section className="sx-sec" style={{ marginTop: 90 }} aria-labelledby="pp-more">
          <h2 id="pp-more" className="sx-h3" style={{ marginBottom: 22 }}>More {info.name} papers</h2>
          <ul className="sx-related">
            {others.map((o) => <li key={o.id}><PaperCard href={pastPaperUrl(o)} tag={o.year ? String(o.year) : null} title={`${info.name} ${o.year || ""} ${shortTitle(o.title)}`.replace(/\s+/g, " ").trim()} line={`${o.questions.length} questions. Read it, then attempt it.`} /></li>)}
          </ul>
          <p style={{ marginTop: 18 }}><Link href={`/past-papers/${exam}`} style={{ fontWeight: 800 }}>Every {info.name} paper</Link> · <Link href="/negative-marking-calculator" style={{ fontWeight: 800 }}>Negative marking calculator</Link></p>
        </section>
      )}
      <div style={{ height: 110 }} />
    </SitePage>
  );
}

// /past-papers/<exam>/<year>: every paper of that year, for "JEE Main 2026
// question paper" and the like.
async function YearPage({ exam, year }) {
  const info = PAPER_EXAM_INFO[exam];
  const list = info ? await yearPapers(exam, year) : [];
  if (!list.length) notFound();
  const all = (await getPastPapers()).filter((p) => p.examId === exam);
  const otherYears = yearsOf(all).filter((y) => String(y) !== String(year));
  const url = `https://forksai.app${yearUrl(exam, year)}`;
  const marking = markingLine(list[0]?.marking);
  const where = `papers_${exam.replace(/-/g, "_")}_${year}`;
  const schema = [
    { "@context": "https://schema.org", "@type": "CollectionPage", name: `${info.name} ${year} question papers`, url, hasPart: list.map((p) => ({ "@type": "LearningResource", name: paperName(p), url: `https://forksai.app${pastPaperUrl(p)}` })) },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "FORKSAI", item: "https://forksai.app" },
      { "@type": "ListItem", position: 2, name: "Past papers", item: "https://forksai.app/past-papers" },
      { "@type": "ListItem", position: 3, name: info.name, item: `https://forksai.app/past-papers/${exam}` },
      { "@type": "ListItem", position: 4, name: String(year), item: url },
    ] },
  ];
  return (
    <SitePage where={where}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="sx-sec" style={{ maxWidth: 960, paddingTop: 130, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, textAlign: "center" }}>
        <Crumbs items={[["FORKSAI", "/"], ["Past papers", "/past-papers"], [info.name, `/past-papers/${exam}`], [String(year)]]} />
        <h1 className="sx-h1" style={{ fontSize: "clamp(36px, 5.8vw, 72px)" }}>{info.name} {year} question papers</h1>
        <p className="sx-lead">Every {info.name} {year} paper{list.length > 1 ? `, all ${list.length} shifts,` : ""} with every question free to read. Attempt any of them as a timed mock test in FORKSAI and see your score and the answer to every question, free.</p>
        <CtaButton where={`${where}_hero`} path={`/papers/${exam}`}>Attempt a {info.name} {year} paper free</CtaButton>
        {marking && <span className="sx-note" style={{ marginTop: -6 }}>Marked as in the exam: {marking}.</span>}
      </section>
      <section className="sx-sec" style={{ marginTop: 70 }} aria-labelledby="yr-list">
        <h2 id="yr-list" className="sx-h3" style={{ marginBottom: 22 }}>{info.name} {year}: every shift</h2>
        <ul className="sx-related">
          {list.map((p) => <li key={p.id}><PaperCard href={pastPaperUrl(p)} tag={String(year)} title={`${info.name} ${year} ${shortTitle(p.title)}`.trim()} line={`${p.questions.length} questions${p.minutes ? `, ${minutesLine(p.minutes)}` : ""}. Read it, then attempt it.`} /></li>)}
        </ul>
        {otherYears.length > 0 && (
          <p style={{ marginTop: 22, display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
            <span style={{ fontWeight: 700 }}>Other years:</span>
            {otherYears.map((y) => <Link key={y} href={yearUrl(exam, y)} className="sx-chip" style={{ height: 36, padding: "0 14px", textDecoration: "none", fontWeight: 800 }}>{info.name} {y}</Link>)}
            <Link href={`/past-papers/${exam}`} style={{ fontWeight: 800, marginLeft: 6 }}>All {info.name} papers</Link>
          </p>
        )}
      </section>
      <article className="sx-sec sx-narrow" style={{ marginTop: 60 }}>
        <p style={noteStyle}>{disclaimer(info.body)}</p>
      </article>
      <RelatedPages hrefs={["/negative-marking-calculator", "/past-papers", "/study-planner", "/ai-flashcards"]} />
      <div style={{ height: 110 }} />
    </SitePage>
  );
}
