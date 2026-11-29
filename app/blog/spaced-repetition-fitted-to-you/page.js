import Link from "next/link";
import BlogLayout from "@/components/BlogLayout";
import { fieldNote, fieldNoteMetadata, fieldNoteSchema } from "@/lib/fieldNotes";

const SLUG = "spaced-repetition-fitted-to-you";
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
        ctaHeading="A schedule that learns how you forget."
        ctaDesc="Review in FORKSAI and after 400 reviews the intervals fit your own memory. Free to start."
      >
        <p>
          Spaced repetition works by bringing a card back just before you would forget it. That depends on knowing when you would forget it, and no app knows that about you on day one. It guesses, using a model of how memory fades in general.
        </p>
        <p>
          FORKSAI schedules with <Link href="/blog/fsrs-vs-sm2" className={A}>FSRS</Link>, a model trained on a very large number of real reviews. It is a good guess for the average student. But you are not the average student: some people hold on to a card for twice as long as FSRS expects, some for half as long. Since 23 November 2026, once you have done enough reviews, FORKSAI stops guessing and fits the schedule to you.
        </p>

        <h3 className={H}>What gets fitted: one number</h3>
        <p>
          FSRS gives each card a stability, roughly how many days you can go before your chance of remembering it falls to the target. The next review is set from that. FORKSAI fits a single number to your own history, a scale between 0.5 and 2.5, and multiplies every interval by it.
        </p>
        <ul className="list-disc pl-6 space-y-2">
          <li>A scale above 1 means you remember longer than FSRS expects, so your intervals stretch and you do fewer reviews for the same recall.</li>
          <li>A scale below 1 means you forget sooner than it expects, so cards come back earlier, before you lose them.</li>
          <li>A scale of 1 means FSRS had you right, and nothing changes.</li>
        </ul>
        <p>
          The cards&apos; own stability and difficulty stay exactly as FSRS computes them. The scale sits on top, so turning it off puts you straight back on the standard schedule with nothing lost.
        </p>

        <h3 className={H}>Why one number and not the whole model</h3>
        <p>
          FSRS has around twenty parameters. Fitting all of them to one student needs a great many reviews before the result can be trusted; with too few, the fit chases noise and your schedule swings about from week to week. A single number needs far less evidence to pin down, and it captures the thing that matters most to you: are your gaps too short (wasted reviews) or too long (forgotten cards)?
        </p>

        <h3 className={H}>How the number is found</h3>
        <p>
          Every review you grade is a small experiment. FSRS predicted some chance that you would remember the card after that gap, and you either did or did not. FORKSAI finds the scale, within that range, under which your actual passes and fails were most likely. That method is called maximum likelihood.
        </p>
        <p>
          The fit is also pulled gently towards 1, so it only moves you away from the standard schedule as far as your reviews clearly support. A student whose results are close to what FSRS expected stays close to 1, instead of being moved by chance.
        </p>

        <h3 className={H}>When it starts, and how often it updates</h3>
        <p>
          The fit starts once you have 400 graded reviews. Below that, there is not enough evidence and you stay on standard FSRS. After that, the study screen asks for a refit after a session where you sent reviews, at most once a week, and the server refits at most once a day. Your schedule drifts with you as your habits change, but it never jumps.
        </p>

        <h3 className={H}>Seeing it and switching it off</h3>
        <p>
          In Settings, under Studying and then Memory, the switch &quot;Fit the schedule to me&quot; is on by default. Next to it, FORKSAI says what the fit found, so you can see whether your intervals are being stretched or shortened. Turn it off and every interval goes back to standard FSRS at once.
        </p>
        <p>
          The fit applies to reviews on the study screen. To give it something to learn from, make a deck with the <Link href="/ai-flashcards" className={A}>AI flashcard generator</Link> and review a little every day; the post on <Link href="/blog/flashcard-reviews-that-quiz-you" className={A}>reviews that quiz you</Link> explains how each review is graded.
        </p>
      </BlogLayout>
    </>
  );
}
