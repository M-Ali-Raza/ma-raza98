"use client";

import { useEffect, useState } from "react";
import { isDark, setTheme } from "@/lib/theme";

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);

  useEffect(() => {
  const sync = () => setDark(isDark());
  sync();
  window.addEventListener("themechange", sync);
  return () => window.removeEventListener("themechange", sync);
}, []);

function toggle() {
  setTheme(!dark);
}

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="rounded-full border border-neutral-200 px-3 py-1.5 text-sm transition hover:bg-neutral-100 dark:border-neutral-800 dark:hover:bg-neutral-900"
    >
      {dark ? "☀️" : "🌙"}
    </button>
  );
}