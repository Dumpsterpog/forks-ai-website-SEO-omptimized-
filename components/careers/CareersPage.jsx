"use client";

// /careers: no open roles for now, and a form to be considered for future
// ones. Posts to /api/careers, which keeps the details and the resume for the
// admin panel's Careers page. When roles open, list them in ROLES.

import { useRef, useState } from "react";
import { Briefcase, Check, FileText, Upload, X } from "lucide-react";
import { INK, LIME, LINE, MUTED, PAGE, SOFT } from "@/components/site/theme";

const ROLES = [];

const RED = "#C2353A";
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

export default function CareersPage() {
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
    <>
      <section className="sx-sec cx-hero">
        <p className="cx-kicker">Careers</p>
        <h1 className="sx-h1">Work on FORKSAI</h1>
        <p className="sx-lead" style={{ margin: "22px auto 0" }}>
          FORKSAI turns students&apos; own notes and PDFs into flashcards, mock exams and lessons with an AI tutor.
          We build it for students preparing for the exams that matter most to them.
        </p>
      </section>

      <section className="sx-sec cx-roles" aria-labelledby="roles-h">
        <div className="cx-roles-head">
          <h2 id="roles-h" className="sx-h3">Open roles</h2>
          <span className="cx-count">{ROLES.length} open</span>
        </div>
        <div className="cx-empty">
          <span className="cx-empty-icon" aria-hidden="true"><Briefcase size={22} /></span>
          <div>
            <h3>No open roles right now</h3>
            <p>We aren&apos;t hiring at the moment. When a role opens it will be posted here first, with what the work involves and how to apply. You can also leave your details below to be considered for future roles.</p>
          </div>
        </div>
      </section>

      <section id="talent-pool" className="sx-sec cx-grid">
        <div className="cx-side">
          <h2 className="sx-h2">Be first to hear about new roles</h2>
          <p className="cx-side-lead">Leave your details and we&apos;ll consider you when a role opens that fits what you do.</p>
          <ol className="cx-steps">
            {STEPS.map(([head, line], i) => (
              <li key={head}>
                <span className={`cx-step-n${i === 2 ? " on" : ""}`} aria-hidden="true">{i + 1}</span>
                <span><strong>{head}</strong> <span style={{ color: MUTED }}>{line}</span></span>
              </li>
            ))}
          </ol>
          <p className="cx-small">
            FORKSAI never asks for payment, bank details or ID documents during hiring. If anyone does in our name,
            tell us at <a href="mailto:team.forksai@gmail.com">team.forksai@gmail.com</a>.
          </p>
        </div>

        <div className="cx-card" aria-live="polite">
          {done ? (
            <div className="cx-done">
              <span className="cx-done-icon" aria-hidden="true"><Check size={30} strokeWidth={3} /></span>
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

              <button type="submit" className="cx-send" disabled={sending}>{sending ? "Sending..." : "Send my details"}</button>
            </form>
          )}
        </div>
      </section>

      <style>{`
        .cx-hero { text-align: center; padding-top: 150px; padding-bottom: 24px; }
        .cx-kicker { display: inline-flex; margin: 0 0 18px; height: 34px; align-items: center; padding: 0 14px; border-radius: 999px; background: ${LIME}; font-weight: 800; font-size: 14px; letter-spacing: .02em; }
        .cx-roles { max-width: 960px; padding-top: 56px; }
        .cx-roles-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
        .cx-count { height: 32px; padding: 0 14px; border-radius: 999px; background: #fff; border: 2px solid ${LINE}; font-weight: 700; font-size: 14px; line-height: 28px; }
        .cx-empty { display: flex; gap: 18px; margin-top: 18px; padding: 28px; border-radius: 28px; background: #fff; border: 2px solid ${LINE}; }
        .cx-empty-icon { flex-shrink: 0; display: grid; place-items: center; width: 52px; height: 52px; border-radius: 16px; background: ${PAGE}; border: 2px solid ${LINE}; }
        .cx-empty h3 { margin: 0; font-size: 21px; font-weight: 800; letter-spacing: -0.02em; }
        .cx-empty p { margin: 8px 0 0; font-size: 16px; line-height: 1.6; color: ${SOFT}; max-width: 680px; }

        .cx-grid { padding-top: 96px; padding-bottom: 112px; display: grid; grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr); gap: 56px; align-items: start; scroll-margin-top: 90px; }
        .cx-side { position: sticky; top: 110px; }
        .cx-side-lead { margin: 18px 0 0; font-size: 18px; line-height: 1.55; color: ${SOFT}; max-width: 460px; }
        .cx-steps { list-style: none; margin: 32px 0 0; padding: 0; display: flex; flex-direction: column; gap: 18px; max-width: 460px; }
        .cx-steps li { display: flex; gap: 14px; font-size: 16px; line-height: 1.5; }
        .cx-step-n { flex-shrink: 0; width: 32px; height: 32px; border-radius: 50%; background: #fff; border: 2px solid ${LINE}; display: grid; place-items: center; font-weight: 800; font-size: 14px; }
        .cx-step-n.on { background: ${LIME}; border-color: ${LIME}; }
        .cx-small { margin: 32px 0 0; font-size: 14px; line-height: 1.55; color: ${MUTED}; max-width: 460px; }
        .cx-small a, .cx-check a { color: ${INK}; font-weight: 700; }

        .cx-card { background: #fff; border: 2px solid ${LINE}; border-radius: 28px; padding: 32px; }
        .cx-form { display: flex; flex-direction: column; gap: 22px; }
        .cx-form-h { margin: 0; font-size: 24px; font-weight: 800; letter-spacing: -0.02em; }
        .cx-two { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .cx-field { display: flex; flex-direction: column; gap: 7px; }
        .cx-field > label, .cx-label, .cx-fieldset legend { font-weight: 700; font-size: 15px; padding: 0; display: flex; align-items: center; gap: 8px; }
        .cx-opt { font-weight: 600; font-size: 12px; color: ${MUTED}; background: ${PAGE}; border: 1.5px solid ${LINE}; border-radius: 999px; padding: 1px 8px; }
        .cx-hint { font-size: 13.5px; color: ${MUTED}; margin-top: -3px; display: block; }
        .cx-err { font-size: 13.5px; color: ${RED}; font-weight: 600; display: block; margin-top: 2px; }
        .cx-input { width: 100%; box-sizing: border-box; font: inherit; font-size: 16px; color: ${INK}; background: ${PAGE}; border: 2px solid ${LINE}; border-radius: 14px; padding: 12px 14px; outline: none; transition: border-color .2s, background .2s; resize: vertical; }
        .cx-input:focus { border-color: ${INK}; background: #fff; }
        .cx-bad { border-color: ${RED} !important; }
        .cx-fieldset { border: 0; margin: 0; padding: 0; }
        .cx-fieldset legend { margin-bottom: 10px; }
        .cx-chips { display: flex; flex-wrap: wrap; gap: 8px; }
        .cx-chip { height: 40px; padding: 0 16px; border-radius: 999px; border: 2px solid ${LINE}; background: #fff; font: inherit; font-size: 14.5px; font-weight: 600; color: ${INK}; cursor: pointer; transition: background .2s, border-color .2s; }
        .cx-chip:hover { border-color: ${INK}; }
        .cx-chip.on { background: ${INK}; border-color: ${INK}; color: #fff; }
        .cx-chip:focus-visible, .cx-drop:focus-visible, .cx-send:focus-visible { outline: 3px solid ${LIME}; outline-offset: 2px; }
        .cx-drop { display: flex; flex-direction: column; align-items: center; gap: 6px; width: 100%; padding: 26px 16px; border-radius: 18px; border: 2px dashed ${LINE}; background: ${PAGE}; font: inherit; font-size: 15px; color: ${INK}; cursor: pointer; transition: border-color .2s, background .2s; }
        .cx-drop:hover { border-color: ${INK}; background: #fff; }
        .cx-file { display: flex; align-items: center; gap: 12px; padding: 12px 12px 12px 14px; border-radius: 16px; background: ${PAGE}; border: 2px solid ${LINE}; }
        .cx-file-icon { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 12px; background: ${LIME}; flex-shrink: 0; }
        .cx-file-name { flex: 1; min-width: 0; display: flex; flex-direction: column; font-size: 14px; }
        .cx-file-name b { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 15px; }
        .cx-file-name span { color: ${MUTED}; }
        .cx-file-x { display: grid; place-items: center; width: 36px; height: 36px; border: 0; border-radius: 10px; background: transparent; color: ${INK}; cursor: pointer; }
        .cx-file-x:hover { background: #fff; }
        .cx-check { display: flex; gap: 12px; align-items: flex-start; font-size: 14.5px; line-height: 1.5; color: ${SOFT}; cursor: pointer; }
        .cx-check input { flex-shrink: 0; width: 20px; height: 20px; margin: 2px 0 0; accent-color: ${INK}; cursor: pointer; }
        .cx-failed { margin: 0; padding: 12px 14px; border-radius: 12px; background: #FDECEC; color: ${RED}; font-weight: 600; font-size: 14.5px; }
        .cx-send { align-self: flex-start; display: inline-flex; align-items: center; justify-content: center; height: 56px; padding: 0 32px; border-radius: 999px; border: 0; background: ${INK}; color: #fff; font: inherit; font-weight: 800; font-size: 17px; cursor: pointer; transition: background .2s; }
        .cx-send:hover { background: #2A1450; }
        .cx-send:disabled { opacity: .6; cursor: default; }
        .cx-done { display: flex; flex-direction: column; align-items: center; text-align: center; gap: 14px; padding: 36px 8px; }
        .cx-done-icon { display: grid; place-items: center; width: 68px; height: 68px; border-radius: 50%; background: ${LIME}; }
        .cx-done h2 { margin: 0; font-size: 28px; font-weight: 800; letter-spacing: -0.03em; }
        .cx-done p { margin: 0; font-size: 16.5px; line-height: 1.55; color: ${SOFT}; max-width: 440px; }

        @media (max-width: 900px) {
          .cx-hero { padding-top: 120px; }
          .cx-grid { grid-template-columns: 1fr; gap: 32px; padding-top: 72px; padding-bottom: 80px; }
          .cx-side { position: static; }
          .cx-card { padding: 22px; border-radius: 22px; }
          .cx-two { grid-template-columns: 1fr; }
          .cx-empty { padding: 22px; flex-direction: column; gap: 14px; }
          .cx-send { align-self: stretch; }
        }
      `}</style>
    </>
  );
}
