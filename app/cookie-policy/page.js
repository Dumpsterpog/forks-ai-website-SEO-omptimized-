import CookiePolicyContent from "@/components/CookiePolicyContent";

export const metadata = {
  title: "Cookie Policy",
  description: "The cookies FORKSAI uses on forksai.app, the study app and the Android app, what each one does, how long it stays, and how to change your choice.",
  alternates: { canonical: "https://forksai.app/cookie-policy" },
  openGraph: {
    images: [{ url: "https://forksai.app/body.png", width: 1200, height: 630 }],
    type: "website",
    title: "Cookie Policy | FORKSAI",
    description: "The cookies FORKSAI uses, what each one does, how long it stays, and how to change your choice.",
    url: "https://forksai.app/cookie-policy",
    siteName: "FORKSAI",
  },
};

export default function CookiePolicyPage() {
  return <CookiePolicyContent />;
}
