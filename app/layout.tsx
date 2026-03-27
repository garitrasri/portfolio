import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aritra Ghosh — Stibo MDM Developer",
  description:
    "Portfolio of Aritra Ghosh, a results-driven Stibo MDM Developer with expertise in data management, application support, and technical development.",
  openGraph: {
    title: "Aritra Ghosh — Stibo MDM Developer",
    description: "Portfolio of Aritra Ghosh, Stibo MDM Developer",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
