import { BUILD_STAMP } from "@/lib/buildStamp";
// FORKSAI's release notes, read from the app when the site is built (the same
// published changelogs the app's own What's new page shows). Each release is a
// page at /changelog/<slug>, listed at /changelog, in the sitemap, the RSS
// feed and llms.txt. A release published after a build shows at the next deploy.

const APP_ORIGIN = process.env.FORKSAI_APP_ORIGIN || "https://dashboard.forksai.app";

export const CHANGELOG_URL = "https://forksai.app/changelog";
export const releaseUrl = (r) => `${CHANGELOG_URL}/${r.slug}`;

// The app's four kinds, in the order a release lists them.
export const KINDS = [
  { id: "new", label: "New", one: "new feature", many: "new features" },
  { id: "improvement", label: "Improved", one: "improvement", many: "improvements" },
  { id: "fix", label: "Fixed", one: "fix", many: "fixes" },
  { id: "patch", label: "Patch", one: "patch", many: "patches" },
];

let pending = null;

// One request per build process; newest release first.
export function getChangelogs() {
  if (!pending) {
    pending = (async () => {
      try {
        const res = await fetch(`${APP_ORIGIN}/api/userHandler?action=seoChangelogs&build=${BUILD_STAMP}`, { cache: "force-cache" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const body = await res.json();
        return Array.isArray(body?.releases) ? body.releases : [];
      } catch (err) {
        // A build without release notes still ships the rest of the site.
        console.warn("[changelogs] could not load changelogs:", err?.message || err);
        return [];
      }
    })();
  }
  return pending;
}

export async function getRelease(slug) {
  const all = await getChangelogs();
  const i = all.findIndex((r) => r.slug === slug);
  if (i < 0) return null;
  // Newer and older neighbours, for the links at the foot of a release.
  return { release: all[i], newer: all[i - 1] || null, older: all[i + 1] || null };
}

export const groupChanges = (release) =>
  KINDS.map((k) => ({ ...k, items: release.changes.filter((c) => c.type === k.id) })).filter((g) => g.items.length);

// "3 new features, 5 improvements and 2 fixes"
export function changeSummary(release) {
  const parts = groupChanges(release).map((g) => `${g.items.length} ${g.items.length === 1 ? g.one : g.many}`);
  if (parts.length < 2) return parts[0] || "";
  return `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`;
}

export const releaseDate = (r, opts = { day: "numeric", month: "long", year: "numeric" }) =>
  r.date ? new Date(r.date).toLocaleDateString("en-GB", { timeZone: "UTC", ...opts }) : "";

export const clip = (s, n) => (s.length > n ? `${s.slice(0, n - 1).trimEnd()}...` : s);
