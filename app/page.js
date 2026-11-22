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
  "Free AI Flashcards - Quizlet & Anki Alternative | FORKSAI";
const DESCRIPTION =
  "Free AI flashcard generator and a Quizlet & Anki alternative. Turn any PDF, notes, or video into a study-ready deck in seconds. No credit card required.";
const OG_DESCRIPTION =
  "The Quizlet and Anki alternative that builds your deck for you. Generate customizable AI flashcards from any PDF, notes, slides, YouTube video, or image - set difficulty, question types, and card count. Build a deck you can edit and review with FORKSAI.";

export const metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  keywords:
    "AI flashcards, quizlet alternative, anki alternative, best alternative to quizlet, best alternative to anki, how to make anki cards, customizable AI flashcard generator, configurable flashcard maker, AI notes summarizer, PDF summarizer, Cornell notes generator, outline notes, flashcards from PDF, flashcards from notes, flashcards from YouTube, flashcards from images OCR, PPT to flashcards, AI study tools, spaced repetition, FSRS-5, exam preparation, active recall learning",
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
      "The Quizlet and Anki alternative that builds your deck for you. Customizable AI flashcards from any PDF, notes, slides, video, or image - choose difficulty, question types & card count. Free for students.",
    images: ["https://forksai.app/body.png"],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "FORKSAI",
  url: "https://forksai.app",
  logo: "https://forksai.app/forks-logo.png",
  description:
    "AI-powered study tool that generates flashcards, summaries, and study aids from any text or PDF",
  sameAs: ["https://twitter.com/forksai", "https://www.linkedin.com/company/forksai"],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "Customer Service",
    email: "team.forksai@gmail.com",
  },
  founder: { "@type": "Person", name: "ForksAI Team" },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "FORKSAI",
  description: "AI-powered flashcard generator and study tool for students",
  url: "https://forksai.app",
  applicationCategory: "EducationalApplication",
  offers: SOFTWARE_OFFERS,
  screenshot: { "@type": "ImageObject", url: "https://forksai.app/dashboardpreview.png" },
  operatingSystem: "Web",
  inLanguage: "en",
  developer: { "@type": "Organization", name: "ForksAI" },
  featureList: [
    "Customizable AI flashcard generator with difficulty, question types, card count, and Smart Focus controls",
    "AI notes summarizer with Structured, Cornell, Narrative, and Outline note styles",
    "Generate flashcards from PDF, notes, text, YouTube videos, PowerPoint, or images via OCR",
    "FSRS-5 spaced repetition with configurable retention, learning steps, and review limits",
    "12 study modes including exam simulator, weak spot trainer, and MCQ practice",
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
      name: "Does FORKSAI have an AI notes summarizer?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The AI Notes Summarizer turns any PDF or text into structured study notes. You can choose the note style (Structured, Cornell, Narrative, or Outline), the level of detail, and the focus area, then refine the result in a built-in rich-text editor.",
      },
    },
    {
      "@type": "Question",
      name: "What can FORKSAI create flashcards from?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "FORKSAI generates flashcards from PDF files, pasted notes or text, PowerPoint (PPTX) presentations, YouTube video URLs, and images (handwritten or printed) using built-in OCR.",
      },
    },
    {
      "@type": "Question",
      name: "How is FORKSAI different from Quizlet and Anki?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "FORKSAI generates customizable flashcards automatically from your own material in under 30 seconds, while Quizlet and Anki require manual card creation. FORKSAI includes FSRS-5 spaced repetition - the same modern algorithm used by Anki - plus a configuration panel for difficulty, question types, card count, and note style.",
      },
    },
    {
      "@type": "Question",
      name: "Is FORKSAI free?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The free plan includes one AI-generated flashcard deck every week (up to 20 cards each), one set of AI notes, unlimited manual deck creation, 7 of the 12 study modes, FSRS-5 spaced repetition, 2 Quick Study sessions a week, and progress tracking. The free deck renews every week. Premium adds 100 AI flashcard generations a month on the monthly and yearly plans, or 25 a week on the weekly plan at $4.99 which renews weekly and can be cancelled anytime, plus the 5 AI study modes. No credit card is required to start.",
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
