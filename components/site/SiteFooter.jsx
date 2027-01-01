import Link from "next/link";
import FooterFreeTools from "@/components/FooterFreeTools";
import FooterWordmark from "@/components/landing/FooterWordmark";
import FeaturedBadges from "@/components/FeaturedBadges";
import CookieSettingsLink from "@/components/legal/CookieSettingsLink";
import { FOOTER_COLUMNS, FOOTER_LABEL, PAGES } from "@/lib/siteLinks";
import { FONT, INK, lexend } from "@/components/site/theme";
import Logo from "@/components/site/Logo";

// The one footer: the home page's, with every product page, guide and
// comparison linked from lib/siteLinks.js, then every free tool. It is on
// every page, so it is also how a crawler reaches a page from anywhere.
const COMPANY = [["About FORKSAI", "/about"], ["Answers", "/answers"], ["Affiliate program", "https://affiliate.forksai.app"], ["Careers", "/careers"], ["Blog", "/blogs"], ["Changelog", "/changelog"], ["FAQ", "/faq"], ["Docs", "/docs"]];
const LEGAL = [["Privacy policy", "/privacy-policy"], ["Terms of service", "/terms"], ["Refund policy", "/refund-policy"], ["Cookie policy", "/cookie-policy"], ["Report your content", "/report-content"]];

// FORKSAI's own accounts, as brand marks (lucide has no TikTok). Paths from
// Simple Icons (CC0).
const SOCIALS = [
  { name: "TikTok", href: "https://www.tiktok.com/@forksai.app", d: "M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/forksai/", d: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
];

const linkClass = "block text-sm text-white/45 hover:text-white transition-colors mb-2 no-underline";
const labelClass = "text-xs font-bold text-white/55 uppercase tracking-widest mb-4";

export default function SiteFooter({ anatomyCredit = false, font = FONT }) {
  return (
    <footer className={`site-footer text-white print:hidden ${lexend.variable}`} style={{ background: INK, borderTop: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="max-w-6xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-x-8 gap-y-10 pb-12 border-b border-white/10">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="/" className="fk-logo no-underline inline-block" style={{ color: "#FFF1DE" }}><Logo height={24} /></Link>
            <p className="text-white/45 text-sm leading-relaxed mt-3 max-w-xs">Flashcards, notes and an AI tutor made from your own study material.</p>
            <a href="mailto:support@forksai.app" className="inline-block mt-3 text-[13.5px] text-white/75 hover:text-white transition-colors no-underline whitespace-nowrap">support@forksai.app</a>
            <div className="flex items-center gap-2 mt-5">
              {SOCIALS.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer me" aria-label={`FORKSAI on ${s.name}`} title={`FORKSAI on ${s.name}`} className="grid place-items-center w-9 h-9 rounded-full bg-white/[0.07] text-white/55 hover:bg-white/15 hover:text-white transition-colors">
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d={s.d} /></svg>
                </a>
              ))}
            </div>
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
            {COMPANY.map(([l, href]) => (href.startsWith("http")
              ? <a key={href} href={href} className={linkClass}>{l}</a>
              : <Link key={href} href={href} prefetch={false} className={linkClass}>{l}</Link>))}
            <div className={labelClass} style={{ marginTop: 22 }}>Legal</div>
            {LEGAL.map(([l, href]) => <Link key={href} href={href} prefetch={false} className={linkClass}>{l}</Link>)}
            <CookieSettingsLink className={linkClass} />
          </div>
        </div>
        <div id="free-tools"><FooterFreeTools /></div>
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-white/35 text-xs">© {new Date().getFullYear()} FORKSAI LLP. All rights reserved.</span>
          <span className="text-white/35 text-xs">FORKSAI is not affiliated with any exam board or testing body.</span>
        </div>
        {/* The licence of the 3D models in the home page's hero asks for this line. */}
        {anatomyCredit && (
          <p className="pt-3 text-white/35 text-xs text-center sm:text-left">3D anatomy: BodyParts3D, © The Database Center for Life Science, licensed under <a href="https://creativecommons.org/licenses/by/4.0/" className="underline underline-offset-2">CC Attribution 4.0 International</a>. <a href="https://heyanatomy.com/#credits" className="underline underline-offset-2">Full credits</a></p>
        )}
        {/* Directory badges: CodeHype checks for its own snippet on the home page before it lists FORKSAI, so it stays as they gave it; the rest come from FeaturedBadges. */}
        <div className="pt-6 flex flex-wrap items-center justify-center sm:justify-start gap-3">
          <a href="https://www.codehype.ai/product/forksai?utm_source=codehype_badge" target="_blank" rel="noopener noreferrer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://www.codehype.ai/badges/forksai.svg?variant=find-us&v=20" alt="Featured on CodeHype" width="180" height="65" loading="lazy" decoding="async" style={{ display: "inline-block", border: 0, width: "100%", maxWidth: 180, height: "auto", maxHeight: 65 }} />
          </a>
          <FeaturedBadges skip={["CodeHype"]} lazy />
          {/* Showing this logo is a condition of Cartesia's startups grant (31 Dec 2026). It keeps its own colours, so it stands on a light ground. */}
          <a href="https://cartesia.ai/startup" target="_blank" rel="noopener noreferrer" className="inline-flex items-center rounded-[10px] bg-[#F3F2EE] hover:bg-white transition-colors" style={{ height: 54, padding: "0 18px" }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/cartesia-startups.webp" alt="Supported by Cartesia Startups" width="813" height="84" loading="lazy" decoding="async" style={{ width: 184, height: "auto" }} />
          </a>
        </div>
      </div>
      <div style={{ padding: "8px 16px 28px" }}><FooterWordmark font={font} /></div>
    </footer>
  );
}
