/* ==========================================================================
   Root Layout — SyncFlow Landing Page
   
   This is the top-level server component that wraps every page.
   Responsibilities:
   - Loads the Inter font from Google Fonts
   - Sets up <html> with dark mode class support and overflow-x-hidden
   - Provides SEO metadata (title, description, Open Graph)
   ========================================================================== */

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

// Load Inter font with Latin subset — variable font for optimal performance
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

// SEO metadata for the landing page
export const metadata: Metadata = {
  title: "SyncFlow — Async Daily Standups for Modern Teams",
  description:
    "Replace chaotic standup meetings with simple, asynchronous daily updates. Know what your team is doing without interrupting their flow.",
  openGraph: {
    title: "SyncFlow — Async Daily Standups for Modern Teams",
    description:
      "Replace chaotic standup meetings with simple, asynchronous daily updates.",
    type: "website",
  },
};

/**
 * RootLayout
 * 
 * The outermost layout component. Sets up:
 * - `overflow-x-hidden` on both <html> and <body> to prevent horizontal scroll
 * - Dark mode base classes (bg-white / dark:bg-slate-950)
 * - Antialiased text rendering
 * - Full-height flex column layout
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased overflow-x-hidden`}
      // suppressHydrationWarning prevents React warning when JS toggles
      // the `dark` class on <html> after server render
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col overflow-x-hidden bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
