import Link from "next/link";
import BlogLayout from "@/components/BlogLayout";
import { fieldNote, fieldNoteMetadata, fieldNoteSchema } from "@/lib/fieldNotes";

const SLUG = "flashcard-reviews-that-quiz-you";
const post = fieldNote(SLUG);
export const metadata = fieldNoteMetadata(SLUG);

const H = "font-serif font-black text-2xl text-[#111] mt-10 mb-2";
const A = "font-bold text-[#111] underline underline-offset-2";

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(fieldNoteSchema(SLUG)) }} />
      <BlogLayout
        title={post.title}
        category={post.category}
        author="The FORKSAI team"
        date={post.date}
        readTime={post.readTime}
        ctaHeading="Reviews that check your answer."
        ctaDesc="Make a deck from your notes and FORKSAI asks every card as a pick, a typed answer or a fill in the blank. Free to start."
      >
        <p>
          The classic flashcard review is honest work on paper: you read the question, you think of the answer, you flip, and you tell the app whether you got it. In practice the middle step gets skipped. You glance at the question, feel that you know it, flip, recognise the answer and press &quot;Got it&quot;. Recognising an answer is much easier than producing one, and the exam asks you to produce it.
        </p>
        <p>
          On 21 November 2026 we changed how reviews work in FORKSAI so that the app asks the question instead of trusting the flip. This post is what we found when we tried, because it turned out to be harder than it sounds.
        </p>

        <h3 className={H}>The problem: AI-made answers are long</h3>
        <p>
          Most decks in FORKSAI are made by AI from a student&apos;s own PDF or notes. Those answers are written to be complete, and complete answers are long. In November 2026 the median answer on an AI-made card was 146 characters, about the length of this sentence and the one before it.
        </p>
        <p>
          Our first version only turned a card into a multiple choice question when the answer was short, 110 characters or less. Everything longer fell back to the old think-and-flip. Two thirds of cards fell back. A quiz that skips two thirds of the deck is not a quiz.
        </p>

        <h3 className={H}>Four ways to ask the same card</h3>
        <p>Every card is now asked one of four ways, picked for that card at that moment:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><b>Pick from four.</b> The right answer sits beside three wrong ones. The wrong ones are the answers of other cards of similar length, from the same deck first, so the right one never stands out just by being longer. This works for answers up to 320 characters.</li>
          <li><b>Type it.</b> For answers up to 80 characters and 12 words, you type the answer yourself.</li>
          <li><b>Fill in the blank.</b> The answer is shown with one key term hidden. Numbers, names and long words are hidden first, and never a word the question already gives away.</li>
          <li><b>Think and show.</b> The old flip, kept only for a card where none of the three above can be built.</li>
        </ul>
        <p>
          We checked the new rules against a sample of 2,489 real cards. None of them fell back to think and show.
        </p>

        <h3 className={H}>Easier questions for new cards, harder ones for known cards</h3>
        <p>
          Which way a card is asked depends on how well you know it. A new or shaky card is usually picked from four, with one in three blanked instead, because recognising the right answer is a fair first step. A card you know well is usually typed, with one in four picked so it does not get stale. A known card with a long answer alternates between a blank and a pick. A card you just got wrong comes back typed or blanked, so you have to produce it the next time, not spot it.
        </p>
        <p>
          The way turns with each review, so the same card is not asked the same way twice in a row. This is the{" "}
          <Link href="/blog/active-recall" className={A}>active recall</Link> idea applied card by card: make retrieval as hard as you can manage, and no harder.
        </p>

        <h3 className={H}>Marking a typed answer fairly</h3>
        <p>
          Typing is where a quiz app usually becomes annoying. You type &quot;mitochondria&quot; and the card wanted &quot;the mitochondrion&quot;, and you are marked wrong for something any teacher would accept. FORKSAI marks a typed answer in two steps.
        </p>
        <p>
          First, on your device, it ignores what should not matter: capital letters, accents, a leading &quot;the&quot;, plurals, small typos, a part of the answer in brackets, and alternatives written with a slash or a semicolon (&quot;Na+ / sodium ion&quot; accepts either). Most answers are settled here, instantly.
        </p>
        <p>
          Only an answer this first check would mark wrong goes to a small AI model, which is asked one thing: does this mean the same as the card&apos;s answer? Each question, answer and attempt is remembered for a day so the same check is not paid for twice, and each student can send up to 200 an hour, after which the device&apos;s verdict stands.
        </p>
        <p>
          Your result then suggests a rating: right suggests Got it, close suggests Hard, wrong or &quot;I don&apos;t know&quot; suggests Forgot. You can change it, and Enter takes the suggestion. That rating is what <Link href="/blog/fsrs-vs-sm2" className={A}>FSRS</Link> uses to decide when the card comes back.
        </p>

        <h3 className={H}>Explain it in your own words</h3>
        <p>
          On Scholar there is a fifth way. A card you know well (reviewed three or more times and stable for a week or more) with an answer of 50 characters or more is, one time in five, asked as &quot;Explain it in your own words&quot;. The AI checks whether your explanation covers the answer. If it cannot decide, you rate yourself, the same as before.
        </p>

        <h3 className={H}>If you prefer the old way</h3>
        <p>
          The switch &quot;Quiz me in reviews&quot; on the study screen turns all of this off and brings back plain flip and self-rate. It is on by default because the point of a review is the effort of answering, and the flip makes that effort optional.
        </p>
        <p>
          To try it, make a deck with the <Link href="/ai-flashcards" className={A}>AI flashcard generator</Link> and start a review. The <Link href="/learn" className={A}>study modes page</Link> shows every other way to study a deck.
        </p>
      </BlogLayout>
    </>
  );
}
