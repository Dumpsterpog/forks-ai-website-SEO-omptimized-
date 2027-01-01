import Link from "next/link";
import BlogLayout from "@/components/BlogLayout";
import { fieldNote, fieldNoteMetadata, fieldNoteSchema } from "@/lib/fieldNotes";

const SLUG = "miso-new-voice-cartesia";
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
        ctaHeading="Hear Miso teach a lesson."
        ctaDesc="Open the AI tutor and start a sample lesson. You don't need a PDF for it."
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/blog/forksai-cartesia-grant.webp" alt="Cartesia Startups card naming FORKSAI as a grant recipient" width={1400} height={1050} className="w-full h-auto rounded-xl" fetchPriority="high" />

        <p>
          FORKSAI has joined the Cartesia Startups Grant program. Cartesia makes AI voices, and the first thing we are building with it is a new voice for Miso, our AI tutor.
        </p>

        <h3 className={H}>Why the voice matters so much</h3>
        <p>
          In a lesson, Miso teaches on a whiteboard. It takes one section of your PDF, draws the idea step by step and explains it out loud while it draws. Your eyes are on the drawing, so most of the explaining reaches you through your ears.
        </p>
        <p>
          That makes the voice part of the teaching. If a sentence is rushed, or a word is said wrong, you stop thinking about the heart valve on the board and start thinking about the voice.
        </p>

        <h3 className={H}>What is changing</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><b>Three new voices.</b> Mia, Ella and Leo keep their names, and each one gets a new voice. You can hear all three in Settings, under Sound, and pick the one you like.</li>
          <li><b>Lessons in your language.</b> If you study in a language other than English, the voice is now told which language each line is in, so a German lesson is read as German.</li>
          <li><b>Every spoken part of a lesson.</b> The teaching, the questions, and the second explanation Miso gives when you get one wrong will all use the new voice.</li>
        </ul>

        <div className="sm:flex sm:items-center sm:gap-8 pt-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/blog/miso-cartesia-grant.webp" alt="Miso, the FORKSAI shiba, on the Cartesia Startups grant card" width={900} height={900} loading="lazy" className="w-full sm:w-[300px] h-auto rounded-xl shrink-0 mb-6 sm:mb-0" />
          <div>
            <h3 className="font-serif font-black text-2xl text-[#111] mb-2">Who Cartesia is</h3>
            <p>
              <a href="https://cartesia.ai" target="_blank" rel="noopener noreferrer" className={A}>Cartesia</a> is a voice AI company. Its text to speech model is called Sonic, and Cartesia says it can speak 49 languages. Miso writes the lesson, and Sonic says it.
            </p>
          </div>
        </div>

        <h3 className={H}>What stays the same</h3>
        <p>
          Miso still teaches from your own pages, still draws everything on the board, and still asks you a question after an idea to check you have it. The caption under the board still shows every word, and you can still mute the voice and read along.
        </p>
        <p>
          Your privacy stays the same too. Only the words Miso is about to say are sent to be turned into sound. Your name, your email and your PDF are not. The voice is made by AI, and our <Link href="/privacy-policy" className={A}>privacy policy</Link> names who makes it.
        </p>

        <h3 className={H}>Help us catch the hard words</h3>
        <p>
          Names of drugs, nerves and chemicals are hard for any voice, and many of you study medicine. If Miso says a word wrong, tell us with the Feedback button on your Today page, or write to <a href="mailto:support@forksai.app" className={A}>support@forksai.app</a> with the word and how it should sound.
        </p>

        <h3 className={H}>How to hear it</h3>
        <p>
          The new voices are here now, and you don&apos;t have to change anything. Open the <Link href="/ai-tutor" className={A}>AI tutor</Link>, start a sample lesson and listen. Then upload a chapter of your own and let Miso teach you that one.
        </p>
      </BlogLayout>
    </>
  );
}
