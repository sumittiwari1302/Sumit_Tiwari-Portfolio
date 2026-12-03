import type { Metadata } from "next";
import { DM_Sans, Instrument_Serif, Caveat } from "next/font/google";
import "./globals.css";
import { AdminProvider } from "@/context/AdminContext";

const dmSans = DM_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const caveat = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: ["500", "600"],
});

export const metadata: Metadata = {
  title: "Sumit Tiwari — AI Systems & Full-Stack Engineer",
  description:
    "Personal portfolio of Sumit Tiwari. Building clinical AI systems, full-stack web products, and interactive web experiences from Pune, India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${instrumentSerif.variable} ${caveat.variable}`}
    >
      <body className="antialiased">
        <AdminProvider>{children}</AdminProvider>
      </body>
    </html>
  );
}
