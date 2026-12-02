import { CHANGELOG_URL, getChangelogs, groupChanges } from "@/lib/changelogs";

// The changelog as RSS 2.0, newest release first, for feed readers and the
// search engines that read feeds. Built with the site.
export const dynamic = "force-static";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const releases = await getChangelogs();
  const items = releases.map((r) => {
    const url = `${CHANGELOG_URL}/${r.slug}`;
    const html = groupChanges(r).map((g) => `<h3>${esc(g.label)}</h3><ul>${g.items.map((c) => `<li>${esc(c.text)}</li>`).join("")}</ul>`).join("");
    return `    <item>
      <title>${esc(`FORKSAI ${r.version}: ${r.title}`)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
${r.date ? `      <pubDate>${new Date(r.date).toUTCString()}</pubDate>\n` : ""}      <description>${esc(html)}</description>
    </item>`;
  }).join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>FORKSAI changelog</title>
    <link>${CHANGELOG_URL}</link>
    <atom:link href="${CHANGELOG_URL}/feed.xml" rel="self" type="application/rss+xml" />
    <description>Every FORKSAI release: new features, improvements and fixes.</description>
    <language>en</language>
${releases[0]?.date ? `    <lastBuildDate>${new Date(releases[0].date).toUTCString()}</lastBuildDate>\n` : ""}${items}
  </channel>
</rss>
`;
  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8", "Cache-Control": "public, max-age=3600, s-maxage=86400" },
  });
}
