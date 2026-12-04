// Where FORKSAI is listed, as each site's "Featured on" button: under the home
// page's hero and in the footer. CodeHype's and DodoLaunch's are their own badge images (CodeHype checks
// for it). Product Hunt's image shows the live upvote count, which read 0 at
// launch, and Peerlist and Indie Hackers have none, so those three are drawn
// here in the same shape and size.
export const FEATURED = [
  { name: "Product Hunt", url: "https://www.producthunt.com/products/forksai?utm_source=badge-featured&utm_medium=badge", tile: "P", round: true, ink: "#FF6154" },
  { name: "CodeHype", url: "https://www.codehype.ai/product/forksai?utm_source=codehype_badge", img: "https://www.codehype.ai/badges/forksai.svg?variant=find-us&v=20", w: 150 },
  { name: "Peerlist", url: "https://peerlist.io/teamforksai/project/forksai--free-ai-flashcard-generator", tile: "P", ink: "#00AA45" },
  { name: "Indie Hackers", url: "https://www.indiehackers.com/product/forksai", tile: "IH", ink: "#0E2439" },
  { name: "DodoLaunch", url: "https://dodolaunch.com/p/forksai?ref=badge", img: "https://dodolaunch.com/badge/forksai?theme=light", w: 200, alt: "FORKSAI on DodoLaunch" },
];

const SANS = "Helvetica, Arial, sans-serif";

function DrawnBadge({ f }) {
  return (
    <span style={{ display: "flex", alignItems: "center", gap: 10, height: 54, boxSizing: "border-box", padding: "0 18px 0 10px", background: "#FFFFFF", border: `1px solid ${f.ink}`, borderRadius: 10, fontFamily: SANS }}>
      <span style={{ width: 34, height: 34, borderRadius: f.round ? "50%" : 8, background: f.ink, color: "#FFFFFF", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 800, fontSize: 15 }}>{f.tile}</span>
      <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", lineHeight: 1 }}>
        <span style={{ fontSize: 9, fontWeight: 700, letterSpacing: "0.04em", color: f.ink }}>FEATURED ON</span>
        <span style={{ fontSize: 21, fontWeight: 700, color: f.ink, marginTop: 4, whiteSpace: "nowrap" }}>{f.name}</span>
      </span>
    </span>
  );
}

// `skip` leaves out a site already shown nearby (the footer keeps CodeHype's
// own snippet as CodeHype gave it).
export default function FeaturedBadges({ skip = [], lazy = false, className, style }) {
  return (
    <div className={className} aria-label="FORKSAI is featured on" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12, ...style }}>
      {FEATURED.filter((f) => !skip.includes(f.name)).map((f) => (
        <a key={f.name} href={f.url} target="_blank" rel="noopener noreferrer" aria-label={`Find FORKSAI on ${f.name}`} style={{ display: "block", textDecoration: "none", borderRadius: 10 }}>
          {f.img ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={f.img} alt={f.alt || `Featured on ${f.name}`} width={f.w} height={54} loading={lazy ? "lazy" : "eager"} decoding="async" style={{ display: "block", height: 54, width: "auto", border: 0 }} />
          ) : (
            <DrawnBadge f={f} />
          )}
        </a>
      ))}
    </div>
  );
}
