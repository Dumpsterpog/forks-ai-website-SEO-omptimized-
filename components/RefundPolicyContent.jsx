"use client";

import LegalShell from "@/components/legal/LegalShell";

/* ── Section data ── */
const sections = [
  {
    id: "overview",
    title: "Overview",
    content: (
      <>
        <p className="text-sm text-zinc-400 leading-relaxed">
          This Refund Policy explains how refunds, cancellations, and billing disputes are handled for <strong className="text-white">FORKSAI</strong>. By buying Scholar, as a subscription or an Exam Pass, you acknowledge and agree to this policy alongside our Terms & Conditions and Privacy Policy.
        </p>
        <p className="text-sm text-zinc-400 leading-relaxed mt-3">
          All payments for Scholar are generally <strong className="text-white">non-refundable</strong>, except as expressly stated below or required by applicable law.
        </p>
      </>
    ),
  },
  {
    id: "plans",
    title: "Plans",
    content: (
      <ul className="space-y-3 text-sm text-zinc-400">
        {[
          "FORKSAI's paid plan, Scholar, is sold as a monthly or yearly subscription, or as an Exam Pass: one payment for 30 or 90 days. The weekly plan is no longer sold; weekly plans bought before keep renewing until cancelled.",
          "Monthly and yearly plans renew automatically at the end of each period unless canceled before the renewal date. An Exam Pass never renews. A weekly plan bought before renews every week; it is a subscription, not a one-time pass.",
          "We no longer sell 1-day or Lifetime plans. The sections on them below apply to plans bought before.",
          "If you cancel a subscription, Scholar stays on until the end of the current billing period.",
          "Plan pricing is displayed at checkout and may be updated with reasonable notice.",
        ].map((t, i) => (
          <li key={i} className="flex gap-3">
            <span className="text-[#b5ff4d] shrink-0 mt-0.5">-</span>
            <span>{t}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "non-refundable",
    title: "General Refund Policy",
    content: (
      <>
        <p className="text-sm text-zinc-400 leading-relaxed mb-4">
          We do not provide refunds or credits for the following:
        </p>
        <ul className="space-y-3 text-sm text-zinc-400">
          {[
            "Partial subscription periods remaining after cancellation.",
            "Days left on an Exam Pass - see the Exam Pass section below.",
            "Unused AI features, generation limits, or tool access during a billing period - including unused weekly generations.",
            "Subscription renewals that were not canceled before the renewal date.",
            "Changes in personal circumstances, usage patterns, or academic schedules.",
            "Dissatisfaction with AI-generated content quality - outputs are provided as-is for educational purposes.",
            "Lifetime plan purchases made before Lifetime plans were withdrawn - see the Lifetime section below.",
          ].map((t, i) => (
            <li key={i} className="flex gap-3">
              <span className="text-zinc-700 shrink-0 mt-0.5">-</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "expectations",
    title: "Expectations, Change of Mind & Alternatives",
    content: (
      <>
        <p className="text-sm text-zinc-400 leading-relaxed mb-4">
          Scholar is a digital service whose features are described in full on our pricing and feature pages before you pay. By purchasing, you confirm that you have reviewed what is included and that it suits your needs. Because access is granted instantly, we do not provide refunds simply because the Service, or any part of it, did not meet your personal expectations, preferences, or workflow.
        </p>
        <p className="text-sm text-zinc-400 leading-relaxed mb-4">
          For clarity, the following are <strong className="text-white">not</strong> grounds for a refund or credit:
        </p>
        <ul className="space-y-3 text-sm text-zinc-400 mb-4">
          {[
            "The Service, or a specific feature, did not work the way you hoped or imagined it would.",
            "You changed your mind, no longer need the Service, or purchased by mistake.",
            "You found, or later switched to, a different tool or service that you prefer. Discovering or moving to an alternative is not a basis for a refund, credit, or plan change.",
            "You did not use, or stopped using, the Scholar features during your billing period.",
            "Dissatisfaction with the style, tone, length, or quality of AI-generated content, which is provided as-is for educational purposes.",
          ].map((t, i) => (
            <li key={i} className="flex gap-3">
              <span className="text-zinc-700 shrink-0 mt-0.5">-</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-zinc-400 leading-relaxed mb-4">
          Some situations are excluded from the above and may still qualify. If you report a confirmed technical fault on our side that prevents you from using a paid feature, we will work to resolve it within <strong className="text-white">one week (7 days)</strong> of your report. The outcome is handled as follows:
        </p>
        <ul className="space-y-3 text-sm text-zinc-400 mb-4">
          {[
            "If the fault is fixed within one week, no refund is issued. Instead, as compensation, we extend your subscription by the number of days the issue affected your access.",
            "If the fault is not resolved within one week, you are entitled to a full refund of the affected billing period.",
          ].map((t, i) => (
            <li key={i} className="flex gap-3">
              <span className="text-[#b5ff4d] shrink-0 mt-0.5">-</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <p className="text-sm text-zinc-400 leading-relaxed">
          Other limited exceptions - such as a duplicate charge or a payment you did not authorize - are covered in the <span className="text-[#b5ff4d]">Eligible Refund Scenarios</span> section below. Nothing in this policy limits any non-waivable rights you may have as a consumer under the laws of your jurisdiction.
        </p>
      </>
    ),
  },
  {
    id: "daily-plan",
    title: "1-Day Subscriptions (No Longer Sold)",
    content: (
      <>
        <p className="text-sm text-zinc-400 leading-relaxed mb-4">
          The 1-day plan, no longer sold, gave 24 hours of Scholar and renewed automatically every day. For anyone still on one:
        </p>
        <div className="border border-white/8 rounded-xl p-5 bg-white/2">
          <ul className="space-y-3 text-sm text-zinc-400">
            {[
              "No refunds are provided for 1-day subscriptions once the billing cycle has started.",
              "You may cancel at any time to prevent future daily renewals.",
              "Cancellation takes effect immediately for future charges - the current day's access is not refunded.",
            ].map((t, i) => (
              <li key={i} className="flex gap-3">
                <span className="text-[#b5ff4d] shrink-0 mt-0.5">-</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </>
    ),
  },
  {
    id: "monthly-yearly",
    title: "Weekly, Monthly & Yearly Subscriptions",
    content: (
      <ul className="space-y-3 text-sm text-zinc-400">
        {[
          "Weekly, monthly and yearly plans are billed in advance for the full selected period.",
          "The weekly plan renews automatically every week until canceled. It is a recurring subscription, not a one-time week of access. Prices are shown at checkout.",
          "Once a billing cycle has started, the payment is non-refundable.",
          "Canceling a subscription stops future charges but does not issue a partial refund for unused time.",
          "Weekly subscribers who cancel mid-week keep Scholar until the end of the week already paid for.",
          "Yearly subscribers who cancel mid-period keep Scholar until the annual period ends.",
        ].map((t, i) => (
          <li key={i} className="flex gap-3">
            <span className="text-[#b5ff4d] shrink-0 mt-0.5">-</span>
            <span>{t}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "exam-pass",
    title: "The Exam Pass",
    isNew: true,
    content: (
      <ul className="space-y-3 text-sm text-zinc-400">
        {[
          "An Exam Pass is one payment for 30 or 90 days of Scholar. It is not a subscription: it never renews, and there is nothing to cancel.",
          "It starts as soon as the payment goes through, whatever the date of your exam, and ends on its own when its days are over.",
          "Once it has started, it is non-refundable. Days you do not use are not refunded, including when your exam is moved, cancelled or already over.",
          "If you buy another pass while one is running, its days are added to the end. If you start a monthly or yearly plan instead, that plan starts straight away, and the days left on the pass are not added to it or refunded.",
          "If a confirmed fault on our side stops you from using a paid feature, the same rule applies as for a subscription: if we fix it within one week, we add the days you lost to your pass; if we do not, we refund the pass in full.",
          "The Eligible Refund Scenarios below, such as a duplicate charge or a payment you did not authorize, apply to an Exam Pass too.",
        ].map((t, i) => (
          <li key={i} className="flex gap-3">
            <span className="text-[#b5ff4d] shrink-0 mt-0.5">-</span>
            <span>{t}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "lifetime",
    title: "Lifetime Plans - No Refunds",
    content: (
      <>
        <div className="border border-white/10 rounded-xl p-5 bg-white/2 mb-5" style={{ borderColor: "rgba(168,130,255,0.2)", background: "rgba(168,130,255,0.04)" }}>
          <p className="text-sm text-zinc-300 leading-relaxed font-medium mb-1">
            Lifetime plans are no longer sold. Those already bought are <span style={{ color: "#a882ff" }}>strictly non-refundable under all circumstances.</span>
          </p>
          <p className="text-xs text-zinc-500 leading-relaxed mt-2">
            Everyone who completed a Lifetime purchase agreed that no refund would be issued, regardless of reason.
          </p>
        </div>
        <ul className="space-y-3 text-sm text-zinc-400">
          {[
            "A Lifetime plan was a one-time, non-recurring payment that gives Scholar for as long as FORKSAI runs the Service, with no further charges.",
            "Once payment is confirmed, the transaction is final and cannot be reversed by FORKSAI.",
            "Accidental purchases, change of mind, or failure to cancel before purchasing are not grounds for a refund.",
            "Purchasing the Lifetime plan while already on a recurring subscription does not entitle you to a refund for the remaining subscription period.",
            "If you believe your account was charged fraudulently or without your authorization, contact us immediately at team.forksai@gmail.com - confirmed fraud cases will be reviewed separately.",
          ].map((t, i) => (
            <li key={i} className="flex gap-3">
              <span style={{ color: "#a882ff" }} className="shrink-0 mt-0.5">-</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <p className="mt-5 text-xs text-zinc-600 leading-relaxed">
          Lifetime plans were sold on the condition that the purchase is final, and those terms continue to apply.
        </p>
      </>
    ),
  },
  {
    id: "eligible",
    title: "Eligible Refund Scenarios",
    content: (
      <>
        <p className="text-sm text-zinc-400 leading-relaxed mb-4">
          Refunds may be considered in limited and exceptional circumstances only (excluding Lifetime purchases, which are never refundable):
        </p>
        <ul className="space-y-3 text-sm text-zinc-400">
          {[
            "Duplicate charges caused by a confirmed billing error on our end.",
            "Verified technical issues that prevent access to Scholar features for an extended period and cannot be resolved within a reasonable timeframe.",
            "Unauthorized or fraudulent transactions confirmed after review.",
            "Other exceptional cases approved at our sole discretion.",
          ].map((t, i) => (
            <li key={i} className="flex gap-3">
              <span className="text-[#b5ff4d] shrink-0 mt-0.5">-</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </>
    ),
  },
  {
    id: "process",
    title: "How to Request a Refund",
    content: (
      <>
        <p className="text-sm text-zinc-400 leading-relaxed mb-4">
          To request a refund, open Settings in the app and choose Support to raise a ticket, which keeps the whole exchange in one thread you can return to. If you cannot sign in, email <a href="mailto:team.forksai@gmail.com" className="text-[#b5ff4d] hover:underline underline-offset-4">team.forksai@gmail.com</a> instead. Either way, include the following:
        </p>
        <ul className="space-y-3 text-sm text-zinc-400">
          {[
            "Your account email address.",
            "The date and amount of the charge in question.",
            "A clear explanation of the issue.",
            "Any relevant screenshots or supporting details.",
          ].map((t, i) => (
            <li key={i} className="flex gap-3">
              <span className="text-[#b5ff4d] shrink-0 mt-0.5">-</span>
              <span>{t}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-zinc-600">
          Refund requests are reviewed within 5–7 business days. Note: refund requests for Lifetime purchases will not be approved.
        </p>
      </>
    ),
  },
  {
    id: "payment-provider",
    title: "Payment Processing",
    content: (
      <p className="text-sm text-zinc-400 leading-relaxed">
        All payments are processed securely through <strong className="text-white">Dodo Payments</strong>. Approved refunds are returned to the original payment method according to Dodo Payments' processing timelines - typically 5–10 business days depending on your bank or card provider. FORKSAI has no control over how quickly your financial institution processes the return.
      </p>
    ),
  },
  {
    id: "chargebacks",
    title: "Chargebacks & Disputes",
    content: (
      <p className="text-sm text-zinc-400 leading-relaxed">
        If you initiate a chargeback with your payment provider without first contacting us, we reserve the right to suspend or permanently terminate your account and access to FORKSAI. We strongly encourage you to reach out to our support team first - most billing issues can be resolved quickly without involving your payment provider.
      </p>
    ),
  },
  {
    id: "affiliate-links",
    title: "Discounts from Affiliate Links",
    isNew: true,
    content: (
      <>
        <p className="text-sm text-zinc-400 leading-relaxed">
          A student who signs up through an affiliate's link gets 15% off yearly Scholar. The discount does not change anything on this page: refunds and cancellations work the same way, and are decided by FORKSAI, never by the affiliate.
        </p>
        <p className="text-sm text-zinc-400 leading-relaxed mt-3">
          When a payment is refunded or charged back, the affiliate's commission on it is cancelled. That never costs the student anything. Affiliates' own terms are on the <a href="/affiliate-terms" className="text-[#b5ff4d] hover:underline underline-offset-4">affiliate terms</a> page.
        </p>
      </>
    ),
  },
  {
    id: "cancel",
    title: "How to Cancel",
    content: (
      <ul className="space-y-3 text-sm text-zinc-400">
        {[
          "Stop the renewal of any subscription from Settings in the FORKSAI app (Plan and billing).",
          "An Exam Pass or a Lifetime plan has no subscription to cancel and no future charges.",
          "Cancellation of a recurring plan prevents future renewals but does not revoke access until the end of the current billing period.",
          "After that you are on the free plan: your decks, notes and files stay, reviews stay unlimited, and the AI features go back to the free plan's allowances.",
        ].map((t, i) => (
          <li key={i} className="flex gap-3">
            <span className="text-[#b5ff4d] shrink-0 mt-0.5">-</span>
            <span>{t}</span>
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: "account-deletion",
    title: "Deleting Your Account & Your Plan",
    isNew: true,
    content: (
      <>
        <p className="text-sm text-zinc-400 leading-relaxed">
          Deleting your account cancels your plan when the deletion happens, seven days after you ask. While it waits, the plan is set not to renew; if you reactivate, it carries on as before.
        </p>
        <p className="text-sm text-zinc-400 leading-relaxed mt-3">
          Paid time is not refunded when you delete your account, and it cannot be moved to another account. If you only want to stop paying, cancel your plan instead: you keep Scholar until the end of the time you paid for.
        </p>
        <p className="text-sm text-zinc-400 leading-relaxed mt-3">
          Paid but Scholar is not showing? Please contact us before deleting anything. We will put it right, or refund you if we cannot.
        </p>
      </>
    ),
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    content: (
      <>
        <p className="text-sm text-zinc-400 leading-relaxed">
          We may update this Refund Policy from time to time to reflect pricing changes, billing model updates, or legal requirements. The most recent revision date will always appear below.
        </p>
        <p className="mt-3 text-xs text-zinc-600 italic">Last updated: December 12, 2026 (v1.8)</p>
      </>
    ),
  },
  {
    id: "contact",
    title: "Contact & Support",
    content: (
      <>
        <p className="text-sm text-zinc-400 leading-relaxed">
          For billing questions, refund requests, or payment issues:
        </p>
        <p className="mt-3">
          <a href="mailto:team.forksai@gmail.com" className="text-[#b5ff4d] hover:underline underline-offset-4 text-sm font-medium">
            team.forksai@gmail.com
          </a>
        </p>
        <p className="mt-3 text-xs text-zinc-600">We typically respond within 7 business days.</p>
      </>
    ),
  },
];

// Drawn by LegalShell, shared with the other two legal pages.
export default function RefundPolicyContent() {
  return (
    <LegalShell
      page="refund"
      title="Refund Policy"
      intro="This page explains how refunds, cancellations, and billing disputes are handled for FORKSAI's Scholar plan."
      version="1.8"
      updated="December 12, 2026"
      changes={[
        "New: the Exam Pass, one payment for 30 or 90 days of Scholar that never renews, and how refunds work for it.",
        "The weekly plan is no longer sold. Weekly plans bought before keep renewing until cancelled, under the rules below.",
        "New: discounts from affiliate links, and what a refund means for the affiliate's commission.",
        "The plans as sold today: Scholar monthly or yearly, and the Exam Pass. 1-day and Lifetime plans are no longer sold; the rules for those already bought are unchanged.",
        "What happens after you cancel: you move to the free plan and keep your decks, notes and files.",
        "New: what happens to a paid plan when you delete your account.",
        "New: paid but Scholar is not showing? Contact us first; we will fix it or refund you.",
      ]}
      sections={sections}
    />
  );
}
