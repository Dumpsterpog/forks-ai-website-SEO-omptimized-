import Script from "next/script";
import ConsentedAnalytics from "../components/ConsentedAnalytics";
import ConsentBanner from "../components/ConsentBanner";
import SourceCapture from "../components/SourceCapture";
import InAppBanner from "../components/InAppBanner";
import { Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import "./globals.css";

// Display face for every heading. Replaces Playfair Display, which reads as the
// default AI-generated house style (high-contrast serif plus italic word
// accents) and fought the rest of the design system: hard offset shadows, 2px
// black borders and tape motifs are poster language, which wants a heavy
// grotesque rather than a delicate serif. Bricolage is variable, so one load
// covers the H1 down to card titles.
const displayFont = Bricolage_Grotesque({
  variable: "--font-display-family",
  // No `weight`: Bricolage is a variable font, so this loads one file covering
  // the whole axis instead of a static instance per weight. Its axis tops out
  // at 800, so the `font-black` (900) used throughout clamps to 800.
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  weight: "700",
  subsets: ["latin"],
});

// Google Analytics 4, on once NEXT_PUBLIC_GA4_ID (the G-XXXXXXXXXX of the
// GA4 property) is set at build. It shares the Google tag above, so the
// sign_up_click and login_click events that lib/track.js sends for every
// Start free button reach GA4 with the button's location, and so does every
// page view. Consent Mode below still applies.
const GA4_ID = /^G-[A-Z0-9]{4,16}$/.test(process.env.NEXT_PUBLIC_GA4_ID || "") ? process.env.NEXT_PUBLIC_GA4_ID : "";

export const metadata = {
  metadataBase: new URL("https://forksai.app"),
  title: {
    default: "AI Flashcards & AI Study Tools for Students | ForksAI",
    template: "%s | FORKSAI",
  },
  description:
    "ForksAI helps students generate AI flashcards, summaries, and study notes instantly. Turn notes, PDFs, or text into flashcards and study faster.",
  authors: [{ name: "FORKSAI" }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  alternates: {
    types: {
      "text/markdown": "/llms.txt",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "FORKSAI",
  },
  other: {
    "mobile-web-app-capable": "yes",
  },
};

export const viewport = {
  themeColor: "#000000",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {/* Inside TikTok's or Instagram's browser, where Google sign-in is refused. */}
        <InAppBanner />
        {children}
        <SourceCapture />
        <ConsentedAnalytics />
        <ConsentBanner />

        {/* Consent Mode defaults are declared beforeInteractive, so they are in
            the dataLayer before gtag.js can act. Everything non-essential
            starts denied and is updated only when the visitor chooses. */}
        <Script id="gtag-consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('consent', 'default', {
              analytics_storage: 'denied',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              wait_for_update: 500
            });
          `}
        </Script>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=AW-18068336980"
          strategy="afterInteractive"
        />
        <Script id="gtag-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'AW-18068336980');${GA4_ID ? `
            gtag('config', '${GA4_ID}');` : ""}
          `}
        </Script>
      </body>
    </html>
  );
}
