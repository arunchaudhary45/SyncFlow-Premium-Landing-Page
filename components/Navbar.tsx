/* ==========================================================================
   Navbar Component — SyncFlow Landing Page
   
   A sticky top navigation bar with:
   - "SyncFlow" text logo with a branded gradient dot
   - Dark mode toggle button (Sun/Moon icons)
   
   Client component because it reads/writes to localStorage and toggles
   the `.dark` class on the <html> element.
   ========================================================================== */

"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export default function Navbar() {
  // Track whether dark mode is active
  // Initialize as `false`; actual preference is loaded in useEffect to avoid
  // hydration mismatch (server doesn't know localStorage value)
  const [isDark, setIsDark] = useState(false);

  // On mount, read the saved theme preference from localStorage.
  // If none exists, respect the user's OS-level preference.
  useEffect(() => {
    const saved = localStorage.getItem("syncflow-theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldBeDark = saved === "dark" || (!saved && prefersDark);

    setIsDark(shouldBeDark);
    document.documentElement.classList.toggle("dark", shouldBeDark);
  }, []);

  // Toggle dark mode: flip the state, update the DOM class, persist to localStorage
  const toggleDarkMode = () => {
    const newValue = !isDark;
    setIsDark(newValue);
    document.documentElement.classList.toggle("dark", newValue);
    localStorage.setItem("syncflow-theme", newValue ? "dark" : "light");
  };

  return (
    <nav
      className="
        sticky top-0 z-50
        border-b border-slate-200 dark:border-slate-800
        bg-white/80 dark:bg-slate-950/80
        backdrop-blur-md
      "
      aria-label="Main navigation"
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        {/* Logo — "SyncFlow" with a small blue gradient dot as a brand mark */}
        <a href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
          {/* Gradient dot — serves as a minimal brand icon */}
          <span
            className="
              inline-block h-3 w-3 rounded-full
              bg-gradient-to-br from-brand to-blue-400
            "
            aria-hidden="true"
          />
          SyncFlow
        </a>

        {/* Dark mode toggle button */}
        <button
          onClick={toggleDarkMode}
          className="
            rounded-full p-2
            text-slate-600 dark:text-slate-400
            hover:bg-slate-100 dark:hover:bg-slate-800
            focus:outline-none focus:ring-2 focus:ring-brand focus:ring-offset-2
            dark:focus:ring-offset-slate-950
          "
          aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {/* Show Moon icon in light mode (click to go dark), Sun in dark mode */}
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </nav>
  );
}
