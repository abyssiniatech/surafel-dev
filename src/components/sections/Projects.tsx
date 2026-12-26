"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CodeXml, ExternalLink } from "lucide-react";
import { useState } from "react";
import { projects } from "@/data/portfolio";
import type { ProjectCategory } from "@/types/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const filters: Array<"All" | ProjectCategory> = [
  "All",
  "Full-Stack",
  "Frontend & UI",
  "TypeScript & Next.js",
];

export function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const reduceMotion = useReducedMotion();
  const visibleProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.categories.includes(filter));

  return (
    <section id="projects" className="section-shell border-y border-slate-200/70 dark:border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="04 / Selected Work"
            title="Selected work & concepts."
            description="Each card explains the problem, lists the stack, and labels concepts clearly."
          />
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <motion.button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                whileHover={reduceMotion ? undefined : { y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 22 }}
                aria-pressed={filter === item}
                className={`rounded-full border px-3 py-2 text-xs font-semibold transition ${
                  filter === item
                    ? "border-blue-600 bg-blue-600 text-white dark:border-blue-400 dark:bg-blue-300 dark:text-slate-950"
                    : "border-slate-300 text-slate-600 hover:border-blue-500 dark:border-white/10 dark:text-slate-300"
                }`}
              >
                {item}
              </motion.button>
            ))}
          </div>
        </div>

        <motion.div layout className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
          {visibleProjects.map((project, index) => (
            <motion.article
              layout
              key={project.title}
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96 }}
              whileHover={reduceMotion ? undefined : { y: -4 }}
              whileTap={reduceMotion ? undefined : { scale: 0.99 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="project-card group"
            >
              <div
                className={`project-art project-art-${project.accent}`}
                aria-hidden="true"
              >
                <div className="project-art-top">
                  <span>SELECTED WORK</span>
                  <span>0{index + 1}</span>
                </div>
                <div className="project-art-stage">
                  <span className="project-art-mark">{project.monogram}</span>
                  <div
                    className="project-art-preview"
                    style={
                      project.previewImage
                        ? { backgroundImage: `url("${project.previewImage}")` }
                        : undefined
                    }
                  >
                    {!project.previewImage ? (
                      <>
                        <div className="project-art-preview-bar">
                          <span />
                          <span />
                          <span />
                          <i />
                        </div>
                        <div className="project-art-preview-content">
                          <span />
                          <span />
                          <span />
                        </div>
                      </>
                    ) : null}
                  </div>
                </div>
                <div className="project-art-bottom">
                  <span>{project.category}</span>
                  <span className="project-art-rule" />
                  <span>0{index + 1} / 06</span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-cyan-600 dark:text-cyan-300">
                    {project.category}
                  </p>
                  <span className={`rounded-full px-2 py-1 text-[10px] font-bold ${
                    project.status === "Concept"
                      ? "bg-violet-500/10 text-violet-700 dark:text-violet-300"
                      : "bg-blue-500/10 text-blue-700 dark:text-blue-300"
                  }`}>{project.status}</span>
                </div>
                <h3 className="mt-3 text-lg font-bold text-slate-950 dark:text-white">{project.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-400">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag">{tag}</span>
                  ))}
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-slate-200/80 pt-4 dark:border-white/10">
                  <a
                    href={project.githubUrl ?? "https://github.com"}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View code for ${project.title} on GitHub`}
                    className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-500 hover:text-blue-700 dark:border-white/10 dark:text-slate-300 dark:hover:text-blue-300"
                  >
                    <CodeXml size={15} aria-hidden="true" />
                    View Code on GitHub
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open live demo for ${project.title}`}
                      title="Open live demo"
                      className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-blue-500 hover:text-blue-700 dark:border-white/10 dark:text-slate-300 dark:hover:text-blue-300"
                    >
                      Live Demo
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-8 text-center">
          <a href="#contact" className="secondary-button mx-auto">
            Discuss a project
            <ArrowRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
