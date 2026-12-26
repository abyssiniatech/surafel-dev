import { Award, GraduationCap } from "lucide-react";
import { education, experience } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionCard } from "@/components/ui/MotionCard";

export function ExperienceEducation() {
  return (
    <section id="experience" className="section-shell">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow="05 / Journey" title="Work experience and education." />

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <h3 className="mb-5 font-mono text-xs font-bold uppercase tracking-[0.18em] text-cyan-600 dark:text-cyan-300">
              Professional Experience
            </h3>
            <div className="space-y-5">
              {experience.map((item) => (
                <MotionCard key={`${item.role}-${item.period}`} className="timeline-card">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row">
                    <div>
                      <h4 className="text-lg font-bold text-slate-950 dark:text-white">{item.role}</h4>
                      <p className="mt-1 text-sm font-semibold text-cyan-700 dark:text-cyan-300">{item.organization}</p>
                    </div>
                    <p className="shrink-0 font-mono text-xs text-slate-500">{item.period}</p>
                  </div>
                  <p className="mt-2 text-xs text-slate-500">{item.location}</p>
                  <ul className="mt-4 space-y-2">
                    {item.responsibilities.map((responsibility) => (
                      <li key={responsibility} className="flex gap-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-400" />
                        {responsibility}
                      </li>
                    ))}
                  </ul>
                </MotionCard>
              ))}
            </div>
          </div>

          <div>
            <h3 className="mb-5 flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">
              <GraduationCap size={16} />
              Education
            </h3>
            <div className="space-y-4">
              {education.map((item) => (
                <MotionCard key={item.degree} className="education-card">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h4 className="font-bold text-slate-950 dark:text-white">{item.degree}</h4>
                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{item.institution}</p>
                    </div>
                    <Award size={18} className="shrink-0 text-indigo-500" />
                  </div>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs">
                    <span className="tag">{item.period}</span>
                    <span className="tag">{item.gpa}</span>
                    {item.medium ? (
                      <span className="tag">Medium: {item.medium}</span>
                    ) : null}
                  </div>
                  <p className="mt-4 text-xs leading-6 text-slate-500 dark:text-slate-400">{item.focus}</p>
                </MotionCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
