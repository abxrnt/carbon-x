import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const headingFont = Fraunces({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["600", "700"],
});

const bodyFont = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://carbon-x.app"),
  title: "Carbon-X | Incentivized Climate Action",
  description:
    "Carbon-X turns sustainable habits into measurable rewards with X-Coins, leaderboards, and verified impact.",
  openGraph: {
    title: "Carbon-X | Incentivized Climate Action",
    description:
      "A professional landing experience for Carbon-X, the gamified sustainability platform built to reward real-world carbon reduction.",
    url: "https://carbon-x.app",
    siteName: "Carbon-X",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Carbon-X | Incentivized Climate Action",
    description:
      "Log sustainable actions, earn X-Coins, climb the leaderboard, and make sustainability financially viable.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${headingFont.variable} ${bodyFont.variable}`}>
        {children}
      </body>
    </html>
  );
}
