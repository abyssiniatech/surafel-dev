"use client";

import { ArrowDown, BriefcaseBusiness, Download, MapPin, MessageCircle } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { profile } from "@/data/portfolio";
import { motion, useReducedMotion } from "framer-motion";

export function Hero() {
  const [imageError, setImageError] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" className="relative min-h-screen overflow-hidden pt-18">
      <div className="hero-grid absolute inset-0 opacity-60" />
      <div className="absolute left-[8%] top-32 size-72 rounded-full bg-blue-400/12 blur-[100px]" />
      <div className="absolute bottom-20 right-[5%] size-96 rounded-full bg-emerald-400/10 blur-[120px]" />

      <div className="relative mx-auto grid min-h-[calc(100vh-4.5rem)] max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_.85fr]">
        <div>
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 18 }}
            className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/5 px-3 py-1.5 font-mono text-xs text-blue-700 dark:text-blue-300"
          >
            <span className="size-2 animate-pulse rounded-full bg-emerald-500" />
            {profile.availability}
          </motion.div>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 120, damping: 18, delay: 0.05 }}
            className="mt-7 font-mono text-sm font-semibold uppercase tracking-[0.22em] text-blue-700 dark:text-blue-300"
          >
            Hello, I&apos;m
          </motion.p>
          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 105, damping: 18, delay: 0.08 }}
            className="mt-3 max-w-4xl text-5xl font-black leading-[0.98] tracking-tight text-slate-950 sm:text-6xl lg:text-7xl dark:text-white"
          >
            {profile.name}
          </motion.h1>
          <h2 className="mt-5 text-xl font-semibold text-blue-700 sm:text-2xl dark:text-blue-300">
            {profile.headline}
          </h2>
          <p className="mt-3 max-w-xl text-base text-slate-600 sm:text-lg dark:text-slate-300">
            {profile.roleLine}
          </p>

          <div className="mt-6 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <MapPin size={16} className="text-cyan-500" />
            {profile.location}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="primary-button">
              Explore my work
              <ArrowDown size={17} />
            </a>
            <a
              href={profile.cvPath}
              download
              className="secondary-button"
            >
              <Download size={17} />
              Download CV
            </a>
          </div>

          <div className="mt-8 flex items-center gap-3">
            <a className="social-link" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <BriefcaseBusiness size={18} />
            </a>
            <a className="social-link" href={profile.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <MessageCircle size={18} />
            </a>
          </div>
        </div>

        <div className="mx-auto w-full max-w-md lg:justify-self-end">
          <div className="relative rounded-[2rem] border border-slate-300/70 bg-gradient-to-br from-white to-blue-50/70 p-3 shadow-2xl shadow-blue-950/10 dark:border-white/10 dark:from-slate-900 dark:to-slate-950 dark:shadow-blue-950/40">
            <div className="absolute -inset-px -z-10 rounded-[2rem] bg-gradient-to-br from-blue-500/25 via-transparent to-emerald-400/20 blur-xl" />
            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-blue-100 via-slate-50 to-emerald-100 dark:from-blue-950 dark:via-slate-900 dark:to-emerald-950">
              {!imageError ? (
                <Image
                  src={profile.photoPath}
                  alt="Surafel Mengist Berehun"
                  fill
                  sizes="(max-width: 1024px) 80vw, 40vw"
                  className="object-cover"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="grid h-full place-items-center">
                  <div className="grid size-44 place-items-center rounded-full border-4 border-white/70 bg-gradient-to-br from-blue-600 to-emerald-500 text-5xl font-black text-white shadow-2xl shadow-blue-600/30">
                    {profile.initials}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
