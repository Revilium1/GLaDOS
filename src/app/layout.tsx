import type { Metadata } from "next";
import {
  Barlow,
  Barlow_Condensed,
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Oswald,
  Special_Elite,
  Tangerine,
} from "next/font/google";
import "./globals.css";

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const barlowCond = Barlow_Condensed({
  variable: "--font-barlow-cond",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const tangerine = Tangerine({
  variable: "--font-tangerine",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const elite = Special_Elite({
  variable: "--font-elite",
  subsets: ["latin"],
  weight: "400",
});

const plex = IBM_Plex_Mono({
  variable: "--font-plex",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "GLaDOS — Enrichment Center OS",
  description:
    "Unofficial fan homage: a GLaDOS-first Aperture-inspired operating system. Not affiliated with Valve.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-era="modern"
      data-motion="full"
      data-wheatley="off"
      className={`${barlow.variable} ${barlowCond.variable} ${cormorant.variable} ${tangerine.variable} ${oswald.variable} ${elite.variable} ${plex.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
