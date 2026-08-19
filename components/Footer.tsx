/* ==========================================================================
   Footer Component — SyncFlow Landing Page
   
   A clean, minimal footer with:
   - Copyright notice with current year
   - Navigation links (Privacy, Terms, GitHub)
   - Subtle top border for visual separation
   
   Footer links show a toast notification since these pages don't exist
   yet on this fictional product's landing page.
   ========================================================================== */

"use client";

import { useState, useCallback } from "react";
import Toast from "@/components/Toast";

export default function Footer() {
  // Controls the toast notification for footer link clicks
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  // Show a toast when a footer link is clicked (no real pages to navigate to)
  const handleLinkClick = (linkName: string) => {
    setToastMessage(`${linkName} page coming soon — we're still building!`);
    setShowToast(true);
  };

  const handleCloseToast = useCallback(() => {
    setShowToast(false);
  }, []);

  return (
    <footer
      className="
        mt-auto
        border-t border-slate-200 dark:border-slate-800
        bg-slate-50 dark:bg-slate-900/50
      "
    >
      <div
        className="
          mx-auto flex max-w-6xl flex-col items-center justify-between
          gap-4 px-6 py-8 sm:flex-row
        "
      >
        {/* Copyright notice */}
        <p className="text-sm text-slate-500 dark:text-slate-400">
          &copy; {new Date().getFullYear()} SyncFlow. All rights reserved.
        </p>

        {/* Footer links — show toast since pages don't exist yet */}
        <nav className="flex gap-6" aria-label="Footer navigation">
          <button
            onClick={() => handleLinkClick("Privacy Policy")}
            className="
              text-sm text-slate-500 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-slate-100
              cursor-pointer
            "
          >
            Privacy
          </button>
          <button
            onClick={() => handleLinkClick("Terms of Service")}
            className="
              text-sm text-slate-500 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-slate-100
              cursor-pointer
            "
          >
            Terms
          </button>
          <button
            onClick={() => handleLinkClick("GitHub repository")}
            className="
              text-sm text-slate-500 dark:text-slate-400
              hover:text-slate-900 dark:hover:text-slate-100
              cursor-pointer
            "
          >
            GitHub
          </button>
        </nav>
      </div>

      {/* Toast notification for footer link clicks */}
      <Toast
        message={toastMessage}
        isVisible={showToast}
        onClose={handleCloseToast}
      />
    </footer>
  );
}
