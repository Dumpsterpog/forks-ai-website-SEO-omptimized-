import Link from "next/link";
import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";
import SiteStyles from "@/components/site/SiteStyles";
import RelatedPages from "@/components/site/RelatedPages";
import CtaButton from "@/components/site/CtaButton";
import Rich from "@/components/site/Rich";
import Miso from "@/components/maintenance/Miso";
import { INK, LIME, LINE, MUTED, SOFT, lexend } from "@/components/site/theme";
import { SITE_URL, organizationJsonLd } from "@/lib/forksaiFacts";

// A written page in the home page's style: the docs, the FAQ, the About page,
// the answers, the comparisons and the guides (Dec 2026). One shape for all of
// them, drawn from plain data, server-rendered so every word, table and link
// is in the HTML that search engines and answer engines read.
//
// page = {
//   path, crumb, parents?: [{ name, href }], kicker?, h1, lead, updated?,
//   answer?: "the short answer, first, in two or three sentences",
//   toc?: true, sections: [{ id, h2, blocks: [...] }],
//   faqs?: [{ q, a }], related?: [hrefs], cta?: { title, line, button, path },
// }
// A block is a paragraph (a string, "[words](/path)" links and "**bold**"),
// a list (an array of strings), { table: { caption?, head: [], rows: [[]] } },
// { note: "..." }, { h3: "..." }, { cards: [{ title, body, href?, tag? }] }
// or { faq: [{ q, a }] } (questions that open, for the FAQ page).

function Block({ b }) {
  if (typeof b === "string") return <p><Rich text={b} /></p>;
  if (Array.isArray(b)) return <ul>{b.map((li) => <li key={li}><Rich text={li} /></li>)}</ul>;
  if (b.h3) return <h3 className="ax-h3">{b.h3}</h3>;
  if (b.faq) {
    return (
      <div className="sx-faq ax-faqblock">
        {b.faq.map((f) => (
          <details key={f.q} id={f.id}>
            <summary>{f.q}</summary>
            <p><Rich text={f.a} /></p>
          </details>
        ))}
      </div>
    );
  }
  if (b.note) return <div className="ax-note"><Rich text={b.note} /></div>;
  if (b.table) {
    const t = b.table;
    return (
      <div className="ax-tablewrap">
        <table className="ax-table">
          {t.caption && <caption>{t.caption}</caption>}
          <thead><tr>{t.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
          <tbody>
            {t.rows.map((r, i) => (
              <tr key={i}>{r.map((c, j) => (j === 0 ? <th key={j} scope="row"><Rich text={String(c)} /></th> : <td key={j}><Rich text={String(c)} /></td>))}</tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (b.cards) {
    return (
      <ul className="ax-cards">
        {b.cards.map((c) => (
          <li key={c.title} className="ax-card">
            <div className="ax-card-head">
              {c.href ? <Link href={c.href} prefetch={false}>{c.title}</Link> : <span>{c.title}</span>}
              {c.tag && <span className="ax-tag">{c.tag}</span>}
            </div>
            <p><Rich text={c.body} /></p>
          </li>
        ))}
      </ul>
    );
  }
  return null;
}

export default function ArticlePage({ page, where }) {
  const w = where || page.path.slice(1).replace(/\//g, "_") || "page";
  const lines = page.h1.split("\n");
  return (
    <div className={`sx-root ${lexend.variable}`}>
      <SiteStyles />
      <ArticleStyles />
      <SiteNav where={`${w}_nav`} />
      <main>
        <header className="sx-sec sx-narrow" style={{ paddingTop: 150, display: "flex", flexDirection: "column", gap: 20 }}>
          <nav aria-label="Breadcrumb">
            <ol className="sx-crumbs" style={{ justifyContent: "flex-start" }}>
              <li><Link href="/">FORKSAI</Link></li>
              {(page.parents || []).map((p) => (
                <li key={p.href} style={{ display: "contents" }}>
                  <span aria-hidden="true">/</span>
                  <Link href={p.href}>{p.name}</Link>
                </li>
              ))}
              <li aria-hidden="true">/</li>
              <li aria-current="page">{page.crumb}</li>
            </ol>
          </nav>
          {page.kicker && <p className="ax-kicker">{page.kicker}</p>}
          <h1 className="sx-h1 ax-h1">{lines.map((l, i) => <span key={i}>{l}{i < lines.length - 1 && <br />}</span>)}</h1>
          <p className="sx-lead" style={{ maxWidth: 720 }}><Rich text={page.lead} /></p>
          {page.updated && <p className="ax-updated">Last checked {formatDate(page.updated)}{page.byline ? ` · ${page.byline}` : ""}</p>}
        </header>

        <article className="sx-sec sx-narrow sx-prose" style={{ marginTop: 40 }}>
          {page.answer && (
            <section className="ax-answer" aria-label="Short answer">
              <p className="ax-answer-label">Short answer</p>
              <p><Rich text={page.answer} /></p>
            </section>
          )}

          {page.toc && page.sections.length > 2 && (
            <nav className="ax-toc" aria-label="On this page">
              <p className="ax-answer-label">On this page</p>
              <ol>{page.sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.h2}</a></li>)}</ol>
            </nav>
          )}

          {page.sections.map((s) => (
            <section key={s.id} id={s.id} style={{ scrollMarginTop: 96 }}>
              <h2>{s.h2}</h2>
              {s.blocks.map((b, i) => <Block key={i} b={b} />)}
            </section>
          ))}
        </article>

        {page.faqs?.length > 0 && (
          <section className="sx-sec sx-narrow" style={{ marginTop: 90 }} aria-labelledby="ax-faq">
            <h2 id="ax-faq" className="sx-h3" style={{ marginBottom: 18 }}>{page.faqTitle || "Questions students ask"}</h2>
            <div className="sx-faq">
              {page.faqs.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p><Rich text={f.a} /></p>
                </details>
              ))}
            </div>
          </section>
        )}

        {page.related?.length > 0 && <RelatedPages hrefs={page.related} />}

        <section className="sx-sec" style={{ marginTop: 110, marginBottom: 110 }}>
          <div className="sx-band">
            <Miso mood="happy" size={120} title="" />
            <h2 className="sx-h2" style={{ color: "#fff", textAlign: "center" }}>{page.cta?.title || "Bring your own material."}</h2>
            <p style={{ margin: 0, color: "#C9C1DA", fontSize: 18, maxWidth: 560, lineHeight: 1.5 }}>{page.cta?.line || "Upload a PDF, slides or notes and see what FORKSAI makes of it. Free to start, no card needed."}</p>
            <CtaButton where={`${w}_final`} path={page.cta?.path || "/"} tone="lime" style={{ marginTop: 8 }}>{page.cta?.button || "Start free"}</CtaButton>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

function formatDate(iso) {
  const d = new Date(`${iso}T00:00:00Z`);
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

// Plain text of a page's copy, for schema descriptions: no link markup.
export const plain = (s) => String(s || "").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/\*\*([^*]+)\*\*/g, "$1");

// The structured data a written page carries: the page itself (an Article
// when it is dated writing, else a WebPage), its questions, where it sits,
// and who publishes it. Nothing invented: no author or ratings that do not
// exist.
export function articleJsonLd(page, { type = "WebPage" } = {}) {
  const url = `${SITE_URL}${page.path}`;
  const publisher = { "@type": "Organization", name: "FORKSAI", url: SITE_URL, logo: { "@type": "ImageObject", url: `${SITE_URL}/forks-logo.png` } };
  const main = {
    "@context": "https://schema.org",
    "@type": type,
    ...(type === "Article" ? { headline: plain(page.title || page.h1.replace(/\n/g, " ")) } : { name: plain(page.title || page.h1.replace(/\n/g, " ")) }),
    description: plain(page.description || page.lead),
    url,
    inLanguage: "en",
    ...(page.updated ? { dateModified: page.updated } : {}),
    ...(type === "Article" && page.published ? { datePublished: page.published } : {}),
    ...(type === "Article" ? { author: { "@type": "Organization", name: "FORKSAI", url: SITE_URL }, mainEntityOfPage: url } : {}),
    isPartOf: { "@type": "WebSite", name: "FORKSAI", url: SITE_URL },
    publisher,
  };
  const out = [main];
  if (page.faqs?.length) {
    out.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: plain(f.q), acceptedAnswer: { "@type": "Answer", text: plain(f.a) } })),
    });
  }
  out.push({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "FORKSAI", item: SITE_URL },
      ...(page.parents || []).map((p, i) => ({ "@type": "ListItem", position: i + 2, name: p.name, item: `${SITE_URL}${p.href}` })),
      { "@type": "ListItem", position: (page.parents?.length || 0) + 2, name: page.crumb, item: url },
    ],
  });
  if (page.withOrganization) out.push(organizationJsonLd());
  return out;
}

// Next metadata for a written page.
export function articleMetadata(page) {
  const url = `${SITE_URL}${page.path}`;
  const title = page.title || page.h1.replace(/\n/g, " ");
  const description = plain(page.description || page.lead);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", siteName: "FORKSAI", title, description, url, images: [{ url: "/body.png", width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: ["/body.png"] },
  };
}

// The JSON-LD script tags, escaped so a "<" in copy cannot end the script.
export function JsonLd({ data }) {
  return data.map((d, i) => (
    <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, "\\u003c") }} />
  ));
}

function ArticleStyles() {
  return (
    <style>{`
      .ax-h1 { font-size: clamp(40px, 6vw, 72px); }
      .ax-kicker { margin: 0; font-family: var(--font-jetbrains), 'JetBrains Mono', monospace; font-size: 13px; font-weight: 700; letter-spacing: .04em; color: ${MUTED}; }
      .ax-updated { margin: 0; font-size: 14.5px; color: ${MUTED}; }
      .ax-answer { background: ${LIME}; border-radius: 26px; padding: 22px 26px; margin: 0 0 28px; }
      .ax-answer p { margin: 0; color: ${INK}; }
      .ax-answer a { text-decoration-color: ${INK} !important; }
      .ax-answer-label { font-family: var(--font-jetbrains), 'JetBrains Mono', monospace; font-size: 12.5px !important; font-weight: 700; letter-spacing: .05em; color: ${INK}; margin: 0 0 6px !important; }
      .ax-toc { background: #fff; border: 2px solid ${LINE}; border-radius: 22px; padding: 18px 24px; margin: 0 0 12px; }
      .ax-toc ol { margin: 6px 0 0; padding-left: 20px; font-size: 16.5px; line-height: 1.7; }
      .ax-toc a { font-weight: 600 !important; }
      .ax-faqblock { margin: 0 0 18px; }
      .ax-faqblock summary { font-size: 17.5px; }
      .ax-faqblock details p { font-size: 16.5px; }
      .ax-h3 { font-size: 21px; font-weight: 800; color: ${INK}; margin: 30px 0 8px; letter-spacing: -0.01em; }
      .ax-note { background: #fff; border: 2px solid ${LINE}; border-radius: 18px; padding: 16px 20px; margin: 0 0 18px; font-size: 16.5px; line-height: 1.6; }
      .ax-tablewrap { overflow-x: auto; margin: 6px 0 22px; border: 2px solid ${LINE}; border-radius: 20px; background: #fff; }
      .ax-table { width: 100%; border-collapse: collapse; font-size: 15.5px; line-height: 1.45; min-width: 560px; }
      .ax-table caption { text-align: left; padding: 14px 16px 0; font-weight: 700; color: ${INK}; }
      .ax-table th, .ax-table td { text-align: left; vertical-align: top; padding: 12px 16px; border-bottom: 1.5px solid ${LINE}; }
      .ax-table thead th { font-family: var(--font-jetbrains), 'JetBrains Mono', monospace; font-size: 13px; color: ${MUTED}; background: #FBFAF6; }
      .ax-table tbody th { color: ${INK}; font-weight: 700; }
      .ax-table td { color: ${SOFT}; }
      .ax-table tr:last-child th, .ax-table tr:last-child td { border-bottom: 0; }
      .ax-cards { list-style: none; padding: 0 !important; margin: 6px 0 22px; display: grid; gap: 12px; }
      .ax-card { background: #fff; border: 2px solid ${LINE}; border-radius: 20px; padding: 16px 20px; margin: 0 !important; }
      .ax-card p { margin: 6px 0 0; font-size: 16.5px; line-height: 1.6; }
      .ax-card-head { display: flex; justify-content: space-between; align-items: center; gap: 12px; font-weight: 800; color: ${INK}; font-size: 18px; }
      .ax-tag { font-family: var(--font-jetbrains), 'JetBrains Mono', monospace; font-size: 12px; font-weight: 700; background: #F3F0FA; color: ${INK}; padding: 4px 10px; border-radius: 999px; white-space: nowrap; }
      @media (max-width: 640px) { .ax-answer { padding: 18px 18px; border-radius: 20px; } }
    `}</style>
  );
}
