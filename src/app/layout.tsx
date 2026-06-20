import type { Metadata } from "next";
import { Inter, Instrument_Serif, Chivo_Mono, Fira_Code } from "next/font/google";
import SmoothScroll from "@/components/motion/SmoothScroll";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument",
  weight: ["400"],
  style: ["normal", "italic"],
});

const chivo = Chivo_Mono({
  subsets: ["latin"],
  variable: "--font-chivo",
  weight: ["400", "500"],
});

const fira = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Troo — Run Your Restaurant Like You Own It",
  description:
    "The all-in-one POS and restaurant Operating System built for Africa — offline-ready, locally integrated, and designed for the way you actually work.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrument.variable} ${chivo.variable} ${fira.variable} antialiased`}
    >
      <body className="bg-white text-text-headings font-sans">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
