import { BookOpenText } from "lucide-react";
import { writings } from "@/data/portfolio";
import { MotionCard } from "@/components/ui/MotionCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Writings() {
  return (
    <section id="writings" className="section-shell">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="07 / Notes & Ideas"
          title="Topics I’m exploring."
          description="Notes I plan to write about software architecture, teaching, and sports data."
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
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
