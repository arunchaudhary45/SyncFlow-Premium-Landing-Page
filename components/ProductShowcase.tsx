/* ==========================================================================
   Product Showcase — SyncFlow Landing Page
   
   Instead of a placeholder image, this builds a realistic "Mock Dashboard"
   entirely from Tailwind CSS. It shows what a standup update looks like
   inside SyncFlow, giving users an immediate feel for the product.
   
   Features a macOS-style window chrome (traffic light dots) and a realistic
   standup update entry with avatar, name, timestamp, and status items.
   
   Uses Framer Motion `whileInView` for a scroll-triggered fade-in animation.
   ========================================================================== */

"use client";

import { motion } from "framer-motion";

export default function ProductShowcase() {
  return (
    <section
      id="product-showcase"
      className="px-6 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-4xl">
        {/* Section header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            See it in action
          </h2>
          <p className="mt-3 text-lg text-slate-600 dark:text-slate-400">
            A daily standup that takes seconds, not half an hour.
          </p>
        </div>

        {/* Mock Dashboard Card — scroll-triggered animation */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* Outer card — mimics a macOS-style app window */}
          <div
            className="
              mx-auto max-w-2xl overflow-hidden rounded-2xl
              border border-slate-200 dark:border-slate-800
              bg-white dark:bg-slate-900
              shadow-xl shadow-slate-200/50 dark:shadow-black/30
            "
          >
            {/* Window chrome bar — traffic light dots + title */}
            <div
              className="
                flex items-center gap-2
                border-b border-slate-100 dark:border-slate-800
                bg-slate-50 dark:bg-slate-900/80
                px-4 py-3
              "
            >
              {/* macOS traffic light dots (red, yellow, green) */}
              <span className="h-3 w-3 rounded-full bg-red-400" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-yellow-400" aria-hidden="true" />
              <span className="h-3 w-3 rounded-full bg-green-400" aria-hidden="true" />
              <span className="ml-3 text-sm font-medium text-slate-500 dark:text-slate-400">
                SyncFlow — Today&apos;s Standup
              </span>
            </div>

            {/* Dashboard content area */}
            <div className="p-6">
              {/* Date header */}
              <div className="mb-5 flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Today&apos;s Updates
                </h3>
                <span className="text-xs text-slate-400 dark:text-slate-500">
                  August 19, 2026
                </span>
              </div>

              {/* Team member's standup entry */}
              <div
                className="
                  rounded-xl
                  border border-slate-100 dark:border-slate-800
                  bg-slate-50/50 dark:bg-slate-800/40
                  p-5
                "
              >
                {/* Author row — avatar, name, timestamp */}
                <div className="flex items-center gap-3">
                  {/* Avatar circle with initials */}
                  <div
                    className="
                      flex h-10 w-10 items-center justify-center
                      rounded-full
                      bg-gradient-to-br from-brand to-blue-400
                      text-sm font-bold text-white
                    "
                  >
                    JD
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Jane Doe</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      2 mins ago
                    </p>
                  </div>
                  {/* Online status indicator */}
                  <span
                    className="
                      ml-auto inline-flex items-center gap-1
                      rounded-full bg-green-50 dark:bg-green-950/40
                      px-2.5 py-0.5 text-xs font-medium
                      text-green-700 dark:text-green-400
                    "
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500" aria-hidden="true" />
                    Submitted
                  </span>
                </div>

                {/* Standup update items */}
                <ul className="mt-4 space-y-2.5 text-sm">
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 shrink-0" aria-hidden="true">✅</span>
                    <span className="text-slate-700 dark:text-slate-300">
                      Finished authentication flow — all edge cases handled
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 shrink-0" aria-hidden="true">🚧</span>
                    <span className="text-slate-700 dark:text-slate-300">
                      Starting API integration with the notification service
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-0.5 shrink-0" aria-hidden="true">🚫</span>
                    <span className="text-slate-700 dark:text-slate-300">
                      No blockers — everything is on track
                    </span>
                  </li>
                </ul>
              </div>

              {/* Progress bar — visual flair showing team completion */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                  <span>Team progress</span>
                  <span>3 of 5 submitted</span>
                </div>
                <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className="h-full w-3/5 rounded-full bg-gradient-to-r from-brand to-blue-400"
                    role="progressbar"
                    aria-valuenow={60}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
