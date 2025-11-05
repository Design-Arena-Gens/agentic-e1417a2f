import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans"
});

export const metadata: Metadata = {
  title: "Affiliate AI Studio",
  description:
    "Launch high-converting affiliate campaigns with AI-crafted scripts, hooks, and funnels tailored for Instagram Reels and YouTube Shorts.",
  icons: {
    icon: "/favicon.ico"
  },
  openGraph: {
    type: "website",
    title: "Affiliate AI Studio",
    description:
      "Launch high-converting affiliate campaigns with AI-crafted scripts, hooks, and funnels tailored for Instagram Reels and YouTube Shorts.",
    url: "https://agentic-e1417a2f.vercel.app",
    images: [
      {
        url: "https://agentic-e1417a2f.vercel.app/og-card.png",
        width: 1200,
        height: 630,
        alt: "Affiliate AI Studio"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Affiliate AI Studio",
    description:
      "Turn affiliate offers into viral-ready content with AI assistance — optimized for Instagram and YouTube growth.",
    images: ["https://agentic-e1417a2f.vercel.app/og-card.png"]
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-[#04040d] text-slate-100 antialiased">{children}</body>
    </html>
  );
}
