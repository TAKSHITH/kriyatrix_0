"use client";

import { useLayoutEffect } from "react";
import { Moon, Sun } from "lucide-react";

import { THEME_STORAGE_KEY } from "@/lib/theme";

function prefersDark() {
  const saved = localStorage.getItem(THEME_STORAGE_KEY);
  return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
}

/**
 * Switches between light and dark. The icons swap with CSS (`dark:` classes),
 * so server and client markup are identical and there is no hydration mismatch.
 */
export function ThemeToggle() {
  // In development, React's Strict Mode remount resets <html> attributes; re-apply the theme.
  // Also follow the OS setting live until the visitor makes an explicit choice.
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", prefersDark());
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (!localStorage.getItem(THEME_STORAGE_KEY)) {
        document.documentElement.classList.toggle("dark", media.matches);
      }
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  function toggle() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light");
    } catch {
      // Storage can be unavailable (private mode); the theme still applies for this page view.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className="flex size-9 items-center justify-center rounded-md border border-nav-border text-nav-foreground transition-all duration-200 hover:bg-nav-hover hover:text-nav-strong"
    >
      <Moon className="size-4 dark:hidden" aria-hidden="true" />
      <Sun className="hidden size-4 dark:block" aria-hidden="true" />
    </button>
  );
}
