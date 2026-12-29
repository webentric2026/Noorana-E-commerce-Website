import { Cormorant_Garamond, DM_Sans } from "next/font/google";

/** Display typeface — Cormorant Garamond (design.md §2.2). */
export const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant-garamond",
});

/** Interface typeface — DM Sans (design.md §2.2). */
export const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-dm-sans",
});
