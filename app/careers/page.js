import { Caveat, DM_Sans } from "next/font/google";
import CareersPage from "@/components/careers/CareersPage";

// Drawn like the affiliate site (affiliate.forksai.app), with its own nav and
// footer, so it does not use SitePage.
const dm = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-dm" });
const caveat = Caveat({ subsets: ["latin"], weight: ["600"], display: "swap", variable: "--font-caveat" });

const DESCRIPTION =
  "Work on FORKSAI, the study app that turns students' own notes and PDFs into flashcards, mock exams and lessons with an AI tutor. No open roles right now: leave your details to be considered for future ones.";

export const metadata = {
  title: "Careers",
  description: DESCRIPTION,
  alternates: { canonical: "https://forksai.app/careers" },
  openGraph: {
    images: [{ url: "https://forksai.app/body.png", width: 1200, height: 630 }],
    type: "website",
    title: "Careers | FORKSAI",
    description: DESCRIPTION,
    url: "https://forksai.app/careers",
    siteName: "FORKSAI",
  },
};

export default function Careers() {
  return (
    <div className={`${dm.variable} ${caveat.variable}`}>
      <CareersPage />
    </div>
  );
}
