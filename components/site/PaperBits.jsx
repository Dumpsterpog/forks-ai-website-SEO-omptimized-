import Link from "next/link";
import { MUTED, INK, LINE, LIME } from "@/components/site/theme";

// Small parts the /past-papers pages share.
export function Crumbs({ items }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="sx-crumbs">
        {items.map(([label, href], i) => (
          <li key={label} style={{ display: "flex", gap: 8 }}>
            {i > 0 && <span aria-hidden="true">/</span>}
            {href ? <Link href={href}>{label}</Link> : <span aria-current="page">{label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Facts({ items }) {
  return (
    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 10 }}>
      {items.filter(Boolean).map((t) => <li key={t} className="sx-chip" style={{ height: 40, fontSize: 15 }}>{t}</li>)}
    </ul>
  );
}

export function PaperCard({ href, title, line, tag }) {
  return (
    <Link href={href} prefetch={false} className="sx-related-link" style={{ minHeight: 120 }}>
      {tag && <span style={{ alignSelf: "flex-start", fontSize: 12.5, fontWeight: 800, padding: "4px 10px", borderRadius: 999, background: LIME, color: INK }}>{tag}</span>}
      <span className="sx-related-title">{title}</span>
      <span className="sx-related-line">{line}</span>
    </Link>
  );
}

export const disclaimer = (body) => `FORKSAI is not affiliated with ${body} or any exam body. Papers are reproduced from the question papers ${body} released publicly, for practice. Check the official answer key for final marks.`;

export const noteStyle = { fontSize: 14, color: MUTED, lineHeight: 1.6, borderTop: `2px solid ${LINE}`, paddingTop: 18 };
