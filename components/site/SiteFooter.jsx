import Link from "next/link";
import FooterFreeTools from "@/components/FooterFreeTools";
import FooterWordmark from "@/components/landing/FooterWordmark";
import FeaturedBadges from "@/components/FeaturedBadges";
import { FOOTER_COLUMNS, FOOTER_LABEL, PAGES } from "@/lib/siteLinks";
import { FONT, INK, LIME, lexend } from "@/components/site/theme";

// The one footer: the home page's, with every product page, guide and
// comparison linked from lib/siteLinks.js, then every free tool. It is on
// every page, so it is also how a crawler reaches a page from anywhere.
const COMPANY = [["About FORKSAI", "/about"], ["Answers", "/answers"], ["Work with us", "/apply"], ["Creator program", "/apply/creators"], ["Ambassador program", "/apply/ambassadors"], ["Blog", "/blogs"], ["Changelog", "/changelog"], ["FAQ", "/faq"], ["Docs", "/docs"]];
const LEGAL = [["Privacy policy", "/privacy-policy"], ["Terms of service", "/terms"], ["Refund policy", "/refund-policy"], ["Report your content", "/report-content"]];

const linkClass = "block text-sm text-white/45 hover:text-white transition-colors mb-2 no-underline";
const labelClass = "text-xs font-bold text-white/55 uppercase tracking-widest mb-4";

export default function SiteFooter() {
  return (
    <footer className={`site-footer text-white print:hidden ${lexend.variable}`} style={{ background: INK, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-x-8 gap-y-10 pb-12 border-b border-white/10">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="no-underline" style={{ fontFamily: FONT, fontSize: 24, fontWeight: 900, color: LIME, letterSpacing: -0.5 }}>FORKSAI</Link>
            <p className="text-white/45 text-sm leading-relaxed mt-3 max-w-xs">Flashcards, notes and an AI tutor made from your own study material.</p>
          </div>
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.label}>
              <div className={labelClass}>{col.label}</div>
              {col.links.map((href) => (
                <Link key={href} href={href} prefetch={false} title={PAGES[href].title} className={linkClass}>{FOOTER_LABEL[href] || PAGES[href].title}</Link>
              ))}
            </div>
          ))}
          <div>
            <div className={labelClass}>FORKSAI</div>
            {COMPANY.map(([l, href]) => <Link key={href} href={href} prefetch={false} className={linkClass}>{l}</Link>)}
            <div className={labelClass} style={{ marginTop: 22 }}>Legal</div>
            {LEGAL.map(([l, href]) => <Link key={href} href={href} prefetch={false} className={linkClass}>{l}</Link>)}
          </div>
        </div>
        <div id="free-tools"><FooterFreeTools /></div>
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-white/35 text-xs">© {new Date().getFullYear()} FORKSAI LLP. All rights reserved.</span>
          <span className="text-white/35 text-xs">FORKSAI is not affiliated with any exam board or testing body.</span>
        </div>
        {/* Directory badges: CodeHype checks for its own snippet on the home page before it lists FORKSAI, so it stays as they gave it; the rest come from FeaturedBadges. */}
        <div className="pt-6 flex flex-wrap items-center justify-center sm:justify-start gap-3">
          <a href="https://www.codehype.ai/product/forksai?utm_source=codehype_badge" target="_blank" rel="noopener noreferrer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://www.codehype.ai/badges/forksai.svg?variant=find-us&v=20" alt="Featured on CodeHype" width="180" height="65" loading="lazy" decoding="async" style={{ display: "inline-block", border: 0, width: "100%", maxWidth: 180, height: "auto", maxHeight: 65 }} />
          </a>
          <FeaturedBadges skip={["CodeHype"]} lazy />
        </div>
      </div>
      <div style={{ padding: "8px 16px 28px" }}><FooterWordmark font={FONT} /></div>
    </footer>
  );
}
