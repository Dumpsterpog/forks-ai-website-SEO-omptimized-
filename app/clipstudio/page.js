import ClipStudioContent from "@/components/ClipStudioContent";
import { OFF_TOPIC_ROBOTS } from "@/lib/offTopicTools";

export const metadata = {
  title: "ClipStudio - AI Video Clipping",
  description:
    "Upload a long video and ClipStudio finds the best moments, clips them, and formats them for Shorts, Reels, and TikTok. No timeline editing required.",
  alternates: {
    canonical: "https://forksai.app/clipstudio",
  },
  // A video tool's waitlist, not a study page: out of search (lib/offTopicTools.js).
  robots: OFF_TOPIC_ROBOTS,
  openGraph: {
    images: [{ url: "https://forksai.app/body.png", width: 1200, height: 630 }],
    title: "ClipStudio - AI Video Clipping | FORKSAI",
    description:
      "Turn one long video into clean, ready-to-post clips for Shorts, Reels, and TikTok - automatically, with FORKSAI's ClipStudio.",
    url: "https://forksai.app/clipstudio",
    type: "website",
  },
};

export default function Page() {
  return <ClipStudioContent />;
}
