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
      <body className="min-h-full bg-[#0e0e0f] text-[#e3e2e3] font-sans selection:bg-[#8ff5ff] selection:text-[#005d63] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
