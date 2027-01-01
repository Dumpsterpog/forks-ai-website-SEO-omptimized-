"use client";

import LegalShell from "@/components/legal/LegalShell";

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

function Defs({ items, width = "w-48" }) {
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
  <a href="mailto:support@forksai.app" className="text-[#b5ff4d] hover:underline underline-offset-4">support@forksai.app</a>
);

const sections = [
  {
    id: "scope",
    title: "Who We Are & What This Covers",
    content: (
      <P>
        This policy explains what <strong className="text-white">FORKSAI</strong> (FORKSAI LLP, India) collects when you use forksai.app, the study app at dashboard.forksai.app and the Android app, why, who else receives it, how long we keep it, and the choices you have. FORKSAI LLP is the data controller. We do not sell your personal data, and we do not show ads inside the app.
      </P>
    ),
  },
  {
    id: "personal-data",
    title: "What We Collect",
    isNew: true,
    content: (
      <Defs
        items={[
          ["Account", "Your name, email address and profile photo from Google sign-in, or the email you sign up with on forksai.app, and the sign-in tokens that keep you signed in."],
          ["Age", "The age you enter before signing up, used only to check you are old enough. It is never shown to other students."],
          ["Your answers when you join", "What you are studying for, your subject or field, your goals, your exam and its date, how many minutes a day you want to study, your preferred name and, if you give it, your school or university."],
          ["How you found us", "The website, link or campaign that brought you to FORKSAI and the page you came from, saved once with a new account."],
          ["Your files", "PDFs, Word, PowerPoint, OpenDocument and text files you add to your library or the AI tutor are uploaded to our storage, with pictures of their pages and their text, so you can study them later. A syllabus or study material you add when you join is kept the same way."],
          ["What you make and do with your files", "Summaries, your highlights and marks, the questions you ask Miso about your files and its answers (the last 30 a file), and your progress through each section."],
          ["Decks and notes", "The flashcards and notes you write, import or have made by AI, with their titles, colours, tags, folders and whether you made them public."],
          ["Material sent to the AI", "The text you paste, a topic you type, the text of a file or the pictures of its pages, photos of notes you take, or a web page you link, to make what you asked for. Files you pick for AI Flashcards or AI Notes without saving them to your library are read in your browser, and only their text is sent."],
          ["Reviews and study history", "Each card you review, how you rated it, your answer when you type one, and when; each study session's mode, cards and time. These build your schedule, statistics, streak and the time estimates on your dashboard."],
          ["AI tutor", "The lessons planned for your files, the marks you draw on the board, the answers you give, what you write when you explain a section back, and your progress."],
          ["Exams and papers", "Exams and dates you add, days you mark off, mock exams made for you and every sitting of them, and past papers you sit with your answers."],
          ["Calendar link", "If you connect a calendar on the exam page (Canvas, Blackboard, Moodle, Brightspace, Google Calendar, Outlook or another), its private link, kept on our servers and never shown back in your browser, and the exams we found in it. We read it to find exams and their dates, and again from time to time so a moved exam moves in your plan. Disconnecting deletes the link."],
          ["Study Desk", "The boards you make, with their notes, copied cards, drawings and layout."],
          ["Progress", "Your XP, level, daily goal, streak, streak repairs and achievements."],
          ["Invites and challenges", "Your invite code, who joined through it and the Scholar weeks earned; mock exam challenges you send or take, with the first names and scores of the people who take them."],
          ["Affiliate links", "If you sign up through an affiliate's link: which affiliate and which of their tracking links brought you, and the amounts of your payments, so their commission can be worked out."],
          ["If you apply to the affiliate program", "Your application, with the age you give, used to decide on it; once approved, your link name and tracking links; your Stripe link and the full name on that Stripe account, used to pay you and to check it is yours; when you agreed to the affiliate terms; the visits, sign-ups and payments your links bring; your commissions and payouts; and, if you apply to be a campus ambassador, your school, country, where you would share and why."],
          ["Plan and payments", "Your plan, its status and renewal date, and the payment and checkout records Dodo Payments sends us. We never receive or store your full card number."],
          ["Messages to us", "Help tickets and their replies, screenshots you attach, feedback you send, deck reports you make, and waitlist sign-ups."],
          ["Emails and reminders", "Which emails we have sent you and when, whether you have unsubscribed, and, if you turn on daily reminders, your browser's push subscription or your email reminder choice, your time zone and the hour to remind you."],
          ["Devices and activity", "For each browser or phone you use: the kind of device, operating system and browser, the approximate city and country of the connection (read by our hosting provider; the IP address itself is not kept for this), when it signed in and when it was last active, and which part of the app is open while you use it."],
          ["Usage and errors", "Which features you use, offers and pop-ups you were shown and what you clicked, how much AI each request used, and error reports from your browser, so we can fix problems and keep costs and limits fair. Server logs also hold IP addresses for a short time."],
          ["Cookies and local storage", "What keeps you signed in and remembers your settings, and, only if you agree, analytics and ad measurement on our websites. See Cookies & Tracking."],
        ]}
      />
    ),
  },
  {
    id: "usage",
    title: "How We Use It",
    content: (
      <>
        <List
          items={[
            "To run FORKSAI for you: keep your library, make the decks, notes, lessons, exams and answers you ask for, schedule your reviews, and plan your study around your exam.",
            "To fit the service to you: your review schedule can be fitted to how quickly you forget, and your dashboard suggests what to study next. These are study suggestions only and have no legal or similar effect on you.",
            "To run your plan: check whether you have Scholar, apply free and paid allowances, take payments and handle refunds.",
            "To keep in touch: the study emails and reminders described below, replies to your messages, and notices about your account or plan.",
            "To keep FORKSAI safe and fair: sign-in, limits on AI use, preventing fraud and abuse, and reviewing reported decks and refused AI requests.",
            "To improve FORKSAI: understand which features help students, fix errors and make AI output better. We do not use your files or decks to train AI models.",
            "To meet legal and accounting obligations.",
          ]}
        />
        <div className="mt-5 px-4 py-3 rounded-xl border border-white/8 bg-white/2 text-xs text-zinc-500">
          <strong className="text-zinc-300">Legal bases:</strong> providing the Service you signed up for (contract), your consent (optional cookies, reminders, anything you choose to share), our legitimate interests in running, securing and improving FORKSAI, and legal obligations.
        </div>
      </>
    ),
  },
  {
    id: "ai",
    title: "AI Processing",
    isNew: true,
    content: (
      <List
        items={[
          "Material you send to an AI feature goes to Google's Gemini models (through the Gemini API or Google Cloud's Vertex AI) to make what you asked for. Google processes it for us under its terms for paid services, which do not let it train its models on it.",
          "The words Miso says in a lesson are sent to Cartesia to be spoken. Miso's voice is made by AI. Nothing else about you is sent.",
          "A typed answer the app cannot mark on its own is sent with its card to the AI to check whether it means the same.",
          "Lessons, explanations and spoken lines are kept so the same material does not need to be processed again. One made from identical pages or questions may be reused for another student; it never carries anything about you.",
        ]}
      />
    ),
  },
  {
    id: "who-sees",
    title: "What Other Students Can See",
    isNew: true,
    content: (
      <Defs
        items={[
          ["Nothing by default", "Your library, files, notes, reviews, progress and plan are private to you."],
          ["Public decks", "If you make a deck public, its title and cards and your account name as its maker can be seen in Explore Decks and on forksai.app, and copied by other students. Your email and other account details are never shown. Making it private takes it down; copies already made stay with those students."],
          ["Mock exam challenges", "Anyone with a challenge link you send sees your first name, the paper and your score. If you take a friend's challenge, they see your first name and score."],
          ["Invites", "A friend who opens your invite link sees your first name. You may be told when a friend you invited joins or earns you a week."],
          ["Affiliates", "If you sign up through an affiliate's link, that affiliate sees your first name, when you signed up, which of their links you came from, whether you pay, and the commission your payments earn them. They never see your email, your studying or anything else in your account. Anyone who opens an affiliate's link sees that affiliate's first name."],
        ]}
      />
    ),
  },
  {
    id: "providers",
    title: "Companies That Process Data for Us",
    isNew: true,
    content: (
      <>
        <P className="mb-4">
          We share personal data only with these service providers, to run FORKSAI, under their own privacy terms; when the law requires it; or in a merger or sale of the business, under this policy. We do not sell it.
        </P>
        <Defs
          items={[
            ["Google Firebase & Google Cloud", "Sign-in, the database and file storage that hold your account and content."],
            ["Google Gemini & Vertex AI", "The AI models, as described above."],
            ["Cartesia", "Miso's voice: only the words to be spoken."],
            ["Cloudflare", "Hosting and delivering FORKSAI, protecting it from abuse, the approximate city and country of a connection, and cookie-free visit counts."],
            ["Dodo Payments", "Checkout and subscriptions. Checkout is filled in with your email address, name and country so you do not have to type them."],
            ["Resend", "Sending our emails: it receives your email address, first name and the email."],
            ["Google Drive", "Only if you choose to pick a file from your Drive."],
            ["Google Ads tag & Vercel Analytics", "On our websites only, and only if you accept optional cookies: measuring visits and whether ads led to sign-ups."],
            ["Google Play", "Installing and updating the Android app."],
          ]}
        />
      </>
    ),
  },
  {
    id: "emails",
    title: "Emails & Reminders",
    content: (
      <List
        items={[
          "We may send study emails (a welcome, your cards due for review, a nudge after a break, or news about Scholar) at most once a day. Every one has a one-click unsubscribe, and the cards-due emails can be switched off in Settings.",
          "Notices about a plan you pay for (for example a failed renewal) are sent even after you unsubscribe from study emails.",
          "Daily reminders by push notification or email are only sent if you turn them on, and can be turned off in Settings or from the reminder itself.",
        ]}
      />
    ),
  },
  {
    id: "cookies",
    title: "Cookies & Tracking",
    content: (
      <List
        items={[
          "Necessary: keeping you signed in, remembering your settings, language and theme, and your cookie choice. These are stored in cookies and your browser's local storage.",
          "Optional, on forksai.app and the study app: analytics and ad measurement through the Google tag and Vercel Analytics. They run only after you accept them in the cookie banner (the Google tag on both sites, Vercel Analytics on forksai.app). To change your choice later, use the Cookie settings link at the bottom of forksai.app, or clear the site data for the study app in your browser and the banner asks again.",
          "Cloudflare's visit counts use no cookies.",
          "The Android app has no ads or analytics trackers.",
          <>Our <a href="/cookie-policy" className="text-[#b5ff4d] hover:underline underline-offset-4">Cookie Policy</a> lists each cookie, what it does and how long it stays, and the Cookie settings link at the bottom of forksai.app changes your choice at any time.</>,
        ]}
      />
    ),
  },
  {
    id: "android",
    title: "The Android App",
    isNew: true,
    content: (
      <P>
        The Android app keeps a copy of your library and schedule on your phone so you can review offline. Reviews made offline are sent to us when you are back online. Signing out removes the copy from the phone. Google sign-in in the app uses the accounts on your phone.
      </P>
    ),
  },
  {
    id: "retention",
    title: "How Long We Keep It",
    content: (
      <>
        <P className="mb-4">
          We keep your data while your account is open, and delete it when you delete the account, except where the law needs us to keep a record (for example of payments).
        </P>
        <Defs
          items={[
            ["Deleting your account", "Deleting from Settings schedules it seven days ahead; signing in during those days lets you reactivate. Then your account, files, content, history and sign-in are deleted, any paid plan is cancelled, and your public decks and challenge scores are removed."],
            ["Things you delete", "A deck, note, file, exam or desk you delete is removed straight away. Deleting a file also removes its page pictures, lessons, marks and questions."],
            ["Kept to a limit", "The last 30 questions a file, the last 20 sittings of a mock exam, your 100 newest mock exams, and the last 10 sittings of a past paper."],
            ["Devices list", "Each device is listed for 90 days after it was last active. Signing out of all devices clears it."],
            ["Payment records", "Kept as long as tax and accounting law requires."],
            ["Affiliate records", "An affiliate's commissions and payouts, and the application and details used to check their age and identity, are kept while the affiliate account is open and then as long as tax and accounting law requires."],
            ["Logs", "Server and error logs are kept for about 30 to 90 days."],
            ["Backups", "Encrypted, not public, and replaced on a rolling schedule, so deleted data leaves them in time."],
          ]}
        />
      </>
    ),
  },
  {
    id: "security",
    title: "Security",
    content: (
      <List
        items={[
          "Everything between your device and FORKSAI travels over HTTPS, and is stored encrypted by Google Cloud.",
          "Database and storage rules let each account reach only its own data and files.",
          "A few team members can see account details, help tickets and the material you add when you join in our admin tools, to support you and keep FORKSAI safe.",
          "Every request is checked against your sign-in, and a signed-out or deleted account loses access within a minute.",
          "Limits on requests protect the Service from abuse, and only a few team members can reach the admin tools, with a verified Google sign-in.",
          "No system is perfectly secure. If we learn of a breach that affects you, we will tell you and the authorities as the law requires.",
        ]}
      />
    ),
  },
  {
    id: "children",
    title: "Children's Privacy",
    content: (
      <P>
        FORKSAI is for students aged 13 and over (or the minimum age where you live, if higher). We ask your age before you sign up, and sign-up cannot go on with an age under 13, so nothing is collected from someone who says they are younger. A younger student can use FORKSAI only with a parent&apos;s or legal guardian&apos;s approval: the parent or guardian emails <Mail />, and we reply with what that involves. If we learn we have collected data from a child under 13 without that approval, we delete it. If you think a child under 13 has an account, please tell us at the same address.
      </P>
    ),
  },
  {
    id: "transfers",
    title: "International Transfers",
    content: (
      <P>
        Your data is processed by our providers in several countries, including the United States and India. Where the law requires, transfers use safeguards such as standard contractual clauses.
      </P>
    ),
  },
  {
    id: "rights",
    title: "Your Choices & Rights",
    content: (
      <>
        <Defs
          width="w-36"
          items={[
            ["In the app", "Edit or delete any deck, note, file or exam; make a deck private; change your exam and settings; turn reminders and the fitted schedule off; sign out of every device; delete your account."],
            ["Access & copy", "Ask for a copy of the data we hold about you. Decks can also be exported as PDF or CSV at any time."],
            ["Correction", "Ask us to correct anything inaccurate."],
            ["Deletion", "Delete your account from Settings, or ask us to delete specific data."],
            ["Objection", "Object to or restrict processing based on our legitimate interests, and refuse optional cookies."],
            ["Consent", "Withdraw any consent you gave, without affecting what was done before."],
          ]}
        />
        <P className="mt-4">
          For anything not in the app, email <Mail /> from your account&apos;s email address. We may need to confirm it is you, and we answer within the time the law sets.
        </P>
      </>
    ),
  },
  {
    id: "regional-rights",
    title: "Region-Specific Rights",
    content: (
      <div className="space-y-4 text-sm text-zinc-400">
        <div>
          <p className="font-medium text-white mb-1">India - Digital Personal Data Protection Act, 2023 (DPDP)</p>
          <p className="leading-relaxed">
            You have the right to access, correct, complete, update and erase your personal data, to nominate someone to exercise your rights in the event of death or incapacity, and to grievance redressal. You may withdraw consent at any time. Raise concerns with our Grievance Officer (below), and escalate unresolved complaints to the Data Protection Board of India.
          </p>
        </div>
        <div>
          <p className="font-medium text-white mb-1">EU / UK - GDPR</p>
          <p className="leading-relaxed">
            You have the rights of access, rectification, erasure, restriction, data portability and objection, and not to be subject to decisions based solely on automated processing with legal or similarly significant effects (FORKSAI makes none). You may withdraw consent at any time and complain to your local data protection authority. Our legal bases are listed under How We Use It.
          </p>
        </div>
        <div>
          <p className="font-medium text-white mb-1">California - CCPA / CPRA</p>
          <p className="leading-relaxed">
            You have the right to know what personal information we collect and how we use and disclose it, to delete or correct it, and not to be discriminated against for using these rights. <strong className="text-white">We do not sell your personal information or share it for cross-context behavioural advertising</strong>, and we do not use sensitive personal information beyond providing the Service.
          </p>
        </div>
      </div>
    ),
  },
  {
    id: "grievance",
    title: "Data Controller & Grievance Officer",
    content: (
      <>
        <P>
          FORKSAI LLP is the data controller for your personal data. For questions, complaints or requests about your data or this policy, contact our Grievance Officer at <Mail />.
        </P>
        <p className="mt-3 text-xs text-zinc-600 leading-relaxed">
          We acknowledge grievances promptly and resolve them within the time the law requires. This policy is governed by the laws of India, without affecting any mandatory data protection rights you have where you live.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    content: (
      <>
        <P>
          We update this policy when FORKSAI or the law changes, and tell you about important changes in the app or by email. The date below always shows the latest version.
        </P>
        <p className="mt-3 text-xs text-zinc-600 italic">Last updated: December 31, 2026 (v14.2)</p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact Us",
    content: (
      <>
        <P>
          For questions or requests about your data, write to <Mail />, or open a help ticket from the app.
        </P>
        <p className="mt-3 text-xs text-zinc-600">We aim to reply to privacy questions within 7 business days.</p>
      </>
    ),
  },
];

// Drawn by LegalShell, shared with the other two legal pages.
export default function PrivacyPolicyContent() {
  return (
    <LegalShell
      page="privacy"
      title="Privacy Policy"
      intro="What FORKSAI collects, why, who else receives it, how long we keep it, and the choices you have, across forksai.app, the study app and the Android app."
      version="14.1"
      updated="December 31, 2026"
      changes={[
        "New: the affiliate program. What we keep when you sign up through an affiliate's link or join the program, including the application and the Stripe name used to check an affiliate is 18 or over, and what an affiliate can see about the students they bring.",
        "Files you add to your library or the AI tutor are now uploaded and kept, with their page pictures, summaries, highlights and the questions you ask Miso.",
        "Everything we keep today, including reviews, mock exams, past papers, a calendar you connect, Study Desk, invites and challenges, help tickets and reminders.",
        "A section on what other students can see: public decks, challenge links and invites.",
        "Every company that processes data for us and what each receives, including that checkout is filled in with your email, name and country.",
        "The Android app's offline copy, the optional cookies on our websites, and what is kept to a limit.",
        "Removed: Study Rooms, Study music and Vercel Speed Insights, which we no longer use.",
      ]}
      sections={sections}
    />
  );
}
