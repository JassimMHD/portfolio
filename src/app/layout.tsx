import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mohamed Jassim | Full Stack Developer & AI Engineer",
  description:
    "Full Stack Developer and AI/ML enthusiast specializing in React, Next.js, Node.js, and building innovative digital solutions.",
  keywords: [
    "Full Stack Developer",
    "AI Engineer",
    "React",
    "Next.js",
    "Node.js",
    "Web Developer",
    "Mohamed Jassim",
  ],
  authors: [{ name: "Mohamed Jassim" }],
  openGraph: {
    title: "Mohamed Jassim | Full Stack Developer & AI Engineer",
    description:
      "Full Stack Developer and AI/ML enthusiast specializing in React, Next.js, Node.js, and building innovative digital solutions.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Jassim | Full Stack Developer & AI Engineer",
    description:
      "Full Stack Developer and AI/ML enthusiast specializing in React, Next.js, Node.js, and building innovative digital solutions.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
