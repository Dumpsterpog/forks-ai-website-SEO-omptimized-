import LandingV2 from "@/components/landing/LandingV2";
// The previous landing page, kept for a one-line switch back:
// import HomeLanding from "@/components/HomeLanding";
import { DM_Sans, DM_Serif_Display } from "next/font/google";
import MaintenancePage from "@/components/maintenance/MaintenancePage";

// While the new dashboard is being pushed and tested in production, the home
// page shows the maintenance page instead of the landing page. Set this back
// to false to bring the landing page back; nothing else needs to change. The
// title, description and schema below stay as they are, so search results
// keep describing FORKSAI rather than the maintenance notice.
const MAINTENANCE = false;

const mnSerif = DM_Serif_Display({ variable: "--font-mn-serif", weight: "400", subsets: ["latin"], display: "swap", preload: false });
const mnSans = DM_Sans({ variable: "--font-mn-sans", subsets: ["latin"], display: "swap", preload: false });
import { SOFTWARE_OFFERS } from "@/lib/pricing";
import { organizationJsonLd } from "@/lib/forksaiFacts";

// "AI study app" leads (15 Dec 2026): the old title named flashcards and the
// tutor but never the category students search for ("ai study app", "ai study
// tool"), and the home page is the one page strong enough to rank for it. The
// H1 is "Learn anything, and remember it." (30 Dec 2026; the one before it was
// nearly RemNote's own).
const TITLE =
  "FORKSAI: AI Study App for Flashcards, Tutoring and Exams";
const DESCRIPTION =
  "An AI study app built on your own PDFs and slides: it writes the flashcards, an AI tutor teaches each chapter, then mock exams test you. Free to start.";
const OG_DESCRIPTION =
  "The Quizlet alternative that builds your deck for you. Turn a PDF, notes, slides or photos of pages into AI flashcards, review them with spaced repetition that quizzes each card, and have Miso, the AI tutor, teach your PDF on a whiteboard.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords:
    "AI flashcards, AI flashcard generator, quizlet alternative, gizmo alternative, best flashcard app, AI tutor, AI study tools, flashcards from PDF, flashcards from notes, PPT to flashcards, AI notes maker, Cornell notes, PDF summarizer, spaced repetition, FSRS, mock exams, past papers, JEE Main PYQ, exam preparation, active recall",
  alternates: {
    canonical: "https://forksai.app/",
  },
  openGraph: {
    type: "website",
    title: TITLE,
    description: OG_DESCRIPTION,
    url: "https://forksai.app/",
    siteName: "FORKSAI",
    locale: "en_US",
    images: [{ url: "https://forksai.app/body.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    site: "@forksai",
    creator: "@forksai",
    title: TITLE,
    description:
      "The Quizlet alternative that builds your deck for you: AI flashcards from your PDFs and notes, spaced repetition that quizzes each card, and an AI tutor for your PDF. Free for students.",
    images: ["https://forksai.app/body.png"],
  },
};

// The organisation, from lib/forksaiFacts.js, so it matches the About page.
const organizationSchema = organizationJsonLd();

// The site's name in Google's results, with the spellings people search for
// ("forks ai", "forksai", "fork ai" bring nearly every search click).
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "FORKSAI",
  alternateName: ["Forks AI", "ForksAI", "Fork AI"],
  url: "https://forksai.app/",
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "FORKSAI",
  description: "AI flashcards, spaced repetition, an AI tutor for your own PDFs, mock exams and past papers, for students",
  url: "https://forksai.app",
  applicationCategory: "EducationalApplication",
  offers: SOFTWARE_OFFERS,
  screenshot: { "@type": "ImageObject", url: "https://forksai.app/hero-dashboard.webp" },
  operatingSystem: "Web, Android",
  inLanguage: "en",
  developer: { "@type": "Organization", name: "FORKSAI", url: "https://forksai.app" },
  featureList: [
    "AI flashcard generator for PDFs, Word and PowerPoint files, notes, photos of pages, web articles or a typed topic, with card count, difficulty, question types and exam style",
    "FSRS-6 spaced repetition that asks each card as multiple choice, a typed answer or a fill in the blank, and marks typed answers on meaning",
    "AI tutor that teaches a section of the student's own PDF aloud on a whiteboard, with worked examples and check questions",
    "Mock exams written from a PDF or a deck, and past papers sat online in the exam's own pattern",
    "AI notes in six styles, including Cornell, outline and revision sheets",
    "Import from Quizlet, Anki (.apkg) and CSV; export to PDF and CSV",
    "Web app and Android app",
  ],
};

// The questions and answers live on /faq, with their FAQPage data next to
// the questions shown there. This page shows no FAQ, and FAQ data for
// questions a page does not show breaks Google's structured data rules
// (removed 4 Dec 2026).

export default function Home() {
  if (MAINTENANCE) return <MaintenancePage fontClass={`${mnSerif.variable} ${mnSans.variable}`} />;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
      />
      <LandingV2 />
    </>
  );
}
