import SitePage from "@/components/site/SitePage";
import CtaButton from "@/components/site/CtaButton";
import RelatedPages from "@/components/site/RelatedPages";
import { Crumbs, PaperCard } from "@/components/site/PaperBits";
import Rich from "@/components/site/Rich";
import { PAPER_EXAM_INFO, PAPER_EXAM_ORDER, papersByExam } from "@/lib/pastPaperPages";

// Every exam's past papers, from the app's published papers (lib/pastPaperPages.js).
export const dynamic = "force-static";

const URL = "https://forksai.app/past-papers";
// The title and description name only the exams with papers on the site, so a
// search for an exam not up yet is not promised a page it will not find.
const TITLE = "Previous Year Question Papers (PYQ) as Free Mock Tests";
async function description() {
  const byExam = await papersByExam();
  const names = PAPER_EXAM_ORDER.filter((id) => byExam[id]?.length).map((id) => PAPER_EXAM_INFO[id]?.name).filter(Boolean);
  const list = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0] || "Indian entrance exams";
  return `Free previous year question papers (PYQ) for ${list}, every question free to read. Attempt any paper as a timed mock test and get your score and answers.`;
}

export async function generateMetadata() {
  const DESC = await description();
  return {
    title: { absolute: TITLE },
    description: DESC,
    alternates: { canonical: URL },
    openGraph: { type: "website", siteName: "FORKSAI", title: TITLE, description: DESC, url: URL, images: [{ url: "/product/past-papers.webp", width: 1400, height: 1110 }] },
  };
}

export default async function PastPapersHub() {
  const byExam = await papersByExam();
  const DESC = await description();
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Previous year question papers",
    description: DESC,
    url: URL,
    breadcrumb: { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "FORKSAI", item: "https://forksai.app" }, { "@type": "ListItem", position: 2, name: "Past papers", item: URL }] },
  };
  return (
    <SitePage where="past_papers">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <section className="sx-sec" style={{ maxWidth: 960, paddingTop: 130, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, textAlign: "center" }}>
        <Crumbs items={[["FORKSAI", "/"], ["Past papers"]]} />
        <h1 className="sx-h1" style={{ fontSize: "clamp(40px, 6.4vw, 80px)" }}>Previous year papers,<br />free to sit.</h1>
        <p className="sx-lead">Read every question of the real paper here. Then sit it in FORKSAI on the clock, with the exam&apos;s own marking, and see your score and every wrong answer.</p>
        <CtaButton where="past_papers_hero" path="/papers">Sit a paper free</CtaButton>
        <span className="sx-note" style={{ marginTop: -6 }}>Sitting papers is free. No card needed.</span>
      </section>

      <section className="sx-sec" style={{ marginTop: 80 }} aria-labelledby="pp-exams">
        <h2 id="pp-exams" className="sx-h3" style={{ marginBottom: 22 }}>Pick your exam</h2>
        <ul className="sx-related">
          {PAPER_EXAM_ORDER.map((id) => {
            const info = PAPER_EXAM_INFO[id];
            const list = byExam[id] || [];
            const years = [...new Set(list.map((p) => p.year).filter(Boolean))];
            return (
              <li key={id}>
                {list.length
                  ? <PaperCard href={`/past-papers/${id}`} title={`${info.name} papers`} tag={`${list.length} paper${list.length === 1 ? "" : "s"}`} line={years.length ? `${years.slice(0, 4).join(", ")}. ${info.line}.` : `${info.line}.`} />
                  : <PaperCard href="/ai-study-tools" title={`${info.name} papers`} line={`Coming to this page soon. ${info.line}.`} />}
              </li>
            );
          })}
        </ul>
      </section>

      <article className="sx-sec sx-narrow sx-prose" style={{ marginTop: 100 }}>
        <h2>How to use a past paper well</h2>
        <p>Sit it as the real thing: one go, on the clock, no notes. Reading questions and checking answers one by one feels like progress, but it hides the two things an exam tests, which are timing and what you can recall without help.</p>
        <p><Rich text={"Then spend longer on the review than on the paper. For every wrong answer, write down why: you did not know it, you misread it, or you ran out of time. Turn the ones you did not know into [flashcards](/ai-flashcards) so they come back before the next paper. If the exam has negative marking, the [negative marking calculator](/negative-marking-calculator) shows when guessing helps and when it costs you."} /></p>
        <p><Rich text={"Plan the papers over the weeks you have left with the [study planner](/study-planner), and keep the last week for revision rather than new papers."} /></p>
      </article>

      <RelatedPages hrefs={["/negative-marking-calculator", "/ai-study-tools", "/study-planner", "/blog/exam-prep", "/ai-flashcards", "/marks-percentage-calculator"]} />
      <div style={{ height: 110 }} />
    </SitePage>
  );
}
