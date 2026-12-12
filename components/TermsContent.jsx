"use client";

import LegalShell from "@/components/legal/LegalShell";
import { PASS_PRICES, PRICES } from "@/lib/pricing";

// The section bodies use the old dark Tailwind classes (text-zinc-400,
// text-white, #b5ff4d); LegalShell maps them to the light palette.
function P({ children, className = "" }) {
  return <p className={`text-sm text-zinc-400 leading-relaxed ${className}`}>{children}</p>;
}

function List({ items }) {
  return (
    <ul className="space-y-3 text-sm text-zinc-400">
      {items.map((t, i) => (
        <li key={i} className="flex gap-3">
          <span className="text-[#b5ff4d] shrink-0 mt-0.5">-</span>
          <span>{t}</span>
        </li>
      ))}
    </ul>
  );
}

function Defs({ items, width = "w-40" }) {
  return (
    <ul className="space-y-3 text-sm text-zinc-400">
      {items.map(([term, def]) => (
        <li key={term} className="flex gap-3 border-b border-white/4 pb-3 last:border-0 last:pb-0">
          <span className={`font-medium text-white shrink-0 ${width}`}>{term}</span>
          <span>{def}</span>
        </li>
      ))}
    </ul>
  );
}

const Mail = () => (
  <a href="mailto:team.forksai@gmail.com" className="text-[#b5ff4d] hover:underline underline-offset-4">team.forksai@gmail.com</a>
);

const sections = [
  {
    id: "intro",
    title: "Introduction",
    content: (
      <P>
        Welcome to <strong className="text-white">FORKSAI</strong>, run by FORKSAI LLP in India (&quot;FORKSAI&quot;, &quot;we&quot;, &quot;us&quot;). These Terms and Conditions (&quot;Terms&quot;) cover your use of forksai.app, the study app at dashboard.forksai.app, the Android app, and every feature and service in them (together, the &quot;Service&quot;). By creating an account or using the Service you agree to these Terms. If you do not agree, please do not use the Service.
      </P>
    ),
  },
  {
    id: "accounts",
    title: "Accounts & Eligibility",
    content: (
      <List
        items={[
          "You must be at least 13 years old. We ask your age before you sign up, and sign-up cannot go on with an age under 13. A younger student may use FORKSAI only if a parent or legal guardian approves it by emailing team.forksai@gmail.com. If you are under the age of majority where you live, use the Service with a parent's or guardian's involvement.",
          "You sign in with Google, or on forksai.app with an email and password. Keep that sign-in secure: you are responsible for what happens in your account.",
          "An account is for one person. Do not share it, sell it, or create extra accounts to get around free limits, referral rules or any other restriction.",
          "Give accurate information, and tell us at team.forksai@gmail.com straight away if you think someone else has used your account. You can sign out of every device at once from Settings.",
        ]}
      />
    ),
  },
  {
    id: "plans",
    title: "The Free Plan & Scholar",
    isNew: true,
    content: (
      <>
        <P className="mb-4">
          FORKSAI has a free plan and one paid plan, <strong className="text-white">Scholar</strong>. The free plan stays free with no card needed: it includes unlimited decks you write or import, unlimited reviews, past papers to sit, and small allowances of the AI features (for example one AI flashcard deck a week and one minute of the AI tutor). Scholar opens the AI features with much higher limits.
        </P>
        <List
          items={[
            `Scholar is sold as a monthly ($${PRICES.monthly} USD) or yearly ($${PRICES.yearly} USD) plan. Checkout may show the price in your local currency, and new students may be offered a lower first price for a limited time. The price you pay is the one shown at checkout.`,
            "Monthly and yearly plans are subscriptions that renew automatically at the end of each period until you cancel them. The weekly plan is no longer sold; a weekly plan bought before renews every week until cancelled and is not a one-time week of access.",
            `Scholar is also sold as an Exam Pass: one payment for 30 days ($${PASS_PRICES[30]} USD) or 90 days ($${PASS_PRICES[90]} USD) of Scholar, with your local price shown at checkout. It starts as soon as the payment goes through, ends on its own after those days and never renews.`,
            "If you buy another Exam Pass while one is running, its days are added to the end. An Exam Pass is not sold while you have a plan that renews. If you start a monthly or yearly plan while a pass is running, the plan starts straight away and the days left on the pass are not added to it.",
            "Scholar's AI allowance is 100 AI decks and notes a month on the monthly and yearly plans and the Exam Pass (25 a week on a weekly plan bought before), plus fair-use limits per hour on the other AI features. The current allowances are shown in the app, and we may change them to keep the Service working for everyone.",
            "We no longer sell 1-day or Lifetime plans. If you bought a Lifetime plan, it keeps giving you Scholar for as long as we run the Service, under these Terms. Any feature may change or be retired over time.",
            "Scholar belongs to the account it was bought for. It cannot be moved to another account, shared, or exchanged for cash.",
            "The Android app sells nothing. An account that already has Scholar has it in the app too.",
          ]}
        />
      </>
    ),
  },
  {
    id: "billing-refunds",
    title: "Billing, Cancellations & Refunds",
    content: (
      <List
        items={[
          "Payments are taken by Dodo Payments, our merchant of record, under its own terms. We never see or store your full card number.",
          "You can stop the renewal of a monthly or yearly plan at any time from Settings. Scholar then stays on until the end of the period you have paid for, and no further charges are made.",
          "An Exam Pass has nothing to cancel. When its days are over you are on the free plan, and your decks, notes and files stay.",
          "If a renewal payment fails, your plan is paused until the card is updated; the app shows how to update it.",
          "Someone else may pay for your Scholar through a payment link you send them. They pay, and Scholar is switched on for your account.",
          "No free trial is offered with a paid plan; Scholar starts as soon as the payment goes through.",
          <>Refunds are handled under our <a href="/refund-policy" className="text-[#b5ff4d] hover:underline underline-offset-4">Refund Policy</a>. If you paid and Scholar is not showing, contact us before anything else: we will switch it on or refund you.</>,
          "Please contact us before opening a chargeback. A chargeback opened without contacting us first may lead to the account being suspended while it is resolved.",
        ]}
      />
    ),
  },
  {
    id: "referrals-gifts",
    title: "Invites, Referral Weeks & Gifts",
    isNew: true,
    content: (
      <List
        items={[
          "You can invite friends with your own link. When a friend who joins through it makes a deck of 5 or more cards within 30 days, they get a week of Scholar and so do you, up to 4 weeks for you. If a friend later buys Scholar, you get another week.",
          "A week earned while you already pay for Scholar is saved and starts when your paid plan ends.",
          "Referral weeks are only for real friends. Weeks earned through extra accounts of your own, fake accounts or other abuse may be removed, and the accounts suspended.",
          "We may sometimes gift Scholar to a student. Gifted or referral Scholar has no cash value, cannot be transferred, and may be removed if it is misused.",
        ]}
      />
    ),
  },
  {
    id: "affiliates",
    title: "The Affiliate Program",
    isNew: true,
    content: (
      <List
        items={[
          <>The affiliate program is invite only: you apply at <a href="https://affiliate.forksai.app" className="text-[#b5ff4d] hover:underline underline-offset-4">affiliate.forksai.app</a> and we decide. Approved affiliates earn a share of payments from the students they bring. Joining means agreeing to the separate <a href="/affiliate-terms" className="text-[#b5ff4d] hover:underline underline-offset-4">Affiliate Program Terms</a>, which apply on top of these Terms.</>,
          "If you sign up through an affiliate's link, you get 15% off yearly Scholar while you are on the free plan, for 90 days after you sign up. The affiliate is told your first name, when you joined, and whether and how much you pay, never your email or your studying.",
          "Affiliates are independent people, not FORKSAI staff, and must say they are paid when they share their link. What they say about FORKSAI is their own; this page and our app say what FORKSAI actually does.",
          "Your price and your rights under these Terms and the Refund Policy are the same whether or not you came through a link.",
        ]}
      />
    ),
  },
  {
    id: "ai",
    title: "AI Features",
    isNew: true,
    content: (
      <>
        <P className="mb-4">
          FORKSAI uses AI to write flashcards, notes, summaries, mock exams and papers, to teach your files as Miso the AI tutor, to answer questions about your files, to check typed answers and to explain answers. AI can be wrong.
        </P>
        <List
          items={[
            "AI-made content may contain mistakes or leave things out. Check anything important against your course material before you rely on it or share it.",
            "Nothing the AI says is professional, medical, legal or financial advice, or an official answer from an exam body.",
            "Ask Miso answers questions about your own files and the subject they cover. It is not a general assistant, and it may decline questions outside that.",
            "We may refuse to generate harmful, illegal or abusive content, and refused requests may be kept for review.",
            "AI features have limits per hour, day, week or month to keep the Service fair and affordable. Going over a limit pauses that feature until it resets.",
            "Reviews may set a card's next date with a schedule fitted to your own past reviews. You can turn this off in Settings.",
          ]}
        />
      </>
    ),
  },
  {
    id: "your-content",
    title: "Your Files & Content",
    content: (
      <List
        items={[
          "You own what you bring to FORKSAI (files, notes, decks, drawings and answers) and the decks and notes made for you from it.",
          "You give FORKSAI a limited licence to store, process and show that content only to run the Service for you: for example to read a file, make cards or a lesson from it, and keep it in your library. The licence ends when you delete the content or your account, except for public decks other students have already copied.",
          "Only upload material you have the right to use. Do not upload anything that breaks the law or someone else's rights, or that you have been told not to share.",
          "Using FORKSAI within your school's or university's academic integrity rules is your responsibility.",
          "Lessons and explanations made from the same pages or questions may be reused for other students who bring identical material. They never include anything about you.",
        ]}
      />
    ),
  },
  {
    id: "sharing",
    title: "Public Decks, Challenges & Shared Links",
    isNew: true,
    content: (
      <List
        items={[
          "Decks are private unless you make one public. A public deck's cards and title, with your account name as its maker, can be seen in Explore Decks and on forksai.app, and other students can copy it for their own study. Copies already made stay with those students if you later make the deck private.",
          "When you challenge a friend to a mock exam, anyone with the link sees your first name, the paper's title and your score, and you see the first names and scores of the friends who take it.",
          "Report a public deck that is wrong, offensive, copied or spam from its preview. We may remove any public deck at our discretion.",
          "Do not use public decks to share answer keys to copyrighted tests or material you have no right to share.",
        ]}
      />
    ),
  },
  {
    id: "past-papers",
    title: "Past Papers",
    isNew: true,
    content: (
      <List
        items={[
          "Official past papers are taken from papers the exam bodies themselves release. Papers marked as written by FORKSAI or as \"Same style\" are written by AI in the exam's pattern; they are practice, not real or recalled questions.",
          "FORKSAI is not affiliated with, endorsed by or connected to any exam body. Exam names belong to their owners.",
          "Marking follows each exam's published scheme as closely as we can, but scores on FORKSAI do not predict or guarantee any real result.",
        ]}
      />
    ),
  },
  {
    id: "acceptable-use",
    title: "Acceptable Use",
    content: (
      <List
        items={[
          "Use the Service lawfully, for your own study.",
          "Do not scrape, mine or copy the Service or its content with bots or scripts, or use it to build a competing product or train AI models.",
          "Do not try to get around plan limits, rate limits, sign-in, payment or other access controls, or probe, overload or disrupt the Service.",
          "Do not upload malware, or use FORKSAI to make or share illegal, harmful, hateful, sexual, abusive or deceptive content.",
          "Do not harass other students through challenges, shared decks, invites or support messages, or pretend to be FORKSAI, its team or someone else.",
        ]}
      />
    ),
  },
  {
    id: "progress",
    title: "Streaks, XP & Statistics",
    content: (
      <P>
        Streaks, the streak freeze and comeback, XP, levels, achievements and study statistics are there to motivate you. They have no cash value and no academic standing. They may be miscounted in some cases (for example a time zone change, or progress made offline that never reached us), and we may correct them, change how they are counted, or change those features.
      </P>
    ),
  },
  {
    id: "emails-reminders",
    title: "Emails, Reminders & Notifications",
    content: (
      <P>
        We may email you about your studying (such as a welcome, cards due for review, or a nudge after a break) and about your account and plan. Every study email has a one-click unsubscribe, and the cards-due emails can be switched off in Settings; notices about a plan you pay for are still sent. Daily study reminders by push notification or email are sent only if you turn them on, and can be turned off at any time.
      </P>
    ),
  },
  {
    id: "android",
    title: "The Android App",
    isNew: true,
    content: (
      <P>
        The Android app is in beta on Google Play&apos;s testing track. Some features may not work yet or may change, and reviews made offline are sent when you are back online. Google Play&apos;s terms also apply to installing it. Please report problems from Settings in the app.
      </P>
    ),
  },
  {
    id: "account-deletion",
    title: "Deleting Your Account",
    content: (
      <>
        <P>
          You can delete your account from Settings. The deletion happens seven days after you ask: until then, signing in shows a Reactivate button that keeps everything. After that your account and content are deleted for good and cannot be restored.
        </P>
        <P className="mt-3">
          A paid plan is set not to renew while the deletion waits, and is cancelled when the account is deleted. Paid time is not refunded and cannot be moved to another account. If you only want to stop paying, cancel the plan instead and keep your account.
        </P>
      </>
    ),
  },
  {
    id: "third-parties",
    title: "Third-Party Services",
    content: (
      <>
        <P className="mb-4">
          FORKSAI relies on other companies to run. Their own terms apply to their services, and we are not responsible for them.
        </P>
        <Defs
          items={[
            ["Google (Firebase, Gemini, Vertex AI)", "Sign-in, storage of your account and content, and the AI models."],
            ["ElevenLabs", "Miso's voice in the AI tutor."],
            ["Dodo Payments", "Checkout and subscriptions."],
            ["Cloudflare", "Hosting and delivering the Service."],
            ["Resend", "Sending our emails."],
            ["Google Play", "Installing the Android app."],
          ]}
        />
        <P className="mt-4">
          What each one receives is in our <a href="/privacy-policy" className="text-[#b5ff4d] hover:underline underline-offset-4">Privacy Policy</a>.
        </P>
      </>
    ),
  },
  {
    id: "intellectual-property",
    title: "Intellectual Property",
    content: (
      <P>
        The FORKSAI software, design, name, logo, Miso and the content we write are owned by FORKSAI or its licensors. You may not copy, resell, modify, reverse-engineer or build on any part of the Service without our written permission, except as the law allows. Your content stays yours, as set out above.
      </P>
    ),
  },
  {
    id: "termination",
    title: "Suspension & Termination",
    content: (
      <P>
        We may suspend or close an account, or remove content, if it breaks these Terms, puts other students or the Service at risk, or if the law requires it. Where we reasonably can, we will tell you why. You can stop using FORKSAI at any time and delete your account from Settings.
      </P>
    ),
  },
  {
    id: "liability",
    title: "Disclaimers & Limitation of Liability",
    content: (
      <>
        <P className="mb-3">
          The Service is provided &quot;as is&quot;. We work to keep it running and correct, but we do not promise that it will be uninterrupted, free of errors, or that AI content will be accurate, or that using FORKSAI will lead to any exam result.
        </P>
        <P className="mb-3">
          To the fullest extent the law allows, FORKSAI is not liable for indirect, incidental, special or consequential losses, including lost data, lost study records or streaks, or lost marks, arising from your use of, or inability to use, the Service.
        </P>
        <P>
          Nothing in these Terms limits rights you have as a consumer that cannot be limited by law.
        </P>
      </>
    ),
  },
  {
    id: "governing-law",
    title: "Governing Law & Jurisdiction",
    content: (
      <P>
        These Terms are governed by the laws of <strong className="text-white">India</strong>, without regard to conflict-of-law rules. Subject to the Dispute Resolution section, the courts of India have exclusive jurisdiction over disputes about these Terms or the Service. This does not take away any mandatory consumer rights you have in your country of residence.
      </P>
    ),
  },
  {
    id: "dispute-resolution",
    title: "Dispute Resolution",
    content: (
      <List
        items={[
          "Contact us first at team.forksai@gmail.com and give us the chance to put things right. Most problems are solved this way.",
          "If a dispute is not resolved within 30 days, either side may take it forward under the Governing Law & Jurisdiction section.",
          "Billing and refund disputes follow our Refund Policy.",
          "Where the law allows, claims must be brought individually and not as part of a class or representative action.",
          "Either side may ask a court for urgent relief at any time.",
        ]}
      />
    ),
  },
  {
    id: "changes",
    title: "Changes to These Terms",
    content: (
      <>
        <P>
          We update these Terms when the Service or the law changes. We tell you about important changes in the app or by email before they take effect. If you keep using the Service after that, the new Terms apply.
        </P>
        <p className="mt-3 text-xs text-zinc-600 italic">Last updated: December 8, 2026 (v14.1)</p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact Us",
    content: (
      <>
        <P>
          For questions about these Terms, write to <Mail />, or open a help ticket from the app.
        </P>
        <p className="mt-3 text-xs text-zinc-600">We aim to reply within 7 business days.</p>
      </>
    ),
  },
];

// Drawn by LegalShell, shared with the other two legal pages.
export default function TermsContent() {
  return (
    <LegalShell
      page="terms"
      title="Terms & Conditions"
      intro="These terms apply to everything FORKSAI offers: forksai.app, the study app, the Android app, the AI features and the Scholar plan."
      version="14.3"
      updated="December 12, 2026"
      changes={[
        "New: the Exam Pass, one payment for 30 or 90 days of Scholar that never renews.",
        "Prices: Scholar is $7.99 a month or $19.99 a year in US dollars, with local prices at checkout. The weekly plan is no longer sold; weekly plans bought before keep renewing until cancelled.",
        "New: the affiliate program, the discount from an affiliate's link, and the separate Affiliate Program Terms.",
        "The plans as they are sold today: the free plan, Scholar monthly or yearly, and the Exam Pass. 1-day and Lifetime plans are no longer sold; Lifetime plans already bought keep working.",
        "New: invites and referral weeks, a friend paying for your plan, and gifted Scholar.",
        "New: the AI features as they work now, including Ask Miso staying on your files, and the limits on AI use.",
        "New: public decks, mock exam challenges, past papers, and the Android app beta.",
        "Removed: Study Rooms, Study music and the study modes we no longer offer.",
      ]}
      sections={sections}
    />
  );
}
