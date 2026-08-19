/* ==========================================================================
   Toast Notification Component — SyncFlow Landing Page
   
   A simple, animated toast notification that appears at the bottom of the
   screen when triggered. Auto-dismisses after 4 seconds.
   
   Used by the CTA button to confirm the user's action since there's
   no real backend to handle signups.
   
   Props:
   - message: the text to display
   - isVisible: controls show/hide
   - onClose: callback to hide the toast
   ========================================================================== */

"use client";

import { useEffect } from "react";
import { CheckCircle, X } from "lucide-react";

interface ToastProps {
  message: string;
  isVisible: boolean;
  onClose: () => void;
}

export default function Toast({ message, isVisible, onClose }: ToastProps) {
  // Auto-dismiss the toast after 4 seconds
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(onClose, 4000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div
      className="
        fixed bottom-6 left-1/2 z-50 -translate-x-1/2
        flex items-center gap-3
        rounded-xl border border-green-200 dark:border-green-800
        bg-white dark:bg-slate-900
        px-5 py-3.5
        shadow-lg shadow-black/10 dark:shadow-black/30
        animate-[slideUp_0.3s_ease-out]
      "
      role="alert"
    >
      {/* Success icon */}
      <CheckCircle size={20} className="shrink-0 text-green-500" />

      {/* Toast message */}
      <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
        {message}
      </p>

      {/* Dismiss button */}
      <button
        onClick={onClose}
        className="
          ml-2 shrink-0 rounded-full p-1
          text-slate-400 hover:text-slate-600
          dark:text-slate-500 dark:hover:text-slate-300
        "
        aria-label="Dismiss notification"
      >
        <X size={14} />
      </button>
    </div>
  );
}
