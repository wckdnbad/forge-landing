import type { Metadata, Viewport } from "next";
import { fontDisplay, fontBody, fontMono } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://forge.app"),
  title: "FORGE — Where strength is built.",
  description:
    "AI-built plans for beginners. Sharp tracking for trainers. A stage for creators. One app. Built in Accra, Ghana.",
  keywords: [
    "fitness app",
    "AI coach",
    "workout tracker",
    "progressive overload",
    "strength training",
    "Ghana fitness",
  ],
  authors: [{ name: "FORGE" }],
  openGraph: {
    type: "website",
    title: "FORGE — Where strength is built.",
    description:
      "AI-built plans for beginners. Sharp tracking for trainers. A stage for creators. One app.",
    siteName: "FORGE",
    images: [
      {
        // Placeholder — replace public/og-image.png with the real asset.
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "FORGE — Where strength is built.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FORGE — Where strength is built.",
    description:
      "AI-built plans for beginners. Sharp tracking for trainers. A stage for creators. One app.",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0a",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
