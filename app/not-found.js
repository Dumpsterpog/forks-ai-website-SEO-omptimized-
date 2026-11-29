import Link from "next/link";
import SitePage from "@/components/site/SitePage";
import RelatedPages from "@/components/site/RelatedPages";
import Miso from "@/components/maintenance/Miso";

// Any address this site does not have answers 404 with this page (since 28
// Nov 2026; it used to be passed to the app, which answered 200 or a server
// error). The links are the pages people most often look for.
export const metadata = { title: { absolute: "Page not found | FORKSAI" }, robots: { index: false } };

export default function NotFound() {
  return (
    <SitePage where="not_found">
      <section className="sx-sec" style={{ maxWidth: 760, paddingTop: 140, display: "flex", flexDirection: "column", alignItems: "center", gap: 18, textAlign: "center" }}>
        <Miso mood="sad" size={120} title="" />
        <h1 className="sx-h1" style={{ fontSize: "clamp(36px, 5vw, 60px)" }}>This page isn&apos;t here.</h1>
        <p className="sx-lead">It may have moved, or the link has a typo. Your decks and notes are in the app at <a href="https://dashboard.forksai.app" style={{ fontWeight: 800 }}>dashboard.forksai.app</a>.</p>
        <Link href="/" className="sx-pill sx-pill-dark" style={{ height: 56, padding: "0 30px", fontSize: 17, textDecoration: "none" }}>Go to the home page</Link>
      </section>
      <RelatedPages hrefs={["/ai-flashcards", "/past-papers", "/negative-marking-calculator", "/tools"]} title="Popular pages" />
      <div style={{ height: 110 }} />
    </SitePage>
  );
}
