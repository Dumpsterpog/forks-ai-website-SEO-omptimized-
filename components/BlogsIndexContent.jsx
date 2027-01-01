"use client";

// The blog's front page, redrawn in the home page's look on 31 Dec 2026: the
// moving colour grid behind the title, the newest post across the top, and every
// other post as a card with its own drawing. The list is lib/blogPosts.js.
import { useState } from "react";
import { Search } from "lucide-react";
import HeroCanvas from "@/components/HeroCanvas";
import SiteFooter from "@/components/site/SiteFooter";
import BlogStyles from "@/components/blog/BlogStyles";
import { BlogCta, BlogNav, PostCard } from "@/components/blog/BlogParts";
import { BLOG_GROUPS, BLOG_POSTS } from "@/lib/blogPosts";

export default function BlogsIndexContent() {
  const [query, setQuery] = useState("");
  const [group, setGroup] = useState("All");

  const q = query.trim().toLowerCase();
  const posts = BLOG_POSTS.filter((p) => (group === "All" || p.group === group) && (!q || `${p.title} ${p.description}`.toLowerCase().includes(q)));
  const lead = !q && group === "All";
  // Cards in the rows of three (and of two), so the last one can fill its row.
  const n = posts.length - (lead ? 1 : 0);
  const left = (cols) => (n % cols ? cols - (n % cols) + 1 : 1);

  return (
    <div className="bl">
      <BlogStyles />
      <BlogNav />

      <header className="bl-hero">
        <div className="bl-heroart" aria-hidden="true"><HeroCanvas /></div>
        <div className="bl-wrap bl-herorow">
          <h1 className="bl-h1">Study better.<br />Forget less.</h1>
          <label className="bl-search">
            <Search size={18} aria-hidden="true" />
            <input type="search" placeholder="Search the blog" aria-label="Search the blog" value={query} onChange={(e) => setQuery(e.target.value)} />
          </label>
        </div>
      </header>

      <main className="bl-wrap">
        <div className="bl-pills" role="group" aria-label="Show posts about">
          {[{ name: "All", count: BLOG_POSTS.length }, ...BLOG_GROUPS].map((g) => (
            <button key={g.name} type="button" className="bl-pill" aria-pressed={group === g.name} onClick={() => setGroup(g.name)}>{g.name}<span>{g.count}</span></button>
          ))}
        </div>
        {posts.length ? (
          <div className="bl-grid">
            {posts.map((p, i) => <PostCard key={p.slug} post={p} first={lead && i === 0} tail={i === posts.length - 1 ? { three: left(3), two: left(2) } : undefined} />)}
          </div>
        ) : (
          <p className="bl-none" role="status">No post matches that. Try a shorter word, like &quot;exam&quot; or &quot;Anki&quot;.</p>
        )}
        <BlogCta title="Turn your next lecture into a deck." line="Upload a PDF, slides or photos of your notes. FORKSAI writes the cards and brings each one back before you forget it." where="blog_index" />
      </main>

      <SiteFooter font="'DM Sans', sans-serif" />
    </div>
  );
}
