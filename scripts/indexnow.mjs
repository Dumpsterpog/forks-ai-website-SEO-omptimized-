// Tells Bing (and the other IndexNow engines: Yandex, Seznam, Naver) about
// every page in the live sitemap, so new and changed pages are crawled in
// hours rather than weeks. Run after a deploy: npm run seo:indexnow
// The key file is public/3c8b0f6f9199c4a43718fa7249ffff48.txt; it must stay deployed at that address.
// https://www.indexnow.org/documentation

const HOST = "forksai.app";
const KEY = "3c8b0f6f9199c4a43718fa7249ffff48";

const res = await fetch(`https://${HOST}/sitemap.xml`);
if (!res.ok) throw new Error(`Could not read the sitemap: HTTP ${res.status}`);
const xml = await res.text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
console.log(`${urls.length} pages in the sitemap`);

// IndexNow takes up to 10,000 addresses a request.
for (let i = 0; i < urls.length; i += 10000) {
  const urlList = urls.slice(i, i + 10000);
  const r = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
  });
  // 200 and 202 both mean accepted.
  console.log(`Sent ${urlList.length}: HTTP ${r.status}`);
}
