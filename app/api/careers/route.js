// forksai.app/careers: someone asks to be considered for a future role. Their
// details go to careerApplications/{id} with status "new", and their resume to
// Storage at careers/{id}/<file>, for the admin panel's Careers page. Kept for
// 12 months (keepUntil); the admin panel deletes on request.
//
// Storage is reached over its JSON API with the same service account token as
// Firestore (lib/firestore-rest/google-auth.js asks for cloud-platform).

import { FieldValue, getDb } from "@/lib/firebaseAdmin";
import { getAccessToken } from "@/lib/firestore-rest/google-auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_BYTES = 5 * 1024 * 1024;
const KEEP_DAYS = 365;
const AREAS = ["engineering", "design", "content", "growth", "partnerships", "other"];
const CONTACT_WAYS = ["email", "phone", "linkedin", "other"];

// Three a day from one address. Best effort: each server instance keeps its
// own count, which is enough to stop a script filling the list.
const LIMIT = 3;
const WINDOW_MS = 24 * 60 * 60 * 1000;
const seen = new Map();
// Only a saved application counts, so someone whose send failed can try again.
function limited(ip) {
  const hit = seen.get(ip);
  return Boolean(hit && Date.now() - hit.at < WINDOW_MS && hit.n >= LIMIT);
}
function counted(ip) {
  const now = Date.now();
  if (seen.size > 5000) for (const [k, v] of seen) if (now - v.at > WINDOW_MS) seen.delete(k);
  const hit = seen.get(ip);
  if (!hit || now - hit.at > WINDOW_MS) seen.set(ip, { at: now, n: 1 });
  else hit.n += 1;
}

const text = (v, max) => (typeof v === "string" ? v.trim().replace(/\s+\n/g, "\n").slice(0, max) : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// What the file really is, from its first bytes, not from its name.
function kindOf(bytes) {
  if (bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46) return { ext: "pdf", type: "application/pdf" };
  if (bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04) return { ext: "docx", type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" };
  if (bytes[0] === 0xd0 && bytes[1] === 0xcf && bytes[2] === 0x11 && bytes[3] === 0xe0) return { ext: "doc", type: "application/msword" };
  return null;
}

const bucketName = () =>
  process.env.FIREBASE_STORAGE_BUCKET ||
  process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET ||
  `${process.env.FIREBASE_PROJECT_ID}.firebasestorage.app`;

async function upload(path, bytes, type) {
  const token = await getAccessToken();
  const url = `https://storage.googleapis.com/upload/storage/v1/b/${encodeURIComponent(bucketName())}/o?uploadType=media&name=${encodeURIComponent(path)}`;
  const res = await fetch(url, { method: "POST", headers: { authorization: `Bearer ${token}`, "content-type": type }, body: bytes });
  if (!res.ok) throw new Error(`Storage upload failed (${res.status}): ${(await res.text().catch(() => "")).slice(0, 200)}`);
}

const fail = (status, error, extra = {}) => Response.json({ ok: false, error, ...extra }, { status });

export async function POST(request) {
  let form;
  try {
    form = await request.formData();
  } catch {
    return fail(400, "Something went wrong sending that. Please try again.");
  }

  // A field people never see. Anything that fills it is a bot: answer as if
  // it worked and keep nothing.
  if (text(form.get("website"), 200)) return Response.json({ ok: true });

  const app = {
    name: text(form.get("name"), 120),
    email: text(form.get("email"), 200).toLowerCase(),
    contactWay: CONTACT_WAYS.includes(form.get("contactWay")) ? form.get("contactWay") : "email",
    contact: text(form.get("contact"), 200),
    location: text(form.get("location"), 120),
    area: AREAS.includes(form.get("area")) ? form.get("area") : "other",
    about: text(form.get("about"), 1500),
    link: text(form.get("link"), 300),
    consent: form.get("consent") === "yes",
  };
  if (app.link && !/^https?:\/\//i.test(app.link)) app.link = `https://${app.link}`;
  const file = form.get("resume");

  const missing = [];
  if (!app.name) missing.push("name");
  if (!EMAIL.test(app.email)) missing.push("email");
  if (app.contactWay !== "email" && app.contact.length < 3) missing.push("contact");
  if (!app.location) missing.push("location");
  if (app.about.length < 40) missing.push("about");
  if (!app.consent) missing.push("consent");
  if (!file || typeof file === "string" || !file.size) missing.push("resume");
  if (missing.length) return fail(400, "Some details are missing.", { missing });
  if (file.size > MAX_BYTES) return fail(400, "Your resume is over 5 MB. Please send a smaller file.", { missing: ["resume"] });

  const bytes = new Uint8Array(await file.arrayBuffer());
  const kind = kindOf(bytes);
  if (!kind) return fail(400, "Please send your resume as a PDF or Word file.", { missing: ["resume"] });

  const fwd = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "";
  const ip = fwd.split(",")[0].trim().slice(0, 64) || "unknown";
  if (limited(ip)) return fail(429, "You've already sent your details today. To change them, email team.forksai@gmail.com.");

  const db = getDb();
  if (!db) {
    console.error("[careers] no Firestore credentials; application not stored");
    return fail(503, "We couldn't take applications just now. Please email team.forksai@gmail.com with your resume.");
  }

  const ref = db.collection("careerApplications").doc();
  const safe = (file.name || "resume").replace(/\.[^.]+$/, "").replace(/[^a-zA-Z0-9 _-]/g, "").trim().slice(0, 60) || "resume";
  const path = `careers/${ref.id}/${safe}.${kind.ext}`;
  try {
    await upload(path, bytes, kind.type);
    await ref.set({
      ...app,
      resume: { path, name: `${safe}.${kind.ext}`, size: file.size, type: kind.type },
      status: "new",
      ip,
      country: request.headers.get("cf-ipcountry") || request.headers.get("x-vercel-ip-country") || null,
      userAgent: (request.headers.get("user-agent") || "").slice(0, 400) || null,
      createdAt: FieldValue.serverTimestamp(),
      keepUntil: new Date(Date.now() + KEEP_DAYS * 864e5).toISOString(),
    });
    counted(ip);
    return Response.json({ ok: true });
  } catch (err) {
    console.error("[careers] save failed:", err);
    return fail(500, "We couldn't save your details. Please try again, or email team.forksai@gmail.com.");
  }
}
