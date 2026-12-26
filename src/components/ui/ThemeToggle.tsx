"use client";

import { Moon, Sun } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useSyncExternalStore } from "react";

function subscribeToTheme(onChange: () => void) {
  document.addEventListener("portfolio-theme-change", onChange);
  return () => document.removeEventListener("portfolio-theme-change", onChange);
}

function getThemeSnapshot() {
  return document.documentElement.classList.contains("dark");
}

function getServerThemeSnapshot() {
  return true;
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const stored = window.localStorage.getItem("portfolio-theme");
    const useDark = stored ? stored === "dark" : true;
    document.documentElement.classList.toggle("dark", useDark);
    document.dispatchEvent(new Event("portfolio-theme-change"));
  }, []);

  function toggleTheme() {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("portfolio-theme", next ? "dark" : "light");
    document.dispatchEvent(new Event("portfolio-theme-change"));
  }

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileHover={reduceMotion ? undefined : { y: -2 }}
      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className="grid size-10 place-items-center rounded-full border border-slate-300/70 bg-white/80 text-slate-700 transition hover:border-cyan-400 hover:text-cyan-600 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200"
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </motion.button>
  );
}
