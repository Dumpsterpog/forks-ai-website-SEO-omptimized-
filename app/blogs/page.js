import { BLOG_POSTS } from "@/lib/blogPosts";
import BlogsIndexContent from "@/components/BlogsIndexContent";

export const metadata = {
  title: "Study Hacks, AI Tips & Student Guides",
  description:
    "Read FORKSAI guides on AI flashcards, spaced repetition, active recall, study modes, and how AI is changing the way students learn.",
  alternates: { canonical: "https://forksai.app/blogs" },
  openGraph: {
    type: "website",
    title: "Study Hacks, AI Tips & Student Guides | FORKSAI Blog",
    description:
      "Read FORKSAI guides on AI flashcards, spaced repetition, active recall, study modes, and how AI is changing the way students learn.",
    url: "https://forksai.app/blogs",
    siteName: "FORKSAI",
    locale: "en_US",
    images: [{ url: "https://forksai.app/body.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@forksai",
    creator: "@forksai",
    title: "Study Hacks, AI Tips & Student Guides | FORKSAI Blog",
    description:
      "Read FORKSAI guides on AI flashcards, spaced repetition, active recall, study modes, and how AI is changing the way students learn.",
    images: ["https://forksai.app/body.png"],
  },
};

const collectionSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Study Hacks, AI Tips & Student Guides",
  url: "https://forksai.app/blogs",
  description:
    "Read FORKSAI guides on AI flashcards, spaced repetition, active recall, study modes, and how AI is changing the way students learn.",
  mainEntity: {
    "@type": "ItemList",
    itemListElement: BLOG_POSTS.map((post, i) => ({
      "@type": "ListItem",
      position: i + 1,
      url: `https://forksai.app${post.href}`,
      name: post.title,
    })),
  },
};

export default function BlogsIndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }}
      />
      <BlogsIndexContent />
    </>
  );
}
