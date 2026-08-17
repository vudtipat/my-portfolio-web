"use client";

import { useTheme } from "@/hooks/useTheme";

export default function ThemeToggle({ id }: { id: string }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <button
      id={id}
      className="theme-toggle"
      aria-label="Toggle theme"
      onClick={toggleTheme}
    >
      <div className="toggle-thumb">
        {/* Real theme is only known once the client reads data-theme /
            localStorage, so this can legitimately differ from the server's
            "dark" guess on first paint. */}
        <span suppressHydrationWarning>{theme === "light" ? "☀️" : "🌙"}</span>
      </div>
    </button>
  );
}
