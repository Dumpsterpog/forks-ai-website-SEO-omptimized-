import Link from "next/link";
import Image from "next/image";
import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";
import SiteStyles from "@/components/site/SiteStyles";
import RelatedPages from "@/components/site/RelatedPages";
import CtaButton from "@/components/site/CtaButton";
import Miso from "@/components/maintenance/Miso";
import Rich from "@/components/site/Rich";
import { LIME, LINE, MUTED, SOFT, lexend } from "@/components/site/theme";
import { PRICES } from "@/lib/pricing";

// A product page in the home page's style, drawn from one entry of
// lib/featurePages.js: the hero with the real product under it, the steps
// each with a screenshot of the app as it is, what the free plan covers, a
// guide with links into the rest of the site, the questions, and where to go
// next. Server-rendered, so every word and link is in the HTML.

function Prop({ name, size, rotate = 0, delay = 0, className = "", style }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/emoji/${name}.webp`} alt="" aria-hidden="true" width={size} height={size} draggable={false}
      className={`sx-prop ${className}`} style={{ "--r": `${rotate}deg`, width: size, height: size, animationDelay: `${delay}s`, ...style }} />
  );
}

const PANEL = [LIME, "#93A5F0", "#84E8A6", "#FFD9A8"];
const yearlyMonth = (PRICES.yearly / 12).toFixed(2);

export default function FeaturePage({ page }) {
  const where = page.path.slice(1).replace(/\//g, "_");
  const lines = page.h1.split("\n");
  return (
    <div className={`sx-root ${lexend.variable}`}>
      <SiteStyles />
      <SiteNav where={`${where}_nav`} />

      <main>
        {/* HERO */}
        <section style={{ position: "relative", paddingTop: 64 }}>
          <div aria-hidden="true" className="sx-hero-props" style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
            {page.props?.[0] && <Prop name={page.props[0]} size={128} rotate={-10} style={{ left: "max(16px, calc(50% - 620px))", top: 120 }} />}
            {page.props?.[1] && <Prop name={page.props[1]} size={112} rotate={12} delay={1.2} className="sx-wide" style={{ right: "max(20px, calc(50% - 620px))", top: 150 }} />}
            {page.props?.[2] && <Prop name={page.props[2]} size={104} rotate={-6} delay={2} className="sx-wide" style={{ left: "max(30px, calc(50% - 600px))", top: 400 }} />}
          </div>
          <div className="sx-sec" style={{ position: "relative", maxWidth: 1000, paddingTop: 96, display: "flex", flexDirection: "column", alignItems: "center", gap: 24, textAlign: "center" }}>
            <nav aria-label="Breadcrumb">
              <ol className="sx-crumbs">
                <li><Link href="/">FORKSAI</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">{page.crumb}</li>
              </ol>
            </nav>
            <h1 className="sx-h1">{lines.map((l, i) => <span key={i}>{l}{i < lines.length - 1 && <br />}</span>)}</h1>
            <p className="sx-lead">{page.lead}</p>
            <CtaButton where={`${where}_hero`} path={page.appPath || "/"}>{page.cta || "Start free"}</CtaButton>
            <span className="sx-note" style={{ marginTop: -6 }}>{page.ctaNote || "Free to start. No card needed."}</span>
          </div>
          <div className="sx-sec" style={{ maxWidth: 1100, marginTop: 56 }}>
            <div className="sx-shot">
              <Image src={page.shot.src} width={page.shot.w} height={page.shot.h} alt={page.shot.alt} priority sizes="(max-width: 1100px) 100vw, 1100px" />
            </div>
          </div>
        </section>

        {/* WHAT IT TAKES */}
        {page.chips && (
          <section className="sx-sec" style={{ marginTop: 72, display: "flex", flexDirection: "column", alignItems: "center", gap: 20, textAlign: "center" }}>
            <p style={{ margin: 0, fontSize: 18, color: MUTED }}>{page.chipsLabel}</p>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10, maxWidth: 980 }}>
              {page.chips.map((c) => <li key={c} className="sx-chip">{c}</li>)}
            </ul>
          </section>
        )}

        {/* SAMPLE CARDS: what a card for this exam looks like, as real text */}
        {page.samples && (
          <section className="sx-sec sx-narrow" style={{ marginTop: 110 }} aria-labelledby="sx-samples">
            <h2 id="sx-samples" className="sx-h3" style={{ marginBottom: 10 }}>{page.samplesTitle}</h2>
            {page.samplesNote && <p style={{ margin: "0 0 22px", fontSize: 16, lineHeight: 1.55, color: MUTED }}>{page.samplesNote}</p>}
            <dl style={{ margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
              {page.samples.map(([q, a]) => (
                <div key={q} style={{ background: "#fff", border: `2px solid ${LINE}`, borderRadius: 20, padding: "18px 22px" }}>
                  <dt style={{ fontWeight: 700, fontSize: 18, lineHeight: 1.4 }}>{q}</dt>
                  <dd style={{ margin: "8px 0 0", fontSize: 17, lineHeight: 1.55, color: SOFT }}>{a}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}

        {/* HOW IT WORKS, with the app itself beside each step */}
        <section className="sx-sec" style={{ marginTop: 130 }} aria-labelledby="sx-how">
          <h2 id="sx-how" className="sx-h2" style={{ textAlign: "center", marginBottom: 64 }}>{page.stepsTitle}</h2>
          <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 90 }}>
            {page.steps.map((s, i) => (
              <li key={s.title} className={`sx-step ${i % 2 ? "sx-flip" : ""}`}>
                <div style={{ display: "flex", flexDirection: "column", gap: 16, alignItems: "flex-start" }}>
                  <span className="sx-step-num" aria-hidden="true">{i + 1}</span>
                  <h3 className="sx-h3">{s.title}</h3>
                  <p className="sx-step-body"><Rich text={s.body} /></p>
                </div>
                <div className="sx-step-panel" style={{ background: PANEL[i % PANEL.length] }}>
                  <Image src={s.shot.src} width={s.shot.w} height={s.shot.h} alt={s.shot.alt} sizes="(max-width: 900px) 100vw, 640px" loading="lazy" />
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* FREE AND SCHOLAR, for this feature */}
        {page.plan && (
          <section className="sx-sec" style={{ marginTop: 140, display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }} aria-labelledby="sx-plan">
            <h2 id="sx-plan" className="sx-h2" style={{ textAlign: "center" }}>{page.plan.title || "What's free, and what Scholar adds"}</h2>
            <div style={{ display: "flex", gap: 20, width: "100%", maxWidth: 900, flexWrap: "wrap" }}>
              <div className="sx-plan" style={{ background: "#fff", border: `2px solid ${LINE}` }}>
                <span style={{ fontWeight: 800, fontSize: 24 }}>Free</span>
                <ul className="sx-rows" style={{ color: SOFT }}>{page.plan.free.map((r) => <li key={r}>{r}</li>)}</ul>
                <CtaButton where={`${where}_plan_free`} tone="light" size="md" style={{ marginTop: "auto", alignSelf: "flex-start" }}>Start free</CtaButton>
              </div>
              <div className="sx-plan" style={{ background: LIME }}>
                <span style={{ fontWeight: 800, fontSize: 24 }}>Scholar</span>
                <span style={{ fontSize: 15.5, fontWeight: 500 }}>${yearlyMonth} a month, billed ${PRICES.yearly} a year</span>
                <ul className="sx-rows">{page.plan.scholar.map((r) => <li key={r}>{r}</li>)}</ul>
                <Link href="/#pricing" className="sx-pill sx-pill-dark" style={{ height: 52, padding: "0 26px", fontSize: 16.5, marginTop: "auto", alignSelf: "flex-start", textDecoration: "none" }}>See pricing</Link>
              </div>
            </div>
          </section>
        )}

        {/* THE GUIDE: what a student searching for this wants to know */}
        <article className="sx-sec sx-narrow sx-prose" style={{ marginTop: 120 }}>
          {page.guide.map((g) => (
            <section key={g.h2}>
              <h2>{g.h2}</h2>
              {g.paras.map((p, i) => Array.isArray(p)
                ? <ul key={i}>{p.map((li) => <li key={li}><Rich text={li} /></li>)}</ul>
                : <p key={i}><Rich text={p} /></p>)}
            </section>
          ))}
        </article>

        {/* QUESTIONS */}
        <section className="sx-sec sx-narrow" style={{ marginTop: 110 }} aria-labelledby="sx-faq">
          <h2 id="sx-faq" className="sx-h3" style={{ marginBottom: 18 }}>Questions students ask</h2>
          <div className="sx-faq">
            {page.faqs.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <RelatedPages hrefs={page.related} />

        {/* LAST CALL */}
        <section className="sx-sec" style={{ marginTop: 120, marginBottom: 110 }}>
          <div className="sx-band">
            <Miso mood="happy" size={130} title="" />
            <h2 className="sx-h2" style={{ color: "#fff", textAlign: "center" }}>{page.finalTitle}</h2>
            <p style={{ margin: 0, color: "#C9C1DA", fontSize: 18, maxWidth: 560, lineHeight: 1.5 }}>{page.finalLine}</p>
            <CtaButton where={`${where}_final`} path={page.appPath || "/"} tone="lime" style={{ marginTop: 8 }}>{page.cta || "Start free"}</CtaButton>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

// The structured data every feature page carries: the app with its offers,
// the questions shown, and where the page sits.
export function featureJsonLd(page, offers) {
  const url = `https://forksai.app${page.path}`;
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: page.appName,
      description: page.description,
      url,
      applicationCategory: "EducationalApplication",
      operatingSystem: "Web, Android",
      browserRequirements: "Requires JavaScript",
      offers,
      publisher: { "@type": "Organization", name: "FORKSAI", url: "https://forksai.app" },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "FORKSAI", item: "https://forksai.app" },
        { "@type": "ListItem", position: 2, name: page.crumb, item: url },
      ],
    },
  ];
}
