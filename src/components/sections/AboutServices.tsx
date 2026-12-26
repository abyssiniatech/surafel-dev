import { Code2, Database, Layers3, Palette } from "lucide-react";
import { aboutParagraphs, services } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionCard } from "@/components/ui/MotionCard";

const icons = [Layers3, Code2, Database, Palette];

export function AboutServices() {
  return (
    <>
      <section id="about" className="section-shell">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[.72fr_1.28fr] lg:items-center">
          <SectionHeading
            eyebrow="01 / About"
            title="I build software and teach programming."
          />
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-white/10 dark:bg-slate-900/50">
            <div className="space-y-4">
              {aboutParagraphs.map((paragraph) => (
                <p key={paragraph} className="text-base leading-7 text-slate-600 dark:text-slate-300">
                  {paragraph}
                </p>
              ))}
            </div>
            <div className="mt-7 grid gap-4 border-t border-slate-200 pt-6 sm:grid-cols-3 dark:border-white/10">
              <div>
                <p className="text-3xl font-black text-cyan-600 dark:text-cyan-300">3.56</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">CS GPA / 4.00</p>
              </div>
              <div>
                <p className="text-3xl font-black text-indigo-600 dark:text-indigo-300">3.38</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">Sport Science GPA / 4.00</p>
              </div>
              <div>
                <p className="text-3xl font-black text-violet-600 dark:text-violet-300">2</p>
                <p className="mt-1 text-xs uppercase tracking-wider text-slate-500">BSc Degrees</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="section-shell border-y border-slate-200/70 dark:border-white/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="02 / Services"
            title="What I can build."
            description="I work across web interfaces, APIs, databases, and mobile apps."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service, index) => {
              const Icon = icons[index];
              return (
                <MotionCard key={service.title} className="card group">
                  <div className="grid size-11 place-items-center rounded-xl bg-cyan-400/10 text-cyan-600 transition group-hover:bg-cyan-400 group-hover:text-slate-950 dark:text-cyan-300">
                    <Icon size={21} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-950 dark:text-white">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{service.description}</p>
                </MotionCard>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
