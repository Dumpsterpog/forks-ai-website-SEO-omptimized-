import Link from "next/link";
import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";
import SiteStyles from "@/components/site/SiteStyles";
import RelatedPages from "@/components/site/RelatedPages";
import CtaButton from "@/components/site/CtaButton";
import Miso from "@/components/maintenance/Miso";
import { lexend } from "@/components/site/theme";
import { STUDENT_AUDIENCES } from "@/lib/studentAudiences";

// /for/<audience>, in the home page's style since 28 Nov 2026: the guide for
// one kind of student, with the tools and guides it names, the other
// audiences, and the product pages most useful to them.
const RELATED = {
  "university-students": ["/pdf-to-flashcards", "/notes", "/learn", "/study-planner", "/gpa-calculator", "/blog/study-schedule"],
  "medical-students": ["/ai-flashcards", "/learn", "/ai-study-tools", "/blog/best-flashcard-app-medical-school", "/blog/ai-study-tool-nursing-students", "/blog/fsrs-vs-sm2"],
  "high-school-students": ["/ai-flashcards", "/past-papers", "/notes", "/marks-percentage-calculator", "/negative-marking-calculator", "/blog/exam-prep"],
};

export default function StudentAudiencePage({ audience }) {
  const url = "https://forksai.app/for/" + audience.slug;
  const schema = [
    { "@context": "https://schema.org", "@type": "WebPage", name: audience.title, description: audience.description, url, isPartOf: { "@type": "WebSite", name: "FORKSAI", url: "https://forksai.app" } },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "FORKSAI", item: "https://forksai.app" }, { "@type": "ListItem", position: 2, name: audience.label, item: url }] },
  ];
  const where = `for_${audience.slug.replace(/-/g, "_")}`;
  return (
    <div className={`sx-root ${lexend.variable}`}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <SiteStyles />
      <SiteNav where={`${where}_nav`} />
      <main>
        <section className="sx-sec" style={{ maxWidth: 940, paddingTop: 130, display: "flex", flexDirection: "column", alignItems: "center", gap: 22, textAlign: "center" }}>
          <nav aria-label="Breadcrumb">
            <ol className="sx-crumbs">
              <li><Link href="/">FORKSAI</Link></li>
              <li aria-hidden="true">/</li>
              <li aria-current="page">{audience.label}</li>
            </ol>
          </nav>
          <h1 className="sx-h1" style={{ fontSize: "clamp(40px, 6.4vw, 78px)" }}>{audience.title}</h1>
          <p className="sx-lead">{audience.intro}</p>
          <CtaButton where={`${where}_hero`}>Make your first deck free</CtaButton>
          <span className="sx-note" style={{ marginTop: -6 }}>One free AI deck every week, unlimited decks of your own, and every non-AI study mode.</span>
        </section>

        <article className="sx-sec sx-narrow sx-prose" style={{ marginTop: 70 }}>
          {audience.sections.map(([heading, ...paragraphs]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              {paragraphs.map((p) => <p key={p}>{p}</p>)}
            </section>
          ))}
          <section>
            <h2>Tools and guides for your next study session</h2>
            <ul>{audience.tools.map(([href, label]) => <li key={href}><Link href={href} prefetch={false}>{label}</Link></li>)}</ul>
          </section>
          <section>
            <h2>Study guides for other students</h2>
            <ul>{STUDENT_AUDIENCES.filter((a) => a.slug !== audience.slug).map((a) => <li key={a.slug}><Link href={"/for/" + a.slug} prefetch={false}>{a.title}</Link></li>)}</ul>
          </section>
        </article>

        <RelatedPages hrefs={RELATED[audience.slug] || RELATED["university-students"]} title="Made for this" />

        <section className="sx-sec" style={{ marginTop: 110, marginBottom: 110 }}>
          <div className="sx-band">
            <Miso mood="happy" size={120} title="" />
            <h2 className="sx-h2" style={{ color: "#fff", textAlign: "center" }}>Start with one lecture.</h2>
            <p style={{ margin: 0, color: "#C9C1DA", fontSize: 18, maxWidth: 540, lineHeight: 1.5 }}>Upload it, check the cards, and do your first review today.</p>
            <CtaButton where={`${where}_final`} tone="lime" style={{ marginTop: 8 }}>Start free</CtaButton>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
