import AttendanceCalculatorContent from "@/components/AttendanceCalculatorContent";
import { toolJsonLd, jsonLdHtml, TOOL_OG_IMAGE } from "@/lib/studentTools";
import { ATTENDANCE_FAQS } from "@/lib/toolFaqs";

export const metadata = {
  // Absolute rather than the root layout's title template, which spells the
  // brand in mixed case. House style is FORKSAI in caps.
  title: { absolute: "Attendance Calculator: How Many Classes to Reach 75%? | FORKSAI" },
  description:
    "How many classes do you need to attend to reach 75%? Enter classes held and attended to see the number to attend in a row, or how many you can still skip. Works for 75%, 80% or any rule. Free.",
  alternates: {
    canonical: "https://forksai.app/attendance-calculator",
  },
  openGraph: {
    type: "website",
    siteName: "FORKSAI",
    title: "Attendance Calculator (75% Rule) | FORKSAI",
    description:
      "Work out how many classes you can skip, or how many you must attend, to stay above your college's 75% attendance requirement. Free, no signup.",
    url: "https://forksai.app/attendance-calculator",
    images: TOOL_OG_IMAGE,
  },
};

const schemas = toolJsonLd({
  path: "/attendance-calculator",
  name: "FORKSAI Attendance Calculator",
  description:
    "A free browser-based attendance calculator that answers both directions of the 75% attendance question: how many classes you can still skip, and how many consecutive classes you must attend to reach the required percentage.",
  faqs: ATTENDANCE_FAQS,
});

export default function Page() {
  return (
    <>
      {schemas.map((schema, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdHtml(schema) }}
        />
      ))}
      <AttendanceCalculatorContent />
    </>
  );
}
