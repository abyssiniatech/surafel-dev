import { techStack } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MotionCard } from "@/components/ui/MotionCard";

export function TechStack() {
  return (
    <section id="stack" className="section-shell">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="03 / Technology"
          title="Tools I use."
          description="Languages, frameworks, and services I use for web, mobile, and API work."
          centered
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {techStack.map((group, index) => (
            <MotionCard key={group.title} className="card">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-slate-950 dark:text-white">{group.title}</h3>
                <span className="font-mono text-xs text-cyan-600 dark:text-cyan-300">0{index + 1}</span>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-300">{group.items}</p>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
