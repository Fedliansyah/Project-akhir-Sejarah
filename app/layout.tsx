import "./globals.css";
import { Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import type { Metadata } from "next";

const newsreader = Newsreader({ 
  subsets: ["latin"], 
  variable: "--font-headline",
  weight: ["400", "700"],
  style: ["italic", "normal"]
});

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"], 
  variable: "--font-body" 
});

export const metadata: Metadata = {
  title: "The Living Archive | Cut Nyak Dien & Teuku Umar",
  description: "Arsip interaktif perjuangan pahlawan Tanah Rencong.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="scroll-smooth">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" />
      </head>
      <body className={`${newsreader.variable} ${jakarta.variable} font-body bg-surface text-on-surface`}>
        {children}
      </body>
    </html>
  );
}