// The home page's palette and type (components/landing/LandingV2.jsx, Nov
// 2026), shared by every page drawn in the same style.
import { Lexend } from "next/font/google";

export const INK = "#11002e";
export const LIME = "#CCFF00";
export const PAGE = "#FAFAF5";
export const SOFT = "#2A1F40";
export const MUTED = "#3B2E52";
export const LINE = "#E7E4EE";
export const LILAC = "#93A5F0";
export const MINT = "#84E8A6";

export const lexend = Lexend({ subsets: ["latin"], display: "swap", variable: "--font-lexend" });
export const FONT = "var(--font-lexend), 'Lexend', sans-serif";
export const MONO = "var(--font-jetbrains), 'JetBrains Mono', monospace";
