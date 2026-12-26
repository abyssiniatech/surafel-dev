"use client";

import { useRef, useState } from "react";
import { ArrowRight, BookOpenText, X } from "lucide-react";
import { writings } from "@/data/portfolio";
import { MotionCard } from "@/components/ui/MotionCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Writings() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeNote, setActiveNote] = useState<(typeof writings)[number] | null>(
    null,
  );

  function openNote(note: (typeof writings)[number]) {
    setActiveNote(note);
    dialogRef.current?.showModal();
  }

  return (
    <section id="writings" className="section-shell">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="07 / Technical Notes"
          title="Technical notes."
          description="Practical notes from my work. Short articles on software architecture, teaching programming, and working with sports data."
        />
        <div className="mt-9 grid gap-4 md:grid-cols-3">
          {writings.map((item, index) => (
            <MotionCard key={item.title} className="card group flex min-h-56 flex-col">
              <div className="flex items-center justify-between">
                <span className="widget-icon"><BookOpenText size={18} /></span>
                <span className="font-mono text-xs text-slate-400">0{index + 1}</span>
              </div>
              <p className="mt-5 font-mono text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-blue-300">
                {item.category}
              </p>
              <h3 className="mt-2 text-base font-bold leading-6 text-slate-950 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">
                {item.description}
              </p>
              <button
                type="button"
                onClick={() => openNote(item)}
                className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-blue-700 transition hover:text-blue-500 focus-visible:outline-none dark:text-blue-300 dark:hover:text-blue-200"
                aria-label={`Read ${item.title}`}
              >
                Read note
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </MotionCard>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-labelledby={activeNote ? `note-title-${activeNote.slug}` : undefined}
        aria-describedby={
          activeNote ? `note-description-${activeNote.slug}` : undefined
        }
        onClose={() => setActiveNote(null)}
        onCancel={(event) => {
          event.preventDefault();
          dialogRef.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") dialogRef.current?.close();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="m-auto max-h-[85vh] w-[min(92vw,48rem)] overflow-y-auto rounded-3xl border border-slate-200 bg-white p-0 text-slate-800 shadow-2xl backdrop:bg-slate-950/70 dark:border-white/10 dark:bg-slate-900 dark:text-slate-200"
      >
        {activeNote ? (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-5">
              <div>
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">
                  {activeNote.category} · Technical note
                </p>
                <h2
                  id={`note-title-${activeNote.slug}`}
                  className="mt-3 text-2xl font-bold leading-tight text-slate-950 dark:text-white sm:text-3xl"
                >
                  {activeNote.title}
                </h2>
                <p
                  id={`note-description-${activeNote.slug}`}
                  className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400"
                >
                  {activeNote.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="grid size-10 shrink-0 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-blue-500 hover:text-blue-700 dark:border-white/10 dark:text-slate-300 dark:hover:text-blue-300"
                aria-label="Close technical note"
                autoFocus
              >
                <X size={18} />
              </button>
            </div>
            <div className="mt-7 space-y-6 border-t border-slate-200 pt-6 dark:border-white/10">
              {activeNote.sections.map((section) => (
                <section key={section.heading}>
                  <h3 className="text-base font-bold text-slate-950 dark:text-white">
                    {section.heading}
                  </h3>
                  {section.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300"
                    >
                      {paragraph}
                    </p>
                  ))}
                </section>
              ))}
            </div>
            <section className="mt-7 rounded-2xl border border-blue-500/15 bg-blue-500/5 p-5">
              <h3 className="text-base font-bold text-slate-950 dark:text-white">
                Key takeaways
              </h3>
              <ul className="mt-3 space-y-2">
                {activeNote.takeaways.map((takeaway) => (
                  <li
                    key={takeaway}
                    className="flex gap-2 text-sm leading-6 text-slate-600 dark:text-slate-300"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-300"
                    />
                    {takeaway}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
