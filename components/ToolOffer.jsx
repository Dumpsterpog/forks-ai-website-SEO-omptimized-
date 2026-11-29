"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { goToDashboard } from "@/lib/goToDashboard";
import { trackSignupClick } from "@/lib/track";
import { TOOL_OFFERS } from "@/lib/toolOffers";
import { cardClass } from "@/components/ToolPageShell";

// The offer right under a calculator's result (lib/toolOffers.js), in the
// tool pages' own style. Each button opens its page of the app.
export default function ToolOffer({ tool }) {
  const offer = TOOL_OFFERS[tool];
  if (!offer) return null;
  const slug = tool.slice(1).replace(/-/g, "_");
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 pt-6 pb-2 print:hidden" aria-label="Next step">
      <div className={`${cardClass} p-5 sm:p-7`} style={{ background: "#11002e", color: "#fff" }}>
        <h2 className="font-serif font-black text-xl sm:text-2xl leading-tight mb-2" style={{ color: "#fff" }}>{offer.heading}</h2>
        <p className="text-sm sm:text-[15px] leading-relaxed mb-5 max-w-xl" style={{ color: "rgba(255,255,255,0.78)" }}>{offer.body}</p>
        <div className="flex flex-wrap gap-2.5">
          {offer.buttons.map((b, i) => (
            <button
              key={b.path + b.label}
              type="button"
              onClick={() => {
                const where = `${slug}_offer_${b.path.replace(/[^\w]+/g, "_").replace(/^_|_$/g, "") || "home"}`;
                trackSignupClick(where, "signup");
                goToDashboard({ path: b.path, entry: where });
              }}
              className="inline-flex items-center gap-2 border-2 border-black rounded-xl px-4 py-2.5 text-sm font-black text-[#11002e] shadow-[3px_3px_0_#000] transition-all hover:shadow-[1px_1px_0_#000] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
              style={{ background: i === 0 ? "#CCFF00" : "#fff" }}
            >
              {b.label} <ArrowRight size={15} strokeWidth={2.75} aria-hidden="true" />
            </button>
          ))}
        </div>
        <p className="text-xs mt-3" style={{ color: "rgba(255,255,255,0.6)" }}>
          {offer.note}
          {offer.link && <> <Link href={offer.link.href} className="underline font-bold" style={{ color: "#fff" }}>{offer.link.label}</Link></>}
        </p>
      </div>
    </section>
  );
}
