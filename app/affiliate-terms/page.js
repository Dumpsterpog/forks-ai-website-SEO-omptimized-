import AffiliateTermsContent from "@/components/AffiliateTermsContent";

export const metadata = {
  title: "Affiliate Program Terms",
  description:
    "The terms for FORKSAI affiliates and campus ambassadors: who can join, what you earn, how commissions clear and are paid, the age and identity check, and the rules for sharing your link.",
  alternates: {
    canonical: "https://forksai.app/affiliate-terms",
  },
  openGraph: {
    images: [{ url: "https://forksai.app/body.png", width: 1200, height: 630 }],
    type: "website",
    title: "Affiliate Program Terms | FORKSAI",
    description:
      "The terms for FORKSAI affiliates and campus ambassadors: who can join, what you earn, how commissions clear and are paid, and the rules for sharing your link.",
    url: "https://forksai.app/affiliate-terms",
    siteName: "FORKSAI",
  },
};

export default function AffiliateTermsPage() {
  return <AffiliateTermsContent />;
}
