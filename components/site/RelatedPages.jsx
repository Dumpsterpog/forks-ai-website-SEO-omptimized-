import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { pageLink } from "@/lib/siteLinks";

// "Keep going": the pages a reader of this one most likely wants next, as
// plain links with a line each. Picked per page in lib/featurePages.js.
export default function RelatedPages({ hrefs, title = "Keep going" }) {
  const links = hrefs.map(pageLink);
  return (
    <section className="sx-sec" aria-labelledby="sx-related" style={{ marginTop: 120 }}>
      <h2 id="sx-related" className="sx-h3" style={{ marginBottom: 22 }}>{title}</h2>
      <ul className="sx-related">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} prefetch={false} className="sx-related-link">
              <span className="sx-related-title">{l.title}<ArrowRight size={17} strokeWidth={2.4} aria-hidden="true" /></span>
              <span className="sx-related-line">{l.line}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
