import Link from "next/link";
import BlogLayout from "@/components/BlogLayout";
import { fieldNote, fieldNoteMetadata, fieldNoteSchema } from "@/lib/fieldNotes";

const SLUG = "flashcards-you-keep-forgetting";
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
        ctaHeading="Fix the cards that keep slipping."
        ctaDesc="FORKSAI spots the cards you keep forgetting and offers to rewrite them into smaller ones with a memory hook. Free to start."
      >
        <p>
          Every deck has a few cards that will not stick. You review them, you get them wrong, they come back the next day, you get them wrong again. Anki users call these cards leeches, because they quietly drain review time: a card you fail ten times costs ten reviews and you still do not know it.
        </p>
        <p>
          More reviews rarely fix a leech. The card itself is usually the problem. This post covers why, what to do about it by hand, and what FORKSAI does about it since 23 November 2026.
        </p>

        <h3 className={H}>Why a card keeps slipping</h3>
        <p>A card that keeps coming back wrong usually has one of three problems.</p>
        <ul className="list-disc pl-6 space-y-2">
          <li><b>It asks for too much.</b> &quot;What are the features of nephrotic syndrome?&quot; has five answers. You remember three, rate it Forgot, and the card learns nothing about which two you are missing.</li>
          <li><b>It looks like another card.</b> Two cards with similar questions and different answers (the two kinds of a thing, two drugs from the same class) interfere with each other. You learn one and it overwrites the other.</li>
          <li><b>There is nothing to hold on to.</b> A bare fact with no reason, picture or pattern behind it, like a constant or a date, has nothing for memory to attach to.</li>
        </ul>

        <h3 className={H}>What to do by hand</h3>
        <p>
          Split a card that asks for a list into one card per item, or into a card that asks for the count and cards that ask for each part. Make look-alike cards ask about the difference directly (&quot;How does X differ from Y?&quot;). Add a hook to a bare fact: why it is true, a picture, a rhyme, anything that gives memory a second route in. The guide on <Link href="/blog/how-to-make-anki-cards" className={A}>writing cards that work</Link> goes through each of these with examples.
        </p>

        <h3 className={H}>When FORKSAI flags a card</h3>
        <p>
          FORKSAI flags a card when you miss it in a session and it has now been forgotten four or more times. That is sooner than Anki&apos;s default of eight, so the card is caught while it has cost you a handful of reviews rather than a week of them. It applies to written cards; multiple choice cards are left alone.
        </p>
        <p>
          The flagged cards are listed on the screen at the end of the session, up to three at a time, so the fix is offered while the mistake is still fresh rather than buried in a settings page.
        </p>

        <h3 className={H}>Rewriting a card, with your say first</h3>
        <p>
          Press Rewrite on a flagged card and FORKSAI asks the AI for one to three smaller cards and a memory hook, built from the card you already have. Nothing changes yet: you see the new cards first and decide.
        </p>
        <p>
          If you press Use these cards, the first new card takes the old card&apos;s place and the rest go to the end of the deck. Cards in FORKSAI keep their schedule by position, so putting the first one in place means none of your other cards lose their history. The old card&apos;s schedule is dropped, because its record of failures belongs to a card that no longer exists. The new cards start fresh.
        </p>
        <p>
          On the free plan you can rewrite three cards a week. Scholar allows 30 an hour.
        </p>

        <h3 className={H}>When a rewrite is not enough</h3>
        <p>
          Some cards are hard because the idea is hard, not because the card is badly written. For those, the end of a session also offers a lesson from Miso, FORKSAI&apos;s AI tutor, built from the cards you got wrong. Miso teaches each one on a whiteboard: what makes it easy to get wrong, why the answer is right, an example, a memory hook and a check question from a new angle. Free students have one free minute of the tutor; Scholar has the full lessons.
        </p>
        <p>
          Either way, the goal is the same: spend your next review on a card you can now answer, not on the tenth failure of one you never could. For how the review schedule decides when each card returns, see <Link href="/blog/fsrs-vs-sm2" className={A}>FSRS vs SM-2</Link>.
        </p>
      </BlogLayout>
    </>
  );
}
