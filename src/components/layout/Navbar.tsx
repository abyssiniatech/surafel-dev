"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const links = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "stack", label: "Technology" },
  { id: "projects", label: "Selected Work" },
  { id: "experience", label: "Journey" },
  { id: "certifications", label: "Credentials" },
  { id: "writings", label: "Notes" },
  { id: "contact", label: "Contact" },
];
const mobileLinks = [
  { id: "home", label: "Home" },
  ...links,
  { id: "story", label: "In Focus" },
];
const sectionIds = mobileLinks.map((link) => link.id);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(sectionIds);
  const reduceMotion = useReducedMotion();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-900/5 bg-[#fbfaf7]/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#07111f]/90">
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Primary navigation">
        <a href="#home" className="flex items-center gap-3 font-mono text-sm font-bold text-slate-950 dark:text-white">
          <span className="grid size-9 place-items-center rounded-lg bg-gradient-to-br from-blue-600 to-emerald-500 text-sm text-white shadow-lg shadow-blue-600/20">SM</span>
          <span className="hidden sm:inline">surafel.dev</span>
        </a>

        <div className="hidden items-center gap-0.5 lg:flex">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? "location" : undefined}
              className={`rounded-full px-2 py-2 text-[11px] font-medium transition xl:px-2.5 xl:text-xs ${
                active === link.id
                  ? "bg-blue-500/10 text-blue-700 dark:text-blue-300"
                  : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            className="grid size-10 place-items-center rounded-full border border-slate-300/70 text-slate-700 lg:hidden dark:border-white/10 dark:text-slate-200"
            aria-expanded={open}
            aria-controls="mobile-primary-navigation"
            aria-label="Toggle navigation"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <div id="mobile-primary-navigation" className="lg:hidden">
        <AnimatePresence>
          {open ? (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={reduceMotion ? undefined : { opacity: 0, height: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="overflow-hidden border-t border-slate-200 bg-white px-5 py-4 dark:border-white/10 dark:bg-slate-950"
            >
              {mobileLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === link.id ? "location" : undefined}
                  className="block rounded-lg px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/5"
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
