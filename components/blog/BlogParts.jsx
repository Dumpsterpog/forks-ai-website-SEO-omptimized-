"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { goToDashboard } from "@/lib/goToDashboard";
import { trackSignupClick } from "@/lib/track";
import Logo from "@/components/site/Logo";
import BlogCover from "@/components/blog/BlogCover";

const go = (where, signin) => { trackSignupClick(where, signin); goToDashboard({ entry: where, signin }); };

const LINKS = [["AI tutor", "/ai-tutor"], ["Past papers", "/past-papers"], ["Free tools", "/tools"], ["Pricing", "/#pricing"], ["Blog", "/blogs"]];

// The home page's bar: it floats as a card once the page scrolls.
export function BlogNav() {
  const [up, setUp] = useState(false);
  useEffect(() => {
    const onScroll = () => setUp(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="bl-navwrap">
      <nav className="bl-nav" data-up={up} aria-label="Main">
        <Link href="/" className="fk-logo" aria-label="FORKSAI, home"><Logo height={30} title="" /></Link>
        <div className="bl-links">
          {LINKS.map(([label, href]) => <Link key={href} href={href} prefetch={false} className="bl-link">{label}</Link>)}
        </div>
        <div className="bl-btns">
          <button type="button" className="bl-login" onClick={() => go("blog_nav", "login")}>Login</button>
          <button type="button" className="bl-start" onClick={() => go("blog_nav", "signup")}>Get started</button>
        </div>
      </nav>
    </div>
  );
}

// A post as a card: its drawing, its title and how long it takes. `first` is the
// newest one across the top of the blog's front page.
// `tail` is how many cards of a row are left over for the last one, on a wide
// screen and a narrower one: it stretches over them, so no hole is left.
export function PostCard({ post, first = false, tail }) {
  const wide = tail && (tail.three > 1 || tail.two > 1);
  const vars = wide ? { "--s3": tail.three, "--s2": tail.two, "--tile": tail.three === 1 ? "auto" : tail.three === 2 ? "52%" : "40%", "--tile2": tail.two > 1 ? "50%" : "auto", "--dir2": tail.two > 1 ? "row" : "column", "--dir3": tail.three > 1 ? "row" : "column" } : undefined;
  return (
    <Link href={post.href} prefetch={false} className={`bl-card${first ? " bl-first" : wide ? " bl-last" : ""}`} style={vars}>
      <span className="bl-tile" style={{ background: post.tile }}><BlogCover slug={post.slug} /></span>
      <span className="bl-cardtext">
        <strong>{post.title}</strong>
        {(first || wide) && <span className="bl-desc">{post.description}</span>}
        <span className="bl-meta">{first ? `${post.date}, ` : ""}{post.readTime} read</span>
      </span>
    </Link>
  );
}

export function BlogCta({ title, line, where, button = "Start free" }) {
  return (
    <section className="bl-cta">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/miso/still.webp" alt="" width={132} height={120} loading="lazy" style={{ width: 132, height: "auto" }} />
      <h2>{title}</h2>
      {line && <p>{line}</p>}
      <button type="button" onClick={() => go(where, "signup")}>{button}</button>
    </section>
  );
}
