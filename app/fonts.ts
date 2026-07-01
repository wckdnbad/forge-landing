import { Bricolage_Grotesque, Manrope, JetBrains_Mono } from "next/font/google";

/**
 * Fonts loaded through next/font for zero layout shift and self-hosting.
 * Weight sets mirror the mockup's Google Fonts request exactly.
 */

// Display — variable font. Includes the full weight range plus the optical-size
// axis used by the mockup (original requests opsz 12..96). For variable fonts,
// `weight` is omitted (the full axis ships) and extra axes go in `axes`.
export const fontDisplay = Bricolage_Grotesque({
  subsets: ["latin"],
  axes: ["opsz"],
  variable: "--font-display",
  display: "swap",
});

export const fontBody = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});
