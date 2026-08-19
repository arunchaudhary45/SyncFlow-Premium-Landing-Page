/* ==========================================================================
   Hero Section — SyncFlow Landing Page
   
   The primary above-the-fold content. Contains:
   - A "v1.0 is now live" badge
   - Main headline with blue accent text
   - Subheadline explaining the value proposition
   - Two CTAs: primary (solid) and secondary (outline)
   
   Uses Framer Motion for a single, restrained fade-in + slide-up animation
   on initial page load.
   
   Interactive behavior:
   - "Start free 14-day trial" → shows a toast notification (no real backend)
   - "See how it works" → smooth-scrolls to the product showcase section
   ========================================================================== */

"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import Toast from "@/components/Toast";

export default function Hero() {
  // Controls the visibility of the signup confirmation toast
  const [showToast, setShowToast] = useState(false);

  // Handle primary CTA click — show a confirmation toast
  const handleTrialClick = () => {
    setShowToast(true);
  };

  // Handle secondary CTA click — smooth scroll to the product showcase
  const handleScrollToShowcase = () => {
    const target = document.getElementById("product-showcase");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Memoized close handler for the toast (prevents unnecessary re-renders)
  const handleCloseToast = useCallback(() => {
    setShowToast(false);
  }, []);

  return (
    <section className="relative px-6 pt-20 pb-24 sm:pt-28 sm:pb-32">
      {/* Subtle gradient background glow — positioned behind content */}
      <div
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-gradient-to-b from-blue-50/60 via-transparent to-transparent
          dark:from-blue-950/20 dark:via-transparent dark:to-transparent
        "
        aria-hidden="true"
      />

      {/* Content container — centered, max-width constrained */}
      <motion.div
        className="mx-auto max-w-3xl text-center"
        // Fade in from below on page load — the ONE meaningful animation
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Version badge — subtle pill showing product maturity */}
        <span
          className="
            mb-6 inline-block rounded-full
            bg-blue-50 dark:bg-blue-950/50
            px-4 py-1.5 text-sm font-medium
            text-brand dark:text-blue-400
            ring-1 ring-blue-200/60 dark:ring-blue-800/40
          "
        >
          v1.0 is now live
        </span>

        {/* Main headline — "standup meetings" highlighted in brand blue */}
        <h1
          className="
            mt-4 text-4xl font-extrabold leading-tight tracking-tight
            sm:text-5xl lg:text-6xl
          "
        >
          Stop wasting 30 minutes
          <br className="hidden sm:block" />
          {" "}a day in{" "}
          <span className="text-brand dark:text-blue-400">
            standup meetings.
          </span>
        </h1>

        {/* Subheadline — explains the product value in one clear paragraph */}
        <p
          className="
            mx-auto mt-6 max-w-2xl text-lg leading-relaxed
            text-slate-600 dark:text-slate-400
          "
        >
          SyncFlow replaces chaotic video calls with simple, asynchronous daily
          updates. Know what your team is doing, without interrupting their flow.
        </p>

        {/* CTA buttons — primary solid blue + secondary ghost/outline */}
        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          {/* Primary CTA — shows a confirmation toast on click */}
          <button
            onClick={handleTrialClick}
            id="primary-cta"
            className="
              group inline-flex items-center gap-2
              rounded-xl bg-brand px-6 py-3.5
              text-base font-semibold text-white
              shadow-lg shadow-brand/25
              hover:bg-brand-light
              cursor-pointer
              focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2
              dark:focus:ring-offset-slate-950
            "
          >
            Start free 14-day trial
            {/* Arrow animates slightly right on hover via group-hover */}
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </button>

          {/* Secondary CTA — smooth-scrolls to the product showcase */}
          <button
            onClick={handleScrollToShowcase}
            className="
              inline-flex items-center gap-2
              rounded-xl px-6 py-3.5
              text-base font-semibold
              text-slate-700 dark:text-slate-300
              ring-1 ring-slate-300 dark:ring-slate-700
              hover:bg-slate-50 dark:hover:bg-slate-900
              cursor-pointer
              focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2
              dark:focus:ring-offset-slate-950
            "
          >
            <Play size={16} />
            See how it works
          </button>
        </div>
      </motion.div>

      {/* Toast notification — appears when user clicks the trial CTA */}
      <Toast
        message="🎉 You're on the list! We'll reach out when your trial is ready."
        isVisible={showToast}
        onClose={handleCloseToast}
      />
    </section>
  );
}
