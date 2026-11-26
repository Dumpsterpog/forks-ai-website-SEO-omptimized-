import NegativeMarkingCalculatorContent from "./NegativeMarkingCalculatorContent";
import { calcToolJsonLd, jsonLdHtml } from "@/lib/calcToolsList";
import { NEGATIVE_MARKING_FAQS } from "@/lib/calcToolsFaqs";
import { TOOL_OG_IMAGE } from "@/lib/studentTools";

export const metadata = {
  // Absolute rather than the root layout's title template, which spells the
  // brand in mixed case. House style is FORKSAI in caps.
  // Search Console (Nov 2026): the page was shown about 4,800 times in four
  // weeks, mostly for "0.25 negative marking means" and "1/4 negative marking
  // means", at position 7 to 10, and almost never clicked. The title and
  // description now answer that question directly.
  title: { absolute: "0.25 Negative Marking Meaning + Calculator (1/4, 1/3) | FORKSAI" },
  description:
    "0.25 negative marking means a quarter of a mark is cut for every wrong answer, so 4 wrong answers cancel 1 right one. See 1/4 and 1/3 worked out, then calculate your score. Free.",
  alternates: {
    canonical: "https://forksai.app/negative-marking-calculator",
  },
  openGraph: {
    type: "website",
    siteName: "FORKSAI",
    title: "What 0.25 Negative Marking Means, and Your Score | FORKSAI",
    description:
      "Work out your score after the penalty for wrong answers, with your accuracy and the point where guessing stops paying. Free, no signup.",
    url: "https://forksai.app/negative-marking-calculator",
    images: TOOL_OG_IMAGE,
  },
};

const schemas = calcToolJsonLd({
  path: "/negative-marking-calculator",
  name: "FORKSAI Negative Marking Calculator",
  description:
    "A free browser-based calculator for exams that deduct marks for wrong answers. It takes the total questions, the number attempted, the number correct, the marks per correct answer and the penalty per wrong answer, and returns the projected score, the score as a percentage, accuracy, attempt rate and the accuracy at which guessing breaks even.",
  faqs: NEGATIVE_MARKING_FAQS,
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
      <NegativeMarkingCalculatorContent />
    </>
  );
}
