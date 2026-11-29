import ReportContentForm from "@/components/landing/ReportContentForm";

const DESCRIPTION =
  "Own the rights to something that appears on FORKSAI without your permission? Tell us where it is and we'll review it and take it down where needed.";

export const metadata = {
  title: "Report your content",
  description: DESCRIPTION,
  alternates: { canonical: "https://forksai.app/report-content" },
  openGraph: {
    images: [{ url: "https://forksai.app/body.png", width: 1200, height: 630 }],
    type: "website",
    title: "Report your content | FORKSAI",
    description: DESCRIPTION,
    url: "https://forksai.app/report-content",
    siteName: "FORKSAI",
  },
};

export default function ReportContentPage() {
  return <ReportContentForm />;
}
