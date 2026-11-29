// The hub's sections. Every member is read out of the list that already owns
// the tool, so a tool added to lib/studentTools.js, lib/calcToolsList.js,
// lib/imageTools.js, lib/pdfTools.js, lib/formatToolsMeta.js or
// lib/textToolsList.js reaches the hub, its JSON-LD and the sitemap without
// its name or its blurb being typed a second time.
//
// Plain module with no browser access at import time: app/tools/page.js is a
// Server Component and imports it to build the ItemList.

import { TOOLS } from "@/lib/studentTools";
import { CALC_TOOLS } from "@/lib/calcToolsList";
import { IMAGE_TOOLS } from "@/lib/imageTools";
import { PDF_TOOLS } from "@/lib/pdfTools";
import { FORMAT_TOOLS } from "@/lib/formatToolsMeta";
import { TEXT_TOOLS } from "@/lib/textToolsList";
import { onTopic } from "@/lib/offTopicTools";

// The converter group is the longest, and its source order is the order the
// pages were built in, which buries the ones people arrive looking for.
// Anything not named here keeps its list position, after the ones that are.
const CONVERTER_LEAD = [
  "/compress-image",
  "/image-converter",
  "/word-counter",
  "/qr-code-generator",
];

function leadWith(tools, order) {
  const rank = (tool) => {
    const at = order.indexOf(tool.href);
    return at === -1 ? order.length : at;
  };
  // Array sort is stable, so the tools that share the fallback rank stay in
  // the order the source list put them in.
  return [...tools].sort((a, b) => rank(a) - rank(b));
}

export const TOOL_GROUPS = [
  {
    id: "study",
    title: "Study calculators",
    intro:
      "Attendance, final grades, weighted GPA, study planning, focus timing, and notes turned into flashcards.",
    // Longer copy per card than the other groups, so these get two columns
    // rather than three.
    wide: true,
    tools: TOOLS,
  },
  {
    // Its own group rather than more cards under Study calculators, which is
    // already the two-column section and which the tool page footer leaves out
    // because that footer lists those four in a column of its own. A separate
    // group keeps this one linked from every footer on the site.
    id: "calc",
    title: "Everyday calculators",
    intro:
      "Age, percentages, marks, SGPA and CGPA, and the score negative marking actually leaves you.",
    tools: CALC_TOOLS,
  },
  {
    id: "image",
    title: "Image tools",
    intro:
      "Resize, crop and hit the exact pixel and file size an application form asks for.",
    tools: IMAGE_TOOLS,
  },
  {
    id: "pdf",
    title: "PDF tools",
    intro:
      "Merge, split, rotate and convert PDFs on your own device, without uploading them.",
    tools: PDF_TOOLS,
  },
  {
    id: "convert",
    title: "File and text converters",
    intro:
      "Change a file from one format into another, and count, compare or reshape what you have written.",
    tools: leadWith([...FORMAT_TOOLS, ...TEXT_TOOLS], CONVERTER_LEAD),
  },
];

// Every tool page, off-topic ones included, for the usage counter.
export const EVERY_TOOL = TOOL_GROUPS.flatMap((group) => group.tools);

// The study tools: what the hub, the footers and the sitemap list. The
// developer and general utilities (lib/offTopicTools.js) are left out.
for (const group of TOOL_GROUPS) group.tools = group.tools.filter(onTopic);
export const ALL_TOOLS = TOOL_GROUPS.flatMap((group) => group.tools);
