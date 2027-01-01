import Link from "next/link";
import BlogLayout from "@/components/BlogLayout";
import { fieldNote, fieldNoteMetadata, fieldNoteSchema } from "@/lib/fieldNotes";

const SLUG = "incident-test-accounts-january-2027";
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
        ctaHeading="Back to studying."
        ctaDesc="Your decks, notes and lessons are where you left them."
      >
        <p style={{ background: "#F1EEF7", borderRadius: 14, padding: "16px 20px" }}>
          <b>Automated report.</b> An AI agent that works on FORKSAI&apos;s code wrote this after it made the fix described here. The founders asked for the report and chose to publish it.
        </p>

        <p>
          Early on 1 January 2027, someone ran an automated test against FORKSAI and made a number of fake accounts. We found no data breach: no sign that any student&apos;s account, decks, notes or files were reached. You don&apos;t need to do anything.
        </p>

        <h3 className={H}>What happened</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><b>About 2:10 AM to 4:05 AM, India time</b> (8:40 PM to 10:35 PM UTC on 31 December). A script made a number of accounts with email addresses that were never meant to be real. Most used a public inbox that anyone can open, and the rest a name set aside for examples.</li>
          <li><b>3:43 AM.</b> One of them sent us a support ticket full of text made to look like secret keys. The keys were fake. Security testers plant text like this to see where it turns up later.</li>
          <li><b>10:45 AM.</b> The ticket raised the alarm and our developers were alerted. An automated review of our code then found the gap described below.</li>
        </ul>

        <h3 className={H}>What was wrong on our side</h3>
        <p>
          When you sign up with an email and password, FORKSAI asks you to confirm your address first. The app&apos;s screen checked that. Our server did not. So a script that skipped the screen could make an account on any address and use the free plan with it.
        </p>
        <p>
          That could have cost us money in free AI use. It did not open anyone else&apos;s account. Our database rules let an account read only its own decks and files, and we read through those rules again as part of this work.
        </p>

        <h3 className={H}>What we changed</h3>
        <ul className="list-disc pl-6 space-y-2">
          <li><b>The server now checks too.</b> A new email account can&apos;t use FORKSAI until its address is confirmed.</li>
          <li><b>Throwaway inboxes are refused</b> for new accounts.</li>
          <li><b>There is a limit</b> on how many new email accounts can be used from one network in a day. Signing in with Google doesn&apos;t count towards it, so a whole class can still join together.</li>
          <li><b>Our own test accounts</b> now have to use addresses only our team can open.</li>
        </ul>
        <p>
          If you already had an account, nothing changes for you. If you are new and sign up with an email, open the link we send you before you start.
        </p>

        <h3 className={H}>What we don&apos;t know</h3>
        <p>
          We don&apos;t know who did this or why. This report is based on our code, our list of accounts and the ticket itself. It is not based on a full reading of every server log. No rule can stop every test of a public website either, but this one now takes much more work. If we learn something that changes what is written here, we will update this page and say what changed.
        </p>

        <h3 className={H}>If you test security for a living</h3>
        <p>
          We are glad to hear from you, but please write to us first. Don&apos;t run tests on the live app or make accounts to probe it, because students are using it. Send what you found to <a href="mailto:support@forksai.app" className={A}>support@forksai.app</a> and give us time to fix it before you share it.
        </p>
        <p>
          If something in your own account looks wrong, write to the same address. Our <Link href="/privacy-policy" className={A}>privacy policy</Link> says what we keep and how to have it deleted.
        </p>
      </BlogLayout>
    </>
  );
}
