"use client";

import { useCallback, useState } from "react";

export type Theme = "dark" | "light";

// The <html> tag is stamped with the real saved theme by an inline script in
// the document head before hydration (see layout.tsx). Reading it back here —
// rather than guessing "dark" — keeps the first client render in sync with
// what the user actually saved last time, with no extra re-render.
function readInitialTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  const attr = document.documentElement.getAttribute("data-theme");
  return attr === "light" ? "light" : "dark";
}

/**
 * Reads/writes the `data-theme` attribute on <html> and mirrors it to
 * localStorage, matching resume.html's getTheme/setTheme/toggleTheme.
 */
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(readInitialTheme);

  const setTheme = useCallback((next: Theme) => {
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  return { theme, setTheme, toggleTheme };
}
