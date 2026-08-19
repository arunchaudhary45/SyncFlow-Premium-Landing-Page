/* ==========================================================================
   Konami Code Easter Egg — SyncFlow Landing Page
   
   Listens for the classic Konami Code sequence:
   ↑ ↑ ↓ ↓ ← → ← → B A
   
   When triggered:
   1. Changes the primary CTA button color to "hacker green" (#00ff00)
   2. Logs a fun message to the browser console
   
   Implementation:
   - Uses a `useEffect` hook to attach a keydown listener on mount
   - Tracks the user's key sequence in a ref (persists across renders
     without causing re-renders)
   - Compares the current sequence against the Konami pattern on each keypress
   - Cleans up the listener on component unmount
   
   This component renders nothing visible — it's purely a behavior hook.
   ========================================================================== */

"use client";

import { useEffect, useRef } from "react";

// The classic Konami Code key sequence
const KONAMI_SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "KeyB",
  "KeyA",
];

export default function KonamiEasterEgg() {
  // useRef to track keypress progress without triggering re-renders
  const inputRef = useRef<string[]>([]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Append the pressed key's code to our tracking array
      inputRef.current.push(event.code);

      // Only keep the last N keys (where N = Konami sequence length)
      // This creates a sliding window that resets naturally as the user types
      if (inputRef.current.length > KONAMI_SEQUENCE.length) {
        inputRef.current.shift();
      }

      // Check if the current sequence matches the Konami Code
      const isMatch = inputRef.current.every(
        (code, index) => code === KONAMI_SEQUENCE[index]
      );

      if (isMatch && inputRef.current.length === KONAMI_SEQUENCE.length) {
        // 🎮 Easter egg activated!
        activateEasterEgg();
        // Reset the sequence so it can be triggered again
        inputRef.current = [];
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    // Cleanup: remove the listener when the component unmounts
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return null; // This component renders nothing — it's purely behavioral
}

/**
 * Activates the Konami Code easter egg:
 * - Finds the primary CTA button by its ID
 * - Overrides its background to hacker green (#00ff00)
 * - Adds a pulsing text-shadow glow effect
 * - Logs a fun message to the console
 */
function activateEasterEgg() {
  const ctaButton = document.getElementById("primary-cta");

  if (ctaButton) {
    // Override the button's styling to "hacker green"
    ctaButton.style.backgroundColor = "#00ff00";
    ctaButton.style.color = "#000000";
    ctaButton.style.boxShadow = "0 0 20px rgba(0, 255, 0, 0.5)";
  }

  // Log a fun message — only visible in DevTools console
  console.log(
    "%c🎮 KONAMI CODE ACTIVATED! You found the easter egg. You're clearly a person of culture.",
    "color: #00ff00; font-size: 16px; font-weight: bold; background: #000; padding: 8px 12px; border-radius: 4px;"
  );
}
