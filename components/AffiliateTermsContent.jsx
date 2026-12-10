"use client";

import LegalShell from "@/components/legal/LegalShell";

// The affiliate program's terms. The numbers here are the ones the app pays
// (RATES, MIN_AGE, HOLD_DAYS and the windows in forks-ai-website,
// lib/user/affiliates.js); change both together, and raise TERMS_VERSION
// there when these terms change, so affiliates are asked to agree again.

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

const A = ({ href, children }) => (
  <a href={href} className="text-[#b5ff4d] hover:underline underline-offset-4">{children}</a>
);
const Mail = () => <A href="mailto:team.forksai@gmail.com">team.forksai@gmail.com</A>;

const sections = [
  {
    id: "intro",
    title: "Introduction",
    content: (
      <>
        <P>
          These Affiliate Program Terms (&quot;Affiliate Terms&quot;) are an agreement between you and FORKSAI LLP (&quot;FORKSAI&quot;, &quot;we&quot;, &quot;us&quot;) about the FORKSAI affiliate program: sharing your own link to FORKSAI and earning a share of what the students you bring pay. The program is invite only. You agree to these terms when, once approved, you make your link at <A href="https://affiliate.forksai.app">affiliate.forksai.app</A>.
        </P>
        <P className="mt-3">
          They apply on top of our <A href="/terms">Terms &amp; Conditions</A> and <A href="/privacy-policy">Privacy Policy</A>. Where these Affiliate Terms and the Terms disagree about the affiliate program, these Affiliate Terms apply.
        </P>
      </>
    ),
  },
  {
    id: "eligibility",
    title: "Who Can Join",
    content: (
      <List
        items={[
          "The program is invite only. You apply at affiliate.forksai.app with your FORKSAI account and we decide whether to approve you. You must be 18 or over: we decline applications from anyone younger, and we compare the age you give with the age on your FORKSAI account.",
          "Once approved, you make your link and agree to these Affiliate Terms. To be paid you need a Stripe account in your own name.",
          "One affiliate account per person. You may not join under someone else's name or for someone who could not join themselves.",
          "We may turn down an application, or close an affiliate account, without giving a reason, for example when the details given are not true or someone was stopped before.",
        ]}
      />
    ),
  },
  {
    id: "link",
    title: "Your Link & Who Counts as Yours",
    content: (
      <List
        items={[
          "You get a link of your own, dashboard.forksai.app/r/yourname, and you can make tracking links for each place you share it. They all count as yours.",
          "A student counts as yours when they open your link and then make a new FORKSAI account within 30 days, on the same browser. The first affiliate link a student opens is the one that counts.",
          "Students who already had a FORKSAI account, made one without your link, or cleared their browser in between cannot be added to you afterwards.",
          "Your own accounts never count. Signing yourself up, or making accounts for other people, is not allowed (see Rules for Sharing).",
          "Our records of visits, sign-ups and payments decide what you are owed. Your dashboard shows the same records.",
        ]}
      />
    ),
  },
  {
    id: "offer",
    title: "What Students Get",
    content: (
      <P>
        A student who signs up with your link gets 15% off yearly Scholar, with no countdown, while they are on the free plan and for 90 days after they sign up. They can always use FORKSAI&apos;s free plan. Prices, plans and the discount are set by FORKSAI and may change; you may not promise students anything else.
      </P>
    ),
  },
  {
    id: "commissions",
    title: "What You Earn",
    isNew: true,
    content: (
      <>
        <Defs
          items={[
            ["Yearly plans", "20% of each yearly Scholar payment."],
            ["Monthly plans", "15% of each monthly Scholar payment, and of a one-time Scholar pass if we sell one."],
            ["Weekly plans", "No commission. A student on a weekly plan does not count as one of your paying students, but their later monthly or yearly payments do."],
            ["Raises", "We may raise an affiliate's rates by 5 or 10 percentage points for strong results, at our discretion. A raise applies to payments made after it, and we may end it with notice in your dashboard. These rates are the same for affiliates and campus ambassadors."],
            ["Which payments", "Every Scholar payment a student of yours makes in the 12 months after their first one, as long as that first payment is within 90 days of their sign-up."],
            ["Of what", "The amount the student paid, less tax. A commission is in the currency the student paid in."],
            ["At which rate", "The rate you are on when the payment is made. A commission already earned keeps its rate if your rate changes later."],
          ]}
        />
        <P className="mt-4">
          Commissions, and the campus ambassador refund below, are the only things we pay for. There is no pay for visits, sign-ups or posts, and no guarantee of any earnings. Commissions earned before December 10, 2026 keep the rates in force when they were earned.
        </P>
      </>
    ),
  },
  {
    id: "holding",
    title: "Clearing, Refunds & Chargebacks",
    content: (
      <List
        items={[
          "Each commission is held for 30 days after the payment, the time a refund can come back. After that it is ready to be paid.",
          "If the payment is refunded or charged back, its commission is cancelled. If we already paid it, the amount comes off what we owe you next.",
          "Commissions from payments that break these terms (see Rules for Sharing) are cancelled, including after they were paid, in which case we may ask for them back.",
        ]}
      />
    ),
  },
  {
    id: "payouts",
    title: "Payouts & the Identity Check",
    content: (
      <List
        items={[
          "You save a Stripe link and the full name on that Stripe account in your dashboard. We send ready commissions to that link, and each payout shows in your dashboard.",
          "Before your first payout we check, once, that the name on the Stripe account is the name you gave. Stripe only lets adults own an account, so this is also how we confirm you are 18 or over. If you change the link or the name, we check again before the next payout.",
          "If the check fails, or we cannot complete it, we do not pay out and may close the affiliate account. We may ask for more to confirm who you are.",
          "Fees your payment provider or bank charges you for receiving money are yours.",
          "Payouts are made by hand. We may pause a payout while we look into unusual activity.",
        ]}
      />
    ),
  },
  {
    id: "tax",
    title: "Taxes & Your Status",
    content: (
      <List
        items={[
          "You are an independent affiliate, not an employee, partner or agent of FORKSAI, and you cannot make promises or agreements for FORKSAI.",
          "You are responsible for any tax on what you earn, and for declaring it where you live.",
          "Where the law requires it, we may ask for tax details before paying you (for example a W-9 or W-8BEN form), and wait to pay until we have them.",
        ]}
      />
    ),
  },
  {
    id: "rules",
    title: "Rules for Sharing",
    isNew: true,
    content: (
      <>
        <P className="mb-4">You may share your link anywhere you are allowed to, honestly. In particular:</P>
        <Defs
          width="w-48"
          items={[
            ["Say you are paid", "Every time you share your link, say clearly that it is an affiliate link and you earn from it, right next to the link, for example \"#ad\" or \"affiliate link\". A note only in your bio or at the end of a long video is not enough. This is required by the FTC in the US, the ASA in the UK and consumer law in the EU."],
            ["Be truthful", "Only say what FORKSAI actually does. No guaranteed grades or results, no \"free Scholar\", no fake reviews or made-up experiences."],
            ["Don't pretend to be us", "Don't present yourself as FORKSAI, FORKSAI staff or an official partner of a school, exam board or company, and don't make pages or accounts that look like FORKSAI's."],
            ["No self-referrals", "Don't sign yourself up, make accounts for other people, or have someone sign up so you can share the commission with them."],
            ["No paid search on our name", "Don't bid on \"FORKSAI\" or similar words in search or app-store ads, or use them in ad accounts or domain names."],
            ["No spam", "No unsolicited mass messages, comment flooding, buying traffic or using bots to click or sign up."],
            ["Follow the rules where you post", "Respect the rules of each platform, group, school and university where you share. Don't aim your link at children under 13."],
          ]}
        />
        <P className="mt-4">
          If you break these rules we may cancel the commissions involved and close the affiliate account. Serious or repeated breaches may also close your FORKSAI account.
        </P>
      </>
    ),
  },
  {
    id: "ambassadors",
    title: "Campus Ambassadors",
    isNew: true,
    content: (
      <List
        items={[
          "Affiliates can apply in their dashboard to be a campus ambassador for their school or university. The team reads each application and decides; there is no right to be approved.",
          "Ambassadors earn the same rates as affiliates. They are still independent affiliates, not FORKSAI staff.",
          "Ambassadors can have their own Scholar payment refunded: in full once 5 students they brought pay for Scholar monthly or yearly, or half at 100 sign-ups through their link and in full at 200. Only sign-ups and payments that follow these terms count. We check it and refund it to the card that paid, once per ambassador; what is refunded is the ambassador's most recent Scholar payment.",
          "We may end ambassador status, for example if it is used against these terms or your school's rules; you then stop counting towards the Scholar refund.",
        ]}
      />
    ),
  },
  {
    id: "data",
    title: "Your Data & Students' Data",
    content: (
      <List
        items={[
          "We keep your application (with the age you gave), your link name and tracking links, Stripe link and the name on it, when you agreed to these terms, and the visits, sign-ups, commissions and payouts your links bring. Your age and Stripe name are used only to decide on your application, check your identity and pay you. More is in our Privacy Policy.",
          "Your dashboard shows each student's first name, sign-up date, the link they came from, whether they pay and what you earned from them. Use it only to follow your results: don't try to identify, contact or share details of students from it.",
          "Anyone who opens your link sees your first name.",
        ]}
      />
    ),
  },
  {
    id: "ending",
    title: "Leaving & Closing an Account",
    content: (
      <List
        items={[
          <>You can leave at any time by emailing <Mail /> from the email you sign in with. Your link then stops counting new students.</>,
          "We may stop the program, or close an affiliate account, at any time. We tell you by email or in your dashboard.",
          "If an affiliate account closes without a breach of these terms, we still pay the commissions you had already earned once they clear. If it closes because of a breach, unpaid commissions are cancelled.",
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
          We may change these Affiliate Terms, including rates and windows. We tell you in your dashboard or by email before a change takes effect, and may ask you to agree again. Commissions already earned keep the terms they were earned under. If you don&apos;t agree to a change, you can leave the program.
        </P>
        <p className="mt-3 text-xs text-zinc-600 italic">Last updated: December 10, 2026 (v1.1)</p>
      </>
    ),
  },
  {
    id: "law",
    title: "Liability & Governing Law",
    content: (
      <P>
        The program is offered as it is. To the extent the law allows, our total liability to you under these Affiliate Terms is limited to the commissions you earned and we have not paid. These Affiliate Terms are governed by the laws of India, as set out in the Governing Law &amp; Jurisdiction and Dispute Resolution sections of our Terms &amp; Conditions.
      </P>
    ),
  },
  {
    id: "contact",
    title: "Contact Us",
    content: (
      <P>
        Questions about the program or a payment: <Mail />. Put your link name in the email so we can find you.
      </P>
    ),
  },
];

export default function AffiliateTermsContent() {
  return (
    <LegalShell
      page="affiliates"
      title="Affiliate Program Terms"
      intro="The terms for FORKSAI affiliates and campus ambassadors: who can join, what you earn, how commissions clear and are paid, and the rules for sharing your link."
      version="1.0"
      updated="December 10, 2026"
      changes={[
        "First version, for the affiliate program at affiliate.forksai.app.",
      ]}
      sections={sections}
    />
  );
}
