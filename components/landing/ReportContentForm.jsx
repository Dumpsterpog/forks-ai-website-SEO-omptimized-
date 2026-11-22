"use client";

// /report-content: a rights holder tells us their work is on FORKSAI without
// permission. Posts to /api/content-report, which keeps it for review.

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Miso from "@/components/maintenance/Miso";

const INK = "#11002e";
const LIME = "#CCFF00";
const PAGE = "#FAFAF5";
const LINE = "#E7E4EE";
const MUTED = "#5B4F72";
const RED = "#C2353A";
const FONT = "'Lexend', sans-serif";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const EMPTY = { name: "", email: "", organisation: "", originalWork: "", originalUrl: "", locations: "", goodFaith: false, accurate: false, signature: "", website: "" };

const STEPS = [
  ["We read every report.", "A person on the team looks at what you sent and the material on FORKSAI."],
  ["We take it down where needed.", "If it's your work and it's there without permission, we remove it."],
  ["We reply by email.", "You hear back either way, with what we did and why."],
];

function check(f) {
  const e = {};
  if (!f.name.trim()) e.name = "Add your name.";
  if (!EMAIL.test(f.email.trim())) e.email = "Add an email we can reply to.";
  if (f.originalWork.trim().length < 10) e.originalWork = "Tell us what the original work is.";
  if (f.locations.trim().length < 10) e.locations = "Add the link or links where it appears on FORKSAI.";
  if (!f.goodFaith || !f.accurate) e.statements = "Tick both statements to send the report.";
  if (!f.signature.trim()) e.signature = "Type your full name to sign.";
  return e;
}

function Field({ id, label, hint, error, children }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
      <label htmlFor={id} style={{ fontWeight: 700, fontSize: 15 }}>{label}</label>
      {hint && <span id={`${id}-hint`} style={{ fontSize: 13.5, color: MUTED, marginTop: -3 }}>{hint}</span>}
      {children}
      {error && <span id={`${id}-err`} role="alert" style={{ fontSize: 13.5, color: RED, fontWeight: 600 }}>{error}</span>}
    </div>
  );
}

export default function ReportContentForm() {
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState("");
  const [done, setDone] = useState(null);

  useEffect(() => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Lexend:wght@400;500;600;700;800;900&display=swap";
    document.head.appendChild(link);
    return () => { try { document.head.removeChild(link); } catch { /* already gone */ } };
  }, []);

  const set = (key) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setF((prev) => ({ ...prev, [key]: value }));
    if (errors[key] || (errors.statements && (key === "goodFaith" || key === "accurate"))) {
      setErrors((prev) => ({ ...prev, [key]: undefined, statements: key === "goodFaith" || key === "accurate" ? undefined : prev.statements }));
    }
  };

  const HINTED = ["organisation", "originalWork", "originalUrl", "locations"];
  const describedBy = (id) => [errors[id] ? `${id}-err` : null, HINTED.includes(id) ? `${id}-hint` : null].filter(Boolean).join(" ") || undefined;
  const input = (id, extra = {}) => ({
    id,
    name: id,
    value: f[id],
    onChange: set(id),
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": describedBy(id),
    className: `rc-input${errors[id] ? " rc-bad" : ""}`,
    ...extra,
  });

  const submit = async (e) => {
    e.preventDefault();
    const found = check(f);
    setErrors(found);
    setFailed("");
    if (Object.keys(found).length) {
      const first = ["name", "email", "originalWork", "locations", "statements", "signature"].find((k) => found[k]);
      document.getElementById(first === "statements" ? "goodFaith" : first)?.focus();
      return;
    }
    setSending(true);
    try {
      const res = await fetch("/api/content-report", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setDone({ ref: data.ref, email: f.email.trim() });
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setFailed(data.error || "We couldn't send that. Please check the form and try again.");
      }
    } catch {
      setFailed("You seem to be offline. Please try again, or email team.forksai@gmail.com.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: PAGE, color: INK, fontFamily: FONT }}>
      <header style={{ maxWidth: 1180, margin: "0 auto", padding: "0 24px", height: 72, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 8, color: INK, textDecoration: "none", fontWeight: 800, fontSize: 22, letterSpacing: -0.5 }}>
          <Miso mood="idle" size={36} title="" style={{ marginTop: -6 }} />
          FORKSAI
        </Link>
        <Link href="/" style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 15, fontWeight: 600, color: INK, textDecoration: "none" }}>
          <ArrowLeft size={16} aria-hidden="true" /> Back to FORKSAI
        </Link>
      </header>

      <main className="rc-grid">
        <section className="rc-side">
          <h1 style={{ margin: 0, fontWeight: 900, fontSize: "clamp(40px, 5.6vw, 68px)", lineHeight: 1, letterSpacing: "-0.045em" }}>
            Found your work<br />on FORKSAI?
          </h1>
          <p style={{ margin: "22px 0 0", fontSize: 18, lineHeight: 1.55, color: "#2A1F40", maxWidth: 480 }}>
            Students make decks and notes from their own material, and some of them share decks publicly. If something you own the rights to is on FORKSAI without your permission, tell us where it is.
          </p>
          <ol style={{ listStyle: "none", margin: "34px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: 18, maxWidth: 480 }}>
            {STEPS.map(([head, line], i) => (
              <li key={head} style={{ display: "flex", gap: 14 }}>
                <span aria-hidden="true" style={{ flexShrink: 0, width: 32, height: 32, borderRadius: "50%", background: i === 1 ? LIME : "#fff", border: `2px solid ${i === 1 ? LIME : LINE}`, display: "grid", placeItems: "center", fontWeight: 800, fontSize: 14 }}>{i + 1}</span>
                <span style={{ fontSize: 16, lineHeight: 1.5 }}>
                  <strong style={{ fontWeight: 700 }}>{head}</strong> <span style={{ color: MUTED }}>{line}</span>
                </span>
              </li>
            ))}
          </ol>
          <p style={{ margin: "34px 0 0", fontSize: 14.5, color: MUTED, lineHeight: 1.55, maxWidth: 480 }}>
            Rather write to us? Email <a href="mailto:team.forksai@gmail.com" style={{ color: INK, fontWeight: 600 }}>team.forksai@gmail.com</a> with the same details.
          </p>
        </section>

        <section className="rc-card" aria-live="polite">
          {done ? (
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 14, padding: "30px 8px" }}>
              <Miso mood="happy" size={150} title="" />
              <h2 style={{ margin: 0, fontWeight: 800, fontSize: 30, letterSpacing: "-0.03em" }}>Thanks, we&apos;ve got it.</h2>
              <p style={{ margin: 0, fontSize: 16.5, lineHeight: 1.55, color: "#2A1F40", maxWidth: 400 }}>
                We&apos;ll review your report and reply to <strong>{done.email}</strong>. Your reference is <strong>{done.ref}</strong>, in case you need to write to us about it.
              </p>
              <Link href="/" className="rc-send" style={{ marginTop: 10, textDecoration: "none" }}>Back to FORKSAI</Link>
            </div>
          ) : (
            <form onSubmit={submit} noValidate style={{ display: "flex", flexDirection: "column", gap: 22 }}>
              <h2 style={{ margin: 0, fontWeight: 800, fontSize: 24, letterSpacing: "-0.02em" }}>Your report</h2>

              <div className="rc-two">
                <Field id="name" label="Your name" error={errors.name}>
                  <input {...input("name", { autoComplete: "name" })} />
                </Field>
                <Field id="email" label="Email" error={errors.email}>
                  <input {...input("email", { type: "email", autoComplete: "email", inputMode: "email" })} />
                </Field>
              </div>

              <Field id="organisation" label="Company or person you act for" hint="Leave empty if the work is your own.">
                <input {...input("organisation", { autoComplete: "organization" })} />
              </Field>

              <Field id="originalWork" label="What's yours" hint="The original work: a book, course notes, a question bank, slides. Title and author help." error={errors.originalWork}>
                <textarea {...input("originalWork", { rows: 4 })} />
              </Field>

              <Field id="originalUrl" label="Where the original can be found" hint="A link to it, if there is one.">
                <input {...input("originalUrl", { type: "url", inputMode: "url", placeholder: "https://" })} />
              </Field>

              <Field id="locations" label="Where it is on FORKSAI" hint="Paste the link to each deck or page, one a line." error={errors.locations}>
                <textarea {...input("locations", { rows: 4, placeholder: "https://forksai.app/..." })} />
              </Field>

              <fieldset style={{ border: 0, margin: 0, padding: 0, display: "flex", flexDirection: "column", gap: 12 }} aria-describedby={errors.statements ? "statements-err" : undefined}>
                <legend style={{ fontWeight: 700, fontSize: 15, marginBottom: 10, padding: 0 }}>Please confirm</legend>
                <label className="rc-check">
                  <input type="checkbox" id="goodFaith" checked={f.goodFaith} onChange={set("goodFaith")} />
                  <span>I believe in good faith that this use of the material isn&apos;t allowed by me, by whoever I act for, or by law.</span>
                </label>
                <label className="rc-check">
                  <input type="checkbox" id="accurate" checked={f.accurate} onChange={set("accurate")} />
                  <span>What I&apos;ve written here is accurate, and I own the rights or I&apos;m allowed to act for whoever does.</span>
                </label>
                {errors.statements && <span id="statements-err" role="alert" style={{ fontSize: 13.5, color: RED, fontWeight: 600 }}>{errors.statements}</span>}
              </fieldset>

              <Field id="signature" label="Sign by typing your full name" error={errors.signature}>
                <input {...input("signature", { autoComplete: "name" })} />
              </Field>

              {/* Hidden from people; a bot that fills it is ignored by the server. */}
              <div aria-hidden="true" style={{ position: "absolute", left: -10000, width: 1, height: 1, overflow: "hidden" }}>
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} />
              </div>

              <p style={{ margin: 0, fontSize: 13.5, color: MUTED, lineHeight: 1.5 }}>
                Please only report material you own or act for. A report that knowingly misstates this can have legal consequences.
              </p>

              {failed && <p role="alert" style={{ margin: 0, padding: "12px 14px", borderRadius: 12, background: "#FDECEC", color: RED, fontWeight: 600, fontSize: 14.5 }}>{failed}</p>}

              <button type="submit" className="rc-send" disabled={sending}>{sending ? "Sending..." : "Send report"}</button>
            </form>
          )}
        </section>
      </main>

      <footer style={{ maxWidth: 1180, margin: "0 auto", padding: "28px 24px 40px", borderTop: `2px solid ${LINE}`, display: "flex", flexWrap: "wrap", gap: "10px 24px", fontSize: 14, color: MUTED }}>
        <span style={{ fontWeight: 700, color: INK }}>© {new Date().getFullYear()} FORKSAI LLP</span>
        <Link href="/terms" style={{ color: MUTED }}>Terms</Link>
        <Link href="/privacy-policy" style={{ color: MUTED }}>Privacy</Link>
        <Link href="/refund-policy" style={{ color: MUTED }}>Refunds</Link>
      </footer>

      <style>{`
        .rc-grid { max-width: 1180px; margin: 0 auto; padding: 40px 24px 96px; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: 56px; align-items: start; }
        .rc-side { position: sticky; top: 32px; }
        .rc-card { background: #fff; border: 2px solid ${LINE}; border-radius: 28px; padding: 32px; }
        .rc-two { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .rc-input { width: 100%; box-sizing: border-box; font-family: ${FONT}; font-size: 16px; color: ${INK}; background: ${PAGE}; border: 2px solid ${LINE}; border-radius: 14px; padding: 12px 14px; outline: none; transition: border-color .2s, background .2s; resize: vertical; }
        .rc-input:focus { border-color: ${INK}; background: #fff; }
        .rc-input.rc-bad { border-color: ${RED}; }
        .rc-check { display: flex; gap: 12px; align-items: flex-start; font-size: 15px; line-height: 1.5; cursor: pointer; }
        .rc-check input { flex-shrink: 0; width: 20px; height: 20px; margin: 2px 0 0; accent-color: ${INK}; cursor: pointer; }
        .rc-send { display: inline-flex; align-items: center; justify-content: center; height: 56px; padding: 0 32px; border-radius: 999px; border: 0; background: ${INK}; color: #fff; font-family: ${FONT}; font-weight: 800; font-size: 17px; cursor: pointer; transition: background .2s; }
        .rc-send:hover { background: #2A1450; }
        .rc-send:disabled { opacity: .6; cursor: default; }
        @media (max-width: 900px) {
          .rc-grid { grid-template-columns: 1fr; gap: 36px; padding-top: 24px; }
          .rc-side { position: static; }
          .rc-card { padding: 22px; border-radius: 22px; }
          .rc-two { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  );
}
