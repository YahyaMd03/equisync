import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "EquiSynth | High-Frequency Equity Execution",
  description:
    "The world's first natural language interface for institutional equity workflows. Execute trades, manage risk, and automate your portfolio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${manrope.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-dvh bg-eq-surface text-eq-secondary font-sans selection:bg-eq-primary selection:text-eq-on-primary overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
