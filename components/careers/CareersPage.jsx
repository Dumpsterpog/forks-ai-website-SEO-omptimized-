"use client";

// /careers: no open roles for now, and a form to be considered for future
// ones. Posts to /api/careers, which keeps the details and the resume for the
// admin panel's Careers page. When roles open, list them in ROLES.
//
// Drawn like the affiliate site's landing page (affiliate.forksai.app): its
// own pill nav with the sitting Miso, a rust hero, cards that stand off the
// page by tone, ink buttons, DM Sans with Caveat for the hand-written words.
// The fonts come from app/careers/page.js (--font-dm, --font-caveat).

import { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { ArrowRight, ArrowUpRight, Briefcase, Check, FileText, Upload, X } from "lucide-react";

const ROLES = [];

const RED = "#C2353A";
const APP_URL = "https://dashboard.forksai.app";
const AFFILIATES_URL = "https://affiliate.forksai.app";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_MB = 5;

const AREAS = [
  ["engineering", "Engineering"],
  ["design", "Design"],
  ["content", "Content and social"],
  ["growth", "Growth and marketing"],
  ["partnerships", "Partnerships"],
  ["other", "Something else"],
];
const CONTACT_WAYS = [
  ["email", "Email", ""],
  ["phone", "Phone or WhatsApp", "+44 7700 900123"],
  ["linkedin", "LinkedIn", "linkedin.com/in/yourname"],
  ["other", "Something else", "How and where to reach you"],
];
const STEPS = [
  ["You send your details.", "Your resume, a few lines about you and how you'd like to be contacted."],
  ["We keep them on file.", "For 12 months, seen only by the FORKSAI team."],
  ["We get in touch if a role fits.", "The way you asked us to. If nothing fits, we delete them after 12 months."],
];

const EMPTY = { name: "", email: "", contactWay: "email", contact: "", location: "", area: "", about: "", link: "", consent: false, website: "" };

function check(f, file) {
  const e = {};
  if (!f.name.trim()) e.name = "Add your name.";
  if (!EMAIL.test(f.email.trim())) e.email = "Add an email address.";
  if (f.contactWay !== "email" && f.contact.trim().length < 3) e.contact = "Add where we can reach you.";
  if (!f.location.trim()) e.location = "Add your city and country.";
  if (!f.area) e.area = "Pick the kind of work you'd like to do.";
  if (f.about.trim().length < 40) e.about = "Tell us a little more: at least a couple of sentences.";
  if (!file) e.resume = "Add your resume.";
  if (!f.consent) e.consent = "Tick this so we can keep your details.";
  return e;
}

function Field({ id, label, hint, error, children, optional }) {
  return (
    <div className="cx-field">
      <label htmlFor={id}>{label}{optional && <span className="cx-opt">Optional</span>}</label>
      {hint && <span id={`${id}-hint`} className="cx-hint">{hint}</span>}
      {children}
      {error && <span id={`${id}-err`} role="alert" className="cx-err">{error}</span>}
    </div>
  );
}

const ORDER = ["name", "email", "contact", "location", "area", "about", "resume", "consent"];

// Eased scrolling for the wheel and trackpad, as on the affiliate site. Touch
// keeps the phone's own scroll, and reduced motion gets none of it.
function useSmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.1, anchors: true });
    return () => lenis.destroy();
  }, []);
}

export default function CareersPage() {
  useSmoothScroll();
  const [f, setF] = useState(EMPTY);
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState("");
  const [done, setDone] = useState(null);
  const fileInput = useRef(null);

  const set = (key, value) => {
    setF((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };
  const bind = (id, extra = {}) => ({
    id, name: id, value: f[id],
    onChange: (e) => set(id, e.target.value),
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": errors[id] ? `${id}-err` : undefined,
    className: `cx-input${errors[id] ? " cx-bad" : ""}`,
    ...extra,
  });

  const pickFile = (picked) => {
    if (!picked) return;
    const okType = /\.(pdf|docx?)$/i.test(picked.name);
    if (!okType) { setErrors((p) => ({ ...p, resume: "Please use a PDF or Word file." })); return; }
    if (picked.size > MAX_MB * 1024 * 1024) { setErrors((p) => ({ ...p, resume: `That file is over ${MAX_MB} MB.` })); return; }
    setFile(picked);
    setErrors((p) => ({ ...p, resume: undefined }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const found = check(f, file);
    setErrors(found);
    setFailed("");
    const first = ORDER.find((k) => found[k]);
    if (first) {
      document.getElementById(first === "area" ? "area-engineering" : first === "resume" ? "resume-drop" : first)?.focus();
      return;
    }
    setSending(true);
    try {
      const body = new FormData();
      Object.entries(f).forEach(([k, v]) => body.append(k, k === "consent" ? (v ? "yes" : "") : v));
      body.append("resume", file);
      const res = await fetch("/api/careers", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setDone({ name: f.name.trim().split(/\s+/)[0], email: f.email.trim() });
        document.getElementById("talent-pool")?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        if (data.missing?.length) setErrors(Object.fromEntries(data.missing.map((k) => [k, data.error || "Check this."])));
        setFailed(data.error || "We couldn't send that. Please check the form and try again.");
      }
    } catch {
      setFailed("You seem to be offline. Please try again, or email team.forksai@gmail.com.");
    } finally {
      setSending(false);
    }
  };

  const way = CONTACT_WAYS.find(([k]) => k === f.contactWay);

  return (
    <div className="cr">
      <header className="cr-nav-wrap">
        <nav className="cr-nav" aria-label="FORKSAI careers">
          <a href="/" className="cr-brand" aria-label="FORKSAI home">
            <img src="/careers/miso-sitting.webp" alt="" width={40} height={40} />
            <b>FORKSAI</b>
            <span className="cr-script">Careers</span>
          </a>
          <div className="cr-nav-right">
            <a className="cr-nav-link" href="/">Home</a>
            <a className="cr-nav-link" href={AFFILIATES_URL}>Affiliates</a>
            <a className="cr-btn dark small" href={APP_URL}>Try FORKSAI</a>
          </div>
        </nav>
      </header>

      <section className="cr-hero">
        <div className="cr-hero-in">
          <p className="cr-kicker cr-script">Careers</p>
          <h1>Work on <span className="cr-nowrap">FORKSAI</span></h1>
          <p className="cr-hero-sub">
            FORKSAI turns students&apos; own notes and PDFs into flashcards, mock exams and lessons with an AI tutor.
            We build it for students preparing for the exams that matter most to them.
          </p>
          <div className="cr-hero-actions">
            <a className="cr-btn cream" href="#talent-pool">Leave your details</a>
            <a className="cr-btn ghost" href={AFFILIATES_URL}>Earn with FORKSAI today</a>
          </div>
        </div>
      </section>

      <section className="cr-roles" aria-labelledby="roles-h">
        <div className="cr-roles-head">
          <h2 id="roles-h" className="cr-h2">Open <span className="cr-script">roles</span></h2>
          <span className="cr-count">{ROLES.length} open</span>
        </div>
        <div className="cr-empty">
          <span className="cr-tile" aria-hidden="true"><Briefcase size={22} /></span>
          <div>
            <h3>No open roles right now</h3>
            <p>We aren&apos;t hiring at the moment. When a role opens it will be posted here first, with what the work involves and how to apply. You can leave your details below to be considered for future roles.</p>
          </div>
        </div>
      </section>

      <section id="talent-pool" className="cr-grid">
        <div className="cr-side">
          <h2 className="cr-h2">Be first to <span className="cr-script">hear</span></h2>
          <p className="cr-side-lead">Leave your details and we&apos;ll consider you when a role opens that fits what you do.</p>
          <ol className="cr-steps">
            {STEPS.map(([head, line], i) => (
              <li key={head}>
                <span className={`cr-step-n${i === 2 ? " on" : ""}`} aria-hidden="true">{i + 1}</span>
                <span><strong>{head}</strong> <span className="cr-muted">{line}</span></span>
              </li>
            ))}
          </ol>
          <p className="cr-small">
            FORKSAI never asks for payment, bank details or ID documents during hiring. If anyone does in our name,
            tell us at <a href="mailto:team.forksai@gmail.com">team.forksai@gmail.com</a>.
          </p>
        </div>

        <div className="cr-card" aria-live="polite">
          {done ? (
            <div className="cr-done">
              <span className="cr-done-icon" aria-hidden="true"><Check size={30} strokeWidth={3} /></span>
              <h2>Thanks, {done.name}. You&apos;re on our list.</h2>
              <p>We&apos;ve got your details and resume. If a role opens that fits, we&apos;ll get in touch the way you asked. We keep your details for 12 months; to have them deleted sooner, email team.forksai@gmail.com from {done.email}.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate className="cx-form">
              <h2 className="cx-form-h">Your details</h2>

              <div className="cx-two">
                <Field id="name" label="Full name" error={errors.name}><input {...bind("name", { autoComplete: "name" })} /></Field>
                <Field id="email" label="Email" error={errors.email}><input {...bind("email", { type: "email", autoComplete: "email", inputMode: "email" })} /></Field>
              </div>

              <fieldset className="cx-fieldset">
                <legend>How should we contact you?</legend>
                <div className="cx-chips" role="radiogroup" aria-label="How should we contact you?">
                  {CONTACT_WAYS.map(([k, label]) => (
                    <button key={k} type="button" role="radio" aria-checked={f.contactWay === k} className={`cx-chip${f.contactWay === k ? " on" : ""}`} onClick={() => set("contactWay", k)}>{label}</button>
                  ))}
                </div>
                {f.contactWay !== "email" && (
                  <div style={{ marginTop: 10 }}>
                    <input {...bind("contact", { placeholder: way?.[2], "aria-label": `Your ${way?.[1]}` })} />
                    {errors.contact && <span id="contact-err" role="alert" className="cx-err">{errors.contact}</span>}
                  </div>
                )}
                {f.contactWay === "email" && <span className="cx-hint" style={{ marginTop: 8 }}>We&apos;ll use the email above.</span>}
              </fieldset>

              <Field id="location" label="Where are you based?" hint="City and country, and your time zone if it helps." error={errors.location}>
                <input {...bind("location", { autoComplete: "address-level2", placeholder: "Berlin, Germany" })} />
              </Field>

              <fieldset className="cx-fieldset" aria-describedby={errors.area ? "area-err" : undefined}>
                <legend>What would you like to work on?</legend>
                <div className="cx-chips" role="radiogroup" aria-label="What would you like to work on?">
                  {AREAS.map(([k, label]) => (
                    <button key={k} id={`area-${k}`} type="button" role="radio" aria-checked={f.area === k} className={`cx-chip${f.area === k ? " on" : ""}`} onClick={() => set("area", k)}>{label}</button>
                  ))}
                </div>
                {errors.area && <span id="area-err" role="alert" className="cx-err">{errors.area}</span>}
              </fieldset>

              <Field id="about" label="About you" hint="A few lines: who you are, what you've built or done, and why FORKSAI." error={errors.about}>
                <textarea {...bind("about", { rows: 5, maxLength: 1500 })} />
                <span className="cx-hint" style={{ textAlign: "right" }}>{f.about.length} / 1500</span>
              </Field>

              <Field id="link" label="A link to your work" hint="Portfolio, GitHub, LinkedIn or anything you've made." optional>
                <input {...bind("link", { type: "url", inputMode: "url", placeholder: "https://" })} />
              </Field>

              <div className="cx-field">
                <span className="cx-label">Resume</span>
                <input ref={fileInput} type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" hidden onChange={(e) => { pickFile(e.target.files?.[0]); e.target.value = ""; }} />
                {file ? (
                  <div className="cx-file">
                    <span className="cx-file-icon" aria-hidden="true"><FileText size={20} /></span>
                    <span className="cx-file-name"><b>{file.name}</b><span>{file.size < 1048576 ? `${Math.max(1, Math.round(file.size / 1024))} KB` : `${(file.size / 1048576).toFixed(1)} MB`}</span></span>
                    <button type="button" className="cx-file-x" onClick={() => setFile(null)} aria-label="Remove this file"><X size={18} /></button>
                  </div>
                ) : (
                  <button id="resume-drop" type="button" className={`cx-drop${errors.resume ? " cx-bad" : ""}`}
                    onClick={() => fileInput.current?.click()}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={(e) => { e.preventDefault(); pickFile(e.dataTransfer.files?.[0]); }}>
                    <Upload size={20} aria-hidden="true" />
                    <span><b>Upload your resume</b> or drop it here</span>
                    <span className="cx-hint">PDF or Word, up to {MAX_MB} MB</span>
                  </button>
                )}
                {errors.resume && <span role="alert" className="cx-err">{errors.resume}</span>}
              </div>

              <label className="cx-check">
                <input type="checkbox" id="consent" checked={f.consent} onChange={(e) => set("consent", e.target.checked)} />
                <span>Keep my details and resume for 12 months so FORKSAI can contact me about future roles. I can ask for them to be deleted at any time. See the <a href="/privacy-policy" target="_blank" rel="noopener noreferrer">privacy policy</a>.</span>
              </label>
              {errors.consent && <span role="alert" className="cx-err" style={{ marginTop: -14 }}>{errors.consent}</span>}

              {/* Hidden from people; a bot that fills it is ignored by the server. */}
              <div aria-hidden="true" style={{ position: "absolute", left: -10000, width: 1, height: 1, overflow: "hidden" }}>
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" value={f.website} onChange={(e) => set("website", e.target.value)} />
              </div>

              {failed && <p role="alert" className="cx-failed">{failed}</p>}

              <button type="submit" className="cr-btn dark big cx-send" disabled={sending}>{sending ? "Sending..." : <>Send my details <ArrowRight size={18} /></>}</button>
            </form>
          )}
        </div>
      </section>

      <section className="cr-end">
        <div className="cr-end-in">
          <h2><span className="cr-script">Not hiring yet,</span><br />but you can earn today</h2>
          <p>Students and creators earn with FORKSAI through the affiliate program: share your link, students get 15% off, and you earn a share of every payment they make for a year.</p>
          <a className="cr-btn cream big" href={AFFILIATES_URL}>See the affiliate program <ArrowRight size={18} /></a>
        </div>
      </section>

      <footer className="cr-foot">
        <span>© {new Date().getFullYear()} FORKSAI</span>
        <nav aria-label="Legal">
          <a href="/">Home</a>
          <a href={AFFILIATES_URL}>Affiliates</a>
          <a href="/terms">Terms</a>
          <a href="/privacy-policy">Privacy</a>
          <a href="mailto:team.forksai@gmail.com?subject=Careers%20at%20FORKSAI">team.forksai@gmail.com</a>
          <a href={APP_URL}>FORKSAI <ArrowUpRight size={13} /></a>
        </nav>
      </footer>

      <style>{CSS}</style>
    </div>
  );
}

const CSS = `
.cr {
  --page: #f5f5f4; --card: #ffffff; --fill: #eeeeec; --fill-hover: #e5e5e2; --line: rgba(28, 26, 22, 0.08);
  --ink: #1c1a16; --ink-2: #5f5b55; --ink-3: #8f8b85; --rust: #c0563a; --cream: #fbf6ee; --cream-2: rgba(251, 246, 238, 0.78);
  --ease: cubic-bezier(0.22, 1, 0.36, 1);
  min-height: 100vh; background: var(--page); color: var(--ink);
  font-family: var(--font-dm), "DM Sans", system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}
.cr *, .cr *::before, .cr *::after { box-sizing: border-box; }
.cr-script { font-family: var(--font-caveat), "Caveat", cursive; font-weight: 600; letter-spacing: 0; }
.cr-nowrap { white-space: nowrap; }
.cr-muted { color: var(--ink-2); }

.cr-btn { display: inline-flex; align-items: center; justify-content: center; gap: 8px; min-height: 48px; padding: 0 22px; border: 0; border-radius: 99px; font: inherit; font-size: 15px; font-weight: 800; text-decoration: none; cursor: pointer; transition: background-color 0.2s var(--ease); }
.cr-btn.small { min-height: 38px; padding: 0 16px; font-size: 13.5px; }
.cr-btn.big { min-height: 56px; padding: 0 28px; font-size: 16.5px; }
.cr-btn.dark { background: var(--ink); color: #ffffff; }
.cr-btn.dark:hover { background: #33302a; }
.cr-btn.cream { background: var(--cream); color: var(--ink); }
.cr-btn.cream:hover { background: #ffffff; }
.cr-btn.ghost { background: transparent; color: var(--cream); box-shadow: inset 0 0 0 1.5px var(--cream-2); }
.cr-btn.ghost:hover { background: rgba(251, 246, 238, 0.12); }
.cr-btn:disabled { opacity: 0.6; cursor: default; }
.cr-btn:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
.cr-hero .cr-btn:focus-visible, .cr-end .cr-btn:focus-visible { outline-color: var(--cream); }

.cr-nav-wrap { position: fixed; top: 14px; left: 0; right: 0; z-index: 30; padding: 0 16px; pointer-events: none; }
.cr-nav { display: flex; align-items: center; justify-content: space-between; gap: 12px; max-width: 1180px; height: 62px; margin: 0 auto; padding: 0 10px 0 12px; border-radius: 99px; pointer-events: auto; background: rgba(251, 246, 238, 0.9); box-shadow: 0 0 0 1px rgba(28, 26, 22, 0.06); backdrop-filter: blur(16px) saturate(1.3); -webkit-backdrop-filter: blur(16px) saturate(1.3); }
.cr-brand { display: flex; align-items: center; gap: 8px; text-decoration: none; color: var(--ink); }
.cr-brand img { width: 40px; height: 40px; }
.cr-brand b { font-size: 16px; font-weight: 800; letter-spacing: 0.02em; }
.cr-brand .cr-script { font-size: 25px; line-height: 1; color: var(--rust); transform: translateY(1px); }
.cr-nav-right { display: flex; align-items: center; gap: 6px; }
.cr-nav-link { padding: 0 10px; font-size: 14px; font-weight: 700; text-decoration: none; color: var(--ink-2); }
.cr-nav-link:hover { color: var(--ink); }

.cr-hero { margin: 0; padding: 168px 24px 112px; border-radius: 0 0 36px 36px; background: var(--rust); color: var(--cream); }
.cr-hero-in { max-width: 900px; margin: 0 auto; text-align: center; }
.cr-kicker { margin: 0 0 6px; font-size: clamp(36px, 4.4vw, 52px); line-height: 1; color: var(--cream-2); }
.cr-hero h1 { margin: 0; font-weight: 800; letter-spacing: -0.04em; line-height: 0.98; font-size: clamp(50px, 8.6vw, 108px); }
.cr-hero-sub { max-width: 640px; margin: 26px auto 0; font-size: clamp(16px, 1.6vw, 19px); line-height: 1.5; font-weight: 600; color: var(--cream-2); }
.cr-hero-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 12px; margin-top: 30px; }

.cr-h2 { margin: 0; font-size: clamp(38px, 5.4vw, 64px); line-height: 1; font-weight: 800; letter-spacing: -0.04em; }
.cr-h2 .cr-script { font-size: 1.1em; color: var(--rust); }

.cr-roles { max-width: 1180px; margin: 0 auto; padding: 112px 24px 0; }
.cr-roles-head { display: flex; align-items: flex-end; justify-content: space-between; gap: 12px; }
.cr-count { padding: 7px 14px; border-radius: 99px; background: var(--fill); font-size: 14px; font-weight: 800; color: var(--ink-2); }
.cr-empty { display: flex; gap: 18px; margin-top: 32px; padding: 30px; border-radius: 30px; background: var(--card); }
.cr-tile { flex-shrink: 0; display: grid; place-items: center; width: 52px; height: 52px; border-radius: 16px; background: var(--rust); color: #ffffff; }
.cr-empty h3 { margin: 2px 0 0; font-size: 21px; font-weight: 800; letter-spacing: -0.02em; }
.cr-empty p { margin: 8px 0 0; font-size: 16px; line-height: 1.6; color: var(--ink-2); max-width: 720px; }

.cr-grid { max-width: 1180px; margin: 0 auto; padding: 132px 24px 0; display: grid; grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr); gap: 56px; align-items: start; scroll-margin-top: 90px; }
.cr-side { position: sticky; top: 110px; }
.cr-side-lead { margin: 20px 0 0; font-size: 17.5px; line-height: 1.55; color: var(--ink-2); max-width: 440px; }
.cr-steps { list-style: none; margin: 32px 0 0; padding: 0; display: flex; flex-direction: column; gap: 18px; max-width: 440px; }
.cr-steps li { display: flex; gap: 14px; font-size: 16px; line-height: 1.5; }
.cr-step-n { flex-shrink: 0; width: 32px; height: 32px; border-radius: 99px; background: var(--fill); display: grid; place-items: center; font-weight: 800; font-size: 14px; }
.cr-step-n.on { background: var(--rust); color: #ffffff; }
.cr-small { margin: 32px 0 0; font-size: 14px; line-height: 1.55; color: var(--ink-3); max-width: 440px; }
.cr-small a, .cx-check a { color: var(--ink); font-weight: 700; }

.cr-card { background: var(--card); border-radius: 30px; padding: 32px; }
.cx-form { display: flex; flex-direction: column; gap: 22px; }
.cx-form-h { margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.02em; }
.cx-two { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
.cx-field { display: flex; flex-direction: column; gap: 7px; }
.cx-field > label, .cx-label, .cx-fieldset legend { font-weight: 700; font-size: 15px; padding: 0; display: flex; align-items: center; gap: 8px; }
.cx-opt { font-weight: 700; font-size: 12px; color: var(--ink-2); background: var(--fill); border-radius: 99px; padding: 2px 9px; }
.cx-hint { font-size: 13.5px; color: var(--ink-3); margin-top: -3px; display: block; }
.cx-err { font-size: 13.5px; color: ${RED}; font-weight: 600; display: block; margin-top: 2px; }
.cx-input { width: 100%; font: inherit; font-size: 16px; color: var(--ink); background: var(--fill); border: 0; border-radius: 14px; padding: 13px 15px; outline: none; box-shadow: inset 0 0 0 1.5px transparent; transition: box-shadow 0.2s, background-color 0.2s; resize: vertical; }
.cx-input::placeholder { color: var(--ink-3); }
.cx-input:hover { background: var(--fill-hover); }
.cx-input:focus { background: var(--card); box-shadow: inset 0 0 0 1.5px var(--ink); }
.cx-bad { box-shadow: inset 0 0 0 1.5px ${RED} !important; }
.cx-fieldset { border: 0; margin: 0; padding: 0; min-width: 0; }
.cx-fieldset legend { margin-bottom: 10px; }
.cx-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.cx-chip { height: 40px; padding: 0 16px; border-radius: 99px; border: 0; background: var(--fill); font: inherit; font-size: 14.5px; font-weight: 700; color: var(--ink); cursor: pointer; transition: background-color 0.2s; }
.cx-chip:hover { background: var(--fill-hover); }
.cx-chip.on { background: var(--ink); color: #ffffff; }
.cx-chip:focus-visible, .cx-drop:focus-visible, .cx-file-x:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
.cx-drop { display: flex; flex-direction: column; align-items: center; gap: 6px; width: 100%; padding: 28px 16px; border-radius: 18px; border: 0; background: var(--fill); font: inherit; font-size: 15px; color: var(--ink); cursor: pointer; box-shadow: inset 0 0 0 1.5px transparent; transition: background-color 0.2s; }
.cx-drop:hover { background: var(--fill-hover); }
.cx-drop svg { color: var(--rust); }
.cx-file { display: flex; align-items: center; gap: 12px; padding: 12px 12px 12px 14px; border-radius: 16px; background: var(--fill); }
.cx-file-icon { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 12px; background: var(--rust); color: #ffffff; flex-shrink: 0; }
.cx-file-name { flex: 1; min-width: 0; display: flex; flex-direction: column; font-size: 14px; }
.cx-file-name b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 15px; }
.cx-file-name span { color: var(--ink-3); }
.cx-file-x { display: grid; place-items: center; width: 36px; height: 36px; border: 0; border-radius: 10px; background: transparent; color: var(--ink); cursor: pointer; }
.cx-file-x:hover { background: var(--fill-hover); }
.cx-check { display: flex; gap: 12px; align-items: flex-start; font-size: 14.5px; line-height: 1.5; color: var(--ink-2); cursor: pointer; }
.cx-check input { flex-shrink: 0; width: 20px; height: 20px; margin: 2px 0 0; accent-color: var(--rust); cursor: pointer; }
.cx-failed { margin: 0; padding: 12px 14px; border-radius: 12px; background: #fdecec; color: ${RED}; font-weight: 600; font-size: 14.5px; }
.cx-send { align-self: flex-start; }
.cr-done { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 14px; padding: 36px 8px; }
.cr-done-icon { display: grid; place-items: center; width: 68px; height: 68px; border-radius: 99px; background: var(--rust); color: #ffffff; }
.cr-done h2 { margin: 0; font-size: 28px; font-weight: 800; letter-spacing: -0.03em; }
.cr-done p { margin: 0; font-size: 16.5px; line-height: 1.55; color: var(--ink-2); max-width: 440px; }

.cr-end { max-width: 1236px; margin: 132px auto 0; border-radius: 36px; background: var(--rust); color: var(--cream); }
.cr-end-in { padding: 96px 24px 104px; text-align: center; }
.cr-end h2 { margin: 0; font-size: clamp(36px, 5.6vw, 70px); line-height: 1; font-weight: 800; letter-spacing: -0.04em; }
.cr-end h2 .cr-script { font-size: 1.12em; }
.cr-end p { max-width: 600px; margin: 22px auto 32px; font-size: 17px; line-height: 1.55; font-weight: 600; color: var(--cream-2); }

.cr-foot { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 14px; max-width: 1236px; margin: 0 auto; padding: 32px 24px 40px; font-size: 13.5px; color: var(--ink-3); }
.cr-foot nav { display: flex; flex-wrap: wrap; gap: 18px; }
.cr-foot a { display: inline-flex; align-items: center; gap: 3px; color: var(--ink-2); text-decoration: none; }
.cr-foot a:hover { color: var(--ink); }

@media (max-width: 900px) {
  .cr-grid { grid-template-columns: 1fr; gap: 32px; padding-top: 96px; }
  .cr-side { position: static; }
}
@media (max-width: 640px) {
  .cr-nav-wrap { top: 10px; padding: 0 10px; }
  .cr-nav { height: 56px; padding: 0 8px; }
  .cr-brand img { width: 36px; height: 36px; }
  .cr-brand b { font-size: 15px; }
  .cr-nav-link { display: none; }
  .cr-hero { padding: 120px 18px 72px; border-radius: 0 0 28px 28px; }
  .cr-hero-actions .cr-btn { width: 100%; }
  .cr-roles, .cr-grid { padding-left: 20px; padding-right: 20px; }
  .cr-roles { padding-top: 80px; }
  .cr-empty { padding: 22px; flex-direction: column; gap: 14px; border-radius: 24px; }
  .cr-card { padding: 22px 18px; border-radius: 24px; }
  .cx-two { grid-template-columns: 1fr; }
  .cx-send { align-self: stretch; }
  .cr-end { margin: 96px 8px 0; border-radius: 28px; }
  .cr-end-in { padding: 72px 20px 80px; }
  .cr-end .cr-btn.big { width: 100%; }
}
`;
