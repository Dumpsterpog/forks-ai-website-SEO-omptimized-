import RefundPolicyContent from "@/components/RefundPolicyContent";

export const metadata = {
  title: "Refund Policy",
  description:
    "How refunds, cancellations, and billing disputes are handled for the FORKSAI Scholar plan.",
  alternates: {
    canonical: "https://forksai.app/refund-policy",
  },
  openGraph: {
    images: [{ url: "https://forksai.app/body.png", width: 1200, height: 630 }],
    type: "website",
    title: "Refund Policy | FORKSAI",
    description:
      "How refunds, cancellations, and billing disputes are handled for the FORKSAI Scholar plan.",
    url: "https://forksai.app/refund-policy",
    siteName: "FORKSAI",
  },
};

export default function RefundPolicyPage() {
  return <RefundPolicyContent />;
}
