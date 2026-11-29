import Link from "next/link";
import BlogLayout from "@/components/BlogLayout";
import { fieldNote, fieldNoteMetadata, fieldNoteSchema } from "@/lib/fieldNotes";

const SLUG = "set-your-exam-date-first";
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
        ctaHeading="Give your studying a finish line."
        ctaDesc="Add your exam date and FORKSAI plans every day from now until then, from your own decks. Free to start."
      >
        <p>
          When we rebuilt FORKSAI&apos;s sign-up in November 2026, we looked at which students came back after their first day. One answer stood out. Students who had told FORKSAI the date of their exam came back on a second day about six times as often as students who had not.
        </p>
        <p>
          So the exam date is now one of the first questions sign-up asks. This post is about what that date actually changes, and, just as important, what that number does not prove.
        </p>

        <h3 className={H}>What the number does not prove</h3>
        <p>
          A student who knows their exam date and types it in is probably already more serious than one who skips the question. Some of that six times is the date doing its job and some of it is simply who answers. We cannot separate the two from this comparison, and we are not going to pretend we can. What we can say is that the date gives the app something concrete to plan around, and the rest of this post is what it plans.
        </p>

        <h3 className={H}>Without a date, every day looks the same</h3>
        <p>
          Spaced repetition without a deadline is a slow, even drip: new cards when you feel like it, reviews when they fall due. That is fine for learning a language over years. It is not fine for an exam in 40 days, where every card has to be learnt in time to be reviewed a few times before the morning of the paper.
        </p>

        <h3 className={H}>What FORKSAI plans once it has a date</h3>
        <p>On the exam page, FORKSAI turns the cards in your decks into a day-by-day plan:</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><b>New cards are spread over the days before the exam</b>, so you are not left with half a deck untouched in the final week.</li>
          <li><b>Every new card comes back 1, 3 and 8 days after you learn it</b>, so it has been recalled several times before it ever counts.</li>
          <li><b>Reviews land on the day they fall due</b>, the way normal spaced repetition works.</li>
          <li><b>The last fifth of the days is a final pass over every card</b>, starting once there are at least five study days to work with, so the week before the exam is revision, not first contact.</li>
        </ul>
        <p>
          Pick any day to see its plan; today&apos;s has a Study button. Doing everything planned on a day with reviews earns a bonus of 30 XP, once a day.
        </p>

        <h3 className={H}>Real weeks have bad days</h3>
        <p>
          A plan that assumes you study every day breaks the first time you do not. Pick any day on the calendar and mark &quot;I can&apos;t study this day&quot;, and its cards move to the next day you can. The plan bends instead of piling up a backlog you will never clear.
        </p>
        <p>
          More than one exam? Add each one with its own date, decks and colour, and they all share one calendar. A deck that belongs to two exams is studied for the sooner one first, then for the later one from the day after.
        </p>

        <h3 className={H}>Add the syllabus and get a topic a day</h3>
        <p>
          If you upload your syllabus, FORKSAI reads out its topics once and spreads them over the days before the exam, keeping the last fifth of the days free for revision. Today&apos;s topic sits on the exam page with Study, if you already have cards on it, or Make cards, which opens the AI flashcard generator with the topic filled in.
        </p>

        <h3 className={H}>If your date is not fixed yet</h3>
        <p>
          Put in the earliest date the exam could fall. A plan that finishes a week early leaves you a week of extra revision; a plan that finishes a week late leaves you with cards you never reached. You can change the date at any time and the plan is rebuilt from your cards as they are that day.
        </p>
        <p>
          Studying for an entrance exam? Sitting <Link href="/past-papers" className={A}>past papers</Link> in the real exam&apos;s pattern is the other half of the run-up, and the <Link href="/study-planner" className={A}>study planner</Link> works out a weekly plan without signing up. For a short run-up, see <Link href="/blog/exam-prep" className={A}>how to prepare for an exam in two weeks</Link>.
        </p>
      </BlogLayout>
    </>
  );
}
