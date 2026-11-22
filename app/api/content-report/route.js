// "Report your content": a rights holder tells us their work is on FORKSAI
// without permission. Each report is kept in contentReports/{autoId} with
// status "open" for the team to review; nothing is removed automatically.
//
// The form asks for what a notice needs to be acted on: who is reporting, the
// original work, where it is on FORKSAI, a good-faith statement, an accuracy
// and authority statement, and a typed signature.

import { FieldValue, getDb } from "@/lib/firebaseAdmin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Five reports an hour from one address. Best effort: each server instance
// keeps its own count, which is enough to stop a script filling the queue.
const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;
const seen = new Map();

function limited(ip) {
  const now = Date.now();
  if (seen.size > 5000) {
    for (const [k, v] of seen) if (now - v.at > WINDOW_MS) seen.delete(k);
  }
  const hit = seen.get(ip);
  if (!hit || now - hit.at > WINDOW_MS) {
    seen.set(ip, { at: now, n: 1 });
    return false;
  }
  hit.n += 1;
  return hit.n > LIMIT;
}

const text = (v, max) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Something went wrong sending that. Please try again." }, { status: 400 });
  }

  // A field people never see. Anything that fills it is a bot: answer as if
  // it worked and keep nothing.
  if (text(body?.website, 200)) return Response.json({ ok: true, ref: "R-0000" });

  const report = {
    name: text(body?.name, 120),
    email: text(body?.email, 200).toLowerCase(),
    organisation: text(body?.organisation, 160),
    originalWork: text(body?.originalWork, 3000),
    originalUrl: text(body?.originalUrl, 600),
    locations: text(body?.locations, 3000),
    goodFaith: body?.goodFaith === true,
    accurate: body?.accurate === true,
    signature: text(body?.signature, 120),
  };

  const missing = [];
  if (!report.name) missing.push("name");
  if (!EMAIL.test(report.email)) missing.push("email");
  if (report.originalWork.length < 10) missing.push("originalWork");
  if (report.locations.length < 10) missing.push("locations");
  if (!report.goodFaith || !report.accurate) missing.push("statements");
  if (!report.signature) missing.push("signature");
  if (missing.length) return Response.json({ ok: false, missing }, { status: 400 });

  // Cloudflare's headers first (the site runs as a Worker).
  const fwd = request.headers.get("cf-connecting-ip") || request.headers.get("x-forwarded-for") || "";
  const ip = fwd.split(",")[0].trim().slice(0, 64) || "unknown";
  if (limited(ip)) {
    return Response.json({ ok: false, error: "You've sent several reports in the last hour. Please wait a little, or email team.forksai@gmail.com." }, { status: 429 });
  }

  const db = getDb();
  if (!db) {
    console.error("[content-report] no Firestore credentials; report not stored");
    return Response.json({ ok: false, error: "We couldn't take reports just now. Please email team.forksai@gmail.com." }, { status: 503 });
  }

  try {
    const ref = await db.collection("contentReports").add({
      ...report,
      status: "open",
      ip,
      country: request.headers.get("cf-ipcountry") || request.headers.get("x-vercel-ip-country") || null,
      userAgent: (request.headers.get("user-agent") || "").slice(0, 400) || null,
      createdAt: FieldValue.serverTimestamp(),
    });
    return Response.json({ ok: true, ref: `R-${ref.id.slice(0, 6).toUpperCase()}` });
  } catch (err) {
    console.error("[content-report] write failed:", err);
    return Response.json({ ok: false, error: "We couldn't save your report. Please try again, or email team.forksai@gmail.com." }, { status: 500 });
  }
}
