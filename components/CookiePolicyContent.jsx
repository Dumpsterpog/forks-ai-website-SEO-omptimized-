"use client";

import LegalShell from "@/components/legal/LegalShell";
import { openConsentSettings } from "@/lib/consent";

// The cookie policy, drawn by LegalShell like the other legal pages. Every
// entry here is something the sites or the app actually store or load; keep it
// in step with lib/consent.js here and src/utils/consent.js in the app.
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

// One stored item: its name, where it lives, what it is for and how long it stays.
function Items({ rows }) {
  return (
    <ul className="space-y-3 text-sm text-zinc-400">
      {rows.map(([name, where, what, howLong]) => (
        <li key={name} className="border-b border-white/4 pb-3 last:border-0 last:pb-0">
          <span className="font-medium text-white">{name}</span>
          <span className="text-zinc-600"> · {where}</span>
          <span className="block mt-1">{what}</span>
          <span className="block mt-1 text-zinc-600">Kept: {howLong}</span>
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
    id: "scope",
    title: "What This Covers",
    content: (
      <>
        <P className="mb-3">
          This policy explains the cookies and similar technologies used by <strong className="text-white">FORKSAI</strong> (FORKSAI LLP, India) on forksai.app, on the study app at dashboard.forksai.app, and in the Android app. It sits alongside our <a href="/privacy-policy" className="text-[#b5ff4d] hover:underline underline-offset-4">Privacy Policy</a>, which covers everything else we collect.
        </P>
        <P>
          A cookie is a small file a website saves in your browser. Websites can also save information in your browser&apos;s local storage, session storage or IndexedDB, which work much like cookies. In this policy, &quot;cookies&quot; means all of these.
        </P>
      </>
    ),
  },
  {
    id: "short",
    title: "The Short Version",
    content: (
      <List
        items={[
          "We use the cookies FORKSAI needs to work: keeping you signed in, remembering your settings, and remembering your cookie choice.",
          "Analytics and advertising measurement are off until you turn them on in our cookie banner. Saying no does not change anything you can do on FORKSAI.",
          "We do not show ads inside the app, we do not sell your data, and the Android app has no analytics or advertising trackers.",
          "You can change your choice at any time with the Cookie settings link at the bottom of every page on forksai.app.",
        ]}
      />
    ),
  },
  {
    id: "necessary",
    title: "Necessary Cookies",
    content: (
      <>
        <P className="mb-4">These are always on, because the sites cannot work without them. None of them is used for advertising.</P>
        <Items
          rows={[
            ["forksai_privacy_consent", "local storage, forksai.app and the study app", "Remembers which cookie categories you accepted or declined, so the banner does not ask again and your choice is applied every time a page loads.", "until you change your choice or clear your browser data, or until we update this policy and ask again"],
            ["forksai_consent_id", "local storage, forksai.app", "A random id with no personal details, which links a change of mind to our record of your earlier choice.", "until you clear your browser data"],
            ["Firebase Authentication", "IndexedDB, the study app", "Keeps you signed in to your FORKSAI account between visits.", "until you sign out"],
            ["App settings", "local storage, the study app", "Your theme, language, sidebar, study preferences and where you left off (for example forks_theme and forksSettings).", "until you clear your browser data"],
            ["forks_src", "session storage, forksai.app", "Which link or website brought you to FORKSAI, so it can be noted once when you create an account.", "until you close the tab"],
            ["forks_signup_src", "local storage, the study app", "The same note of where you came from, sent once with a new account and then no longer used.", "until you clear your browser data"],
            ["Cloudflare security cookies", "cookies, both sites", "Cloudflare, which hosts FORKSAI, may set a cookie such as __cf_bm to tell people apart from automated traffic and protect the sites from abuse.", "up to 30 minutes"],
          ]}
        />
      </>
    ),
  },
  {
    id: "optional",
    title: "Optional Cookies",
    content: (
      <>
        <P className="mb-4">These load only after you accept them in the cookie banner. Until then, the Google tag is told that analytics and advertising storage are denied, so it stores nothing for them.</P>
        <Items
          rows={[
            ["Google tag (Google Ads)", "cookies, forksai.app and the study app · Advertising", "Measures whether a Google ad led someone to visit or sign up. If you accept advertising, Google may set cookies such as _gcl_au on our sites and its own cookies on Google's domains.", "_gcl_au up to 90 days; Google's own cookies as Google sets them"],
            ["Google tag measurement", "cookies, forksai.app and the study app · Analytics", "If you accept analytics, the Google tag may store anonymous measurement data about visits.", "as Google sets them"],
            ["Vercel Analytics", "forksai.app · Analytics", "Counts page views and visits so we can see which pages are read. It does not set cookies, but we still load it only if you accept analytics.", "no cookies stored"],
          ]}
        />
        <P className="mt-4">Cloudflare also counts visits to our sites without using any cookies.</P>
      </>
    ),
  },
  {
    id: "third-parties",
    title: "Other Companies' Cookies",
    content: (
      <>
        <P className="mb-4">Some features take you to, or open, another company&apos;s service. When you use them, that company may set its own cookies under its own policy:</P>
        <List
          items={[
            "Google, when you sign in with Google or pick a file from Google Drive.",
            "Dodo Payments, on its checkout pages when you buy Scholar.",
            "Google reCAPTCHA, where we use it to protect sign-in and storage from abuse.",
          ]}
        />
      </>
    ),
  },
  {
    id: "android",
    title: "The Android App",
    content: (
      <P>
        The Android app has no analytics or advertising trackers, so it does not ask about cookies. It keeps your sign-in, your settings and a copy of your library and review schedule on your phone, so you can study offline. Signing out removes that copy.
      </P>
    ),
  },
  {
    id: "choices",
    title: "Changing Your Choice",
    content: (
      <>
        <P className="mb-4">
          On forksai.app, use the <button type="button" onClick={openConsentSettings} className="text-[#b5ff4d] hover:underline underline-offset-4" style={{ background: "none", border: 0, padding: 0, font: "inherit", cursor: "pointer" }}>Cookie settings</button> link at the bottom of any page to see your choice and change it. On the study app, clear the site data for dashboard.forksai.app in your browser settings and the banner asks again.
        </P>
        <List
          items={[
            "Turning a category off stops it from that point on. Your browser keeps cookies that were already set until they expire or you delete them.",
            "You can also block or delete cookies in your browser's settings. If you block necessary cookies, you will not be able to stay signed in.",
            "Google lets you control ad personalization in your Google account's ad settings.",
          ]}
        />
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    content: (
      <P>
        We update this policy when we add or remove a cookie. The version and date at the top show the latest one. If we start using a new kind of optional cookie, we will ask for your choice again before it loads.
      </P>
    ),
  },
  {
    id: "contact",
    title: "Contact",
    content: (
      <P>
        Questions about cookies or your data: write to <Mail />, or open a help ticket from the app.
      </P>
    ),
  },
];

export default function CookiePolicyContent() {
  return (
    <LegalShell
      page="cookies"
      title="Cookie Policy"
      intro="The cookies FORKSAI uses on forksai.app, the study app and the Android app, what each one does, how long it stays, and how to change your choice."
      version="1.0"
      updated="December 5, 2026"
      changes={[]}
      sections={sections}
    />
  );
}
