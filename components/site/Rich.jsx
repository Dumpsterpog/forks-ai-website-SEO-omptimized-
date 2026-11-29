import Link from "next/link";

// "[words](/path)" in copy becomes a link to that page, "**words**" bold.
export default function Rich({ text, linkClassName }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    parts.push(m[3]
      ? <strong key={m.index} style={{ color: "#11002e" }}>{m[3]}</strong>
      : <Link key={m.index} href={m[2]} prefetch={false} className={linkClassName}>{m[1]}</Link>);
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

