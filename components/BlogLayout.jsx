"use client";

// Every blog post's page, in the home page's look since 31 Dec 2026: the title
// on the post's own colour with its drawing, the headings as a list that follows
// the reader on a wide screen, then the links, a way to start and three posts to
// read next. The post's words are the children; their headings are found on the
// page, so a post needs no list of its own.
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import StudyResourceLinks from "@/components/StudyResourceLinks";
import SiteFooter from "@/components/site/SiteFooter";
import BlogCover from "@/components/blog/BlogCover";
import BlogStyles from "@/components/blog/BlogStyles";
import { BlogCta, BlogNav, PostCard } from "@/components/blog/BlogParts";
import { BLOG_POSTS, keepReading } from "@/lib/blogPosts";

const idOf = (text) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function useHeadings(ref) {
  const [list, setList] = useState([]);
  const [now, setNow] = useState("");
  useEffect(() => {
    const all = [...ref.current.querySelectorAll("h2, h3")];
    // A question under a section's own heading is not a section.
    const heads = all.filter((h) => h.tagName === "H2" || !h.closest("section"));
    heads.forEach((h) => { h.id = h.id || idOf(h.textContent); });
    setList(heads.map((h) => ({ id: h.id, text: h.textContent })));
    const onScroll = () => {
      const past = heads.filter((h) => h.getBoundingClientRect().top < 150);
      setNow(past.length ? past[past.length - 1].id : "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [ref]);
  return [list, now];
}

export default function BlogLayout({ title, date, readTime, ctaHeading, ctaDesc, children }) {
  const slug = (usePathname() || "").replace(/\/$/, "").split("/").pop();
  const tile = BLOG_POSTS.find((p) => p.slug === slug)?.tile || "#93A5F0";
  const body = useRef(null);
  const [heads, now] = useHeadings(body);

  return (
    <div className="bl">
      <BlogStyles />
      <BlogNav />

      <main className="bl-wrap">
        <header className="bl-head" style={{ background: tile }}>
          <div>
            <Link href="/blogs" className="bl-back">All posts</Link>
            <h1>{title}</h1>
            <p>{date}, {readTime} read</p>
          </div>
          <BlogCover slug={slug} />
        </header>

        <div className="bl-cols">
          <nav className="bl-toc" aria-label="On this page">
            {heads.length > 2 && heads.map((h) => <a key={h.id} href={`#${h.id}`} aria-current={now === h.id || undefined}>{h.text}</a>)}
          </nav>
          <div>
            <article className="bl-body" ref={body}>{children}</article>
            <div className="bl-more"><StudyResourceLinks /></div>
          </div>
        </div>

        <BlogCta title={ctaHeading.replace(/\.$/, "")} line={ctaDesc} where={`blog_${slug}`} />

        <section>
          <h2 className="bl-keep">Keep reading</h2>
          <div className="bl-grid" style={{ marginBottom: 96 }}>
            {keepReading(slug).map((p) => <PostCard key={p.slug} post={p} />)}
          </div>
        </section>
      </main>

      <SiteFooter font="'DM Sans', sans-serif" />
    </div>
  );
}
