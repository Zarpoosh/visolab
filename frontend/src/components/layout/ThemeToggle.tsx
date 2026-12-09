"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Sun, Moon } from 'lucide-react';

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const dark = resolvedTheme === "dark";
  return (
    <button
      aria-label="Toggle theme"
      className="btn-ghost !px-3 "
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      {mounted ? (
        dark ? (
          <Sun size={20} strokeWidth={1.8} className="text-white border-white" />
        ) : (
          <Moon
            size={20}
            strokeWidth={1.8}
            className="text-slate-600 dark:text-slate-200"
          />
        )
      ) : (
        <Sun  size={20} />
      )}
    </button>
  );
}
