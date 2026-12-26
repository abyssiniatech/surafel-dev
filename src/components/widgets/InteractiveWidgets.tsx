"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Clock3,
  GraduationCap,
  Globe2,
  Languages,
  Mic2,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { currentStatus, education, profile } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

const greetings = [
  { language: "Amharic", greeting: "ሰላም", locale: "am-ET" },
  { language: "English", greeting: "Hello", locale: "en-US" },
  { language: "German", greeting: "Hallo", locale: "de-DE" },
] as const;

const degrees = education.slice(0, 2);

function PronunciationCard() {
  const [greetingIndex, setGreetingIndex] = useState(1);
  const [speaking, setSpeaking] = useState(false);
  const [speechMessage, setSpeechMessage] = useState("");
  const reduceMotion = useReducedMotion();
  const greeting = greetings[greetingIndex];

  useEffect(() => {
    return () => {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    };
  }, []);

  function speakName() {
    if (!("speechSynthesis" in window)) {
      setSpeechMessage("Speech playback is not supported in this browser.");
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance("Su-ra-fel Men-gist");
    utterance.lang = greeting.locale;
    utterance.rate = 0.82;
    utterance.onstart = () => {
      setSpeaking(true);
      setSpeechMessage("");
    };
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => {
      setSpeaking(false);
      setSpeechMessage("Your browser could not play the pronunciation.");
    };
    window.speechSynthesis.speak(utterance);
  }

  return (
    <article className="widget-card min-h-64">
      <div className="widget-icon"><Languages size={19} /></div>
      <p className="widget-label">Say hello</p>
      <div className="mt-3 flex items-center justify-between gap-3">
        <div>
          <h3 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            {greeting.greeting}
          </h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {profile.name}
          </p>
        </div>
        <motion.button
          type="button"
          onClick={speakName}
          whileHover={reduceMotion ? undefined : { y: -2 }}
          whileTap={reduceMotion ? undefined : { scale: 0.96 }}
          className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/5 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-500/10 focus-visible:outline-none dark:text-blue-300"
          aria-label="Listen to the pronunciation of my name"
        >
          <Mic2 size={15} />
          Listen
        </motion.button>
      </div>
      <div className="mt-3 flex min-h-7 items-center gap-3">
        <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
          Su-ra-fel Men-gist
        </span>
        <div className="flex h-5 items-center gap-0.5" aria-hidden="true">
          {[0, 1, 2, 3, 4].map((bar) => (
            <motion.span
              key={bar}
              className="w-1 rounded-full bg-emerald-500"
              animate={
                speaking
                  ? { height: [5, 18, 8, 15, 5] }
                  : { height: 4 }
              }
              transition={
                speaking
                  ? { duration: 0.7, repeat: Infinity, delay: bar * 0.08 }
                  : { duration: reduceMotion ? 0 : 0.2 }
              }
            />
          ))}
        </div>
      </div>
      <div className="mt-4 flex gap-2" role="group" aria-label="Choose a greeting language">
        {greetings.map((item, index) => (
          <button
            key={item.language}
            type="button"
            onClick={() => {
              setGreetingIndex(index);
              setSpeechMessage("");
            }}
            aria-pressed={greetingIndex === index}
            className={`rounded-full px-3 py-1.5 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
              greetingIndex === index
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-950"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-white/5 dark:text-slate-300 dark:hover:bg-white/10"
            }`}
          >
            {item.language}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{speechMessage}</p>
    </article>
  );
}

function DegreeCard() {
  const [activeDegree, setActiveDegree] = useState(0);
  const reduceMotion = useReducedMotion();
  const degree = degrees[activeDegree];

  return (
    <article className="widget-card min-h-64">
      <div className="flex items-start justify-between">
        <div>
          <div className="widget-icon"><GraduationCap size={19} /></div>
          <p className="widget-label">My two degrees</p>
        </div>
        <div className="flex rounded-full bg-slate-100 p-1 dark:bg-white/5" role="tablist" aria-label="Select degree">
          {degrees.map((item, index) => (
            <button
              key={item.degree}
              type="button"
              role="tab"
              aria-selected={activeDegree === index}
              onClick={() => setActiveDegree(index)}
              className={`relative rounded-full px-3 py-1.5 text-[11px] font-semibold transition ${
                activeDegree === index
                  ? "text-white dark:text-slate-950"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              {activeDegree === index ? (
                <motion.span
                  layoutId="degree-toggle"
                  className="absolute inset-0 rounded-full bg-blue-600 dark:bg-blue-300"
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                />
              ) : null}
              <span className="relative z-10">{index === 0 ? "Computer Science" : "Sport Science"}</span>
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={degree.degree}
          role="tabpanel"
          initial={reduceMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className="mt-4"
        >
          <h3 className="text-lg font-bold text-slate-950 dark:text-white">{degree.degree}</h3>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{degree.institution} · {degree.period}</p>
          <div className="mt-3 flex items-center gap-2">
            <span className="rounded-lg bg-blue-500/10 px-2.5 py-1 font-mono text-sm font-bold text-blue-700 dark:text-blue-300">
              GPA {degree.gpa}
            </span>
            <span className="text-xs text-slate-500">English instruction</span>
          </div>
          <p className="mt-3 text-xs leading-5 text-slate-600 dark:text-slate-400">
            <span className="font-semibold text-slate-800 dark:text-slate-200">Focus:</span> {degree.focus}
          </p>
        </motion.div>
      </AnimatePresence>
    </article>
  );
}

function FitnessWidget() {
  const [height, setHeight] = useState(175);
  const [weight, setWeight] = useState(72);
  const bmi = useMemo(() => weight / ((height / 100) ** 2), [height, weight]);
  const zone = bmi < 18.5
    ? { label: "Below reference range", color: "text-amber-600 dark:text-amber-300", bar: "bg-amber-500" }
    : bmi < 25
      ? { label: "Reference range", color: "text-emerald-700 dark:text-emerald-300", bar: "bg-emerald-500" }
      : bmi < 30
        ? { label: "Above reference range", color: "text-orange-600 dark:text-orange-300", bar: "bg-orange-500" }
        : { label: "High reference range", color: "text-rose-600 dark:text-rose-300", bar: "bg-rose-500" };
  const markerPosition = Math.max(0, Math.min(100, ((bmi - 12) / 28) * 100));

  return (
    <article className="widget-card min-h-64">
      <div className="flex items-start justify-between">
        <div>
          <div className="widget-icon"><Activity size={19} /></div>
          <p className="widget-label">Sport Science: BMI</p>
        </div>
        <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-700 dark:text-emerald-300">
          BMI explorer
        </span>
      </div>
      <div className="mt-3 flex items-end gap-2">
        <motion.p key={bmi.toFixed(1)} initial={{ opacity: 0.4, y: 4 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-black tabular-nums text-slate-950 dark:text-white">
          {bmi.toFixed(1)}
        </motion.p>
        <p className={`pb-1 text-xs font-semibold ${zone.color}`}>{zone.label}</p>
      </div>
      <div className="relative mt-3 h-2 rounded-full bg-gradient-to-r from-amber-400 via-emerald-500 via-50% to-rose-500">
        <motion.span
          className={`absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white shadow ${zone.bar}`}
          animate={{ left: `${markerPosition}%` }}
          transition={{ type: "spring", stiffness: 180, damping: 22 }}
        />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4">
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
          Height <output className="float-right font-mono text-slate-900 dark:text-white">{height} cm</output>
          <input
            type="range"
            min="140"
            max="210"
            value={height}
            onChange={(event) => setHeight(Number(event.target.value))}
            className="mt-2 w-full accent-blue-600"
            aria-label="Height in centimeters"
          />
        </label>
        <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
          Weight <output className="float-right font-mono text-slate-900 dark:text-white">{weight} kg</output>
          <input
            type="range"
            min="40"
            max="140"
            value={weight}
            onChange={(event) => setWeight(Number(event.target.value))}
            className="mt-2 w-full accent-blue-600"
            aria-label="Weight in kilograms"
          />
        </label>
      </div>
      <p className="mt-2 text-[10px] leading-4 text-slate-500 dark:text-slate-400">
        BMI is a general screening measure, not an individual health diagnosis.
      </p>
    </article>
  );
}

interface ClockReading {
  addisAbaba: string;
  berlin: string;
  berlinTimeZone: string;
  overlap: string;
}

function TimezoneWidget() {
  const [reading, setReading] = useState<ClockReading | null>(null);

  useEffect(() => {
    const addisFormatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Africa/Addis_Ababa",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const berlinFormatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Berlin",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });
    const zoneFormatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Europe/Berlin",
      timeZoneName: "short",
    });

    const updateClocks = () => {
      const now = new Date();
      const zone = zoneFormatter
        .formatToParts(now)
        .find((part) => part.type === "timeZoneName")?.value ?? "CET/CEST";
      const isSummerTime = zone === "CEST" || zone.includes("GMT+2");

      setReading({
        addisAbaba: addisFormatter.format(now),
        berlin: berlinFormatter.format(now),
        berlinTimeZone: zone,
        overlap: isSummerTime
          ? "09:00–17:00 Berlin ↔ 10:00–18:00 Addis"
          : "09:00–17:00 Berlin ↔ 11:00–19:00 Addis",
      });
    };

    updateClocks();
    const timer = window.setInterval(updateClocks, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <article className="widget-card min-h-64">
      <div className="flex items-start justify-between">
        <div>
          <div className="widget-icon"><Clock3 size={19} /></div>
          <p className="widget-label">Working across time zones</p>
        </div>
        <Globe2 size={16} className="mt-1 text-slate-400" aria-hidden="true" />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-2xl bg-blue-500/5 p-3 dark:bg-blue-400/5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">Addis Ababa</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-950 dark:text-white" aria-live="off">
            {reading?.addisAbaba ?? "--:--"}
          </p>
          <p className="mt-1 text-[10px] text-slate-500">EAT · UTC+3</p>
        </div>
        <div className="rounded-2xl bg-violet-500/5 p-3 dark:bg-violet-400/5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-violet-700 dark:text-violet-300">Berlin</p>
          <p className="mt-1 font-mono text-2xl font-bold tabular-nums text-slate-950 dark:text-white" aria-live="off">
            {reading?.berlin ?? "--:--"}
          </p>
          <p className="mt-1 text-[10px] text-slate-500">{reading?.berlinTimeZone ?? "CET/CEST"}</p>
        </div>
      </div>
      <div className="mt-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-3 py-2">
        <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">Collaboration overlap</p>
        <p className="mt-1 text-xs font-semibold text-slate-700 dark:text-slate-200">{reading?.overlap ?? "Calculating local overlap..."}</p>
      </div>
    </article>
  );
}

export function InteractiveWidgets() {
  return (
    <section id="story" className="section-shell border-y border-slate-200/70 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="section-eyebrow">A little more about me</p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
                A few things about me.
              </h2>
            </div>
            <p className="max-w-lg text-sm leading-6 text-slate-600 dark:text-slate-400">
              Hear my name, compare my degrees, try a BMI calculation, and check the Addis–Berlin time difference.
            </p>
          </div>
        </Reveal>

        <div className="mt-9 grid gap-4 md:grid-cols-2">
          <Reveal delay={0.02}><PronunciationCard /></Reveal>
          <Reveal delay={0.08}><DegreeCard /></Reveal>
          <Reveal delay={0.14}><FitnessWidget /></Reveal>
          <Reveal delay={0.2}><TimezoneWidget /></Reveal>
        </div>

        <Reveal>
          <div className="mt-5 grid gap-3 rounded-3xl border border-slate-200 bg-white/75 p-5 md:grid-cols-3 dark:border-white/10 dark:bg-slate-900/60">
            {currentStatus.map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <span className={`mt-1.5 size-2 shrink-0 rounded-full ${
                  item.accent === "blue" ? "bg-blue-500" : item.accent === "violet" ? "bg-violet-500" : "bg-emerald-500"
                }`} />
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 dark:text-slate-400">{item.label}</p>
                  <p className="mt-1 text-xs leading-5 text-slate-700 dark:text-slate-200">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
