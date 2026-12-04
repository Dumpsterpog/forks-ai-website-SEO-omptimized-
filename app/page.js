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

const mnSerif = DM_Serif_Display({ variable: "--font-mn-serif", weight: "400", subsets: ["latin"], display: "swap" });
const mnSans = DM_Sans({ variable: "--font-mn-sans", subsets: ["latin"], display: "swap" });
import { SOFTWARE_OFFERS } from "@/lib/pricing";

const TITLE =
  "FORKSAI: Free AI Flashcards and an AI Tutor for Your Own PDFs";
const DESCRIPTION =
  "Free AI flashcards from your PDFs, notes and slides, spaced repetition that quizzes every card, an AI tutor that teaches your PDF, and past papers. A Quizlet alternative that builds the deck for you.";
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

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "FORKSAI",
  alternateName: ["Forks AI", "ForksAI", "Fork AI"],
  url: "https://forksai.app",
  logo: "https://forksai.app/forks-logo.png",
  description:
    "FORKSAI is an AI study app: flashcards and notes from a student's own material, spaced repetition reviews, an AI tutor for their PDFs, mock exams and past papers.",
  sameAs: [
    "https://twitter.com/forksai",
    "https://www.linkedin.com/company/forksai",
    "https://www.producthunt.com/products/forksai",
    "https://peerlist.io/teamforksai/project/forksai--free-ai-flashcard-generator",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Customer Service",
    email: "team.forksai@gmail.com",
  },
};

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
  operatingSystem: "Web",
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

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Can I customize the flashcards FORKSAI generates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Before each generation, FORKSAI's configuration panel lets you set the difficulty (Easy, Medium, or Hard), the question types, the number of cards, and Smart Focus tags that tell the AI which topics or chapters to prioritize. It is a fully customizable AI flashcard generator, not a fixed one-click tool.",
      },
    },
    {
      "@type": "Question",
      name: "Does FORKSAI have an AI notes maker?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. AI Notes turns a PDF, slides or pasted text into study notes in one of six styles: structured, Cornell, narrative, outline, a revision sheet, or questions and answers. You choose the level of detail and the focus, then edit the notes in a built-in editor or turn them into flashcards.",
      },
    },
    {
      "@type": "Question",
      name: "What can FORKSAI create flashcards from?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "PDF files (scanned ones too), Word and PowerPoint files, pasted notes, up to 10 photos of handwritten or printed pages, a web article, or a typed topic when you have no notes yet. You can also import decks from Quizlet, Anki (.apkg) and CSV files.",
      },
    },
    {
      "@type": "Question",
      name: "Does FORKSAI have an AI tutor?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Upload a PDF and Miso, the AI tutor, teaches it one section at a time, aloud, on a whiteboard: the idea in plain words, how it works, a worked example, the mistake students make, and a check question. Miso can show the PDF's own figures and redraw circuits. A free account gets one minute of the tutor to try it.",
      },
    },
    {
      "@type": "Question",
      name: "How is FORKSAI different from Quizlet?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "On Quizlet you type the cards yourself or study someone else's set. FORKSAI builds the deck from your own notes and PDFs, then quizzes you on each card in reviews (multiple choice, typed answers marked on meaning, or fill in the blank) on an FSRS spaced repetition schedule fitted to you. It also has an AI tutor for your PDFs, mock exams written from your material, and past papers.",
      },
    },
    {
      "@type": "Question",
      name: "Is FORKSAI free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The free plan includes one AI-generated flashcard deck every week (up to 20 cards), one set of AI notes, unlimited manual decks and spaced repetition reviews, two Quick Study sessions a week, a minute of the AI tutor, one mock exam a month, and past papers to sit. Scholar, the paid plan, adds 100 AI decks a month on the monthly ($6.99) and yearly ($14.99) plans or 25 a week on the weekly plan ($4.99), the AI tutor and every AI study mode. No credit card is needed to start.",
      },
    },
  ],
};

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
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <LandingV2 />
    </>
  );
}
