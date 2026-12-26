"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, BadgeCheck, BookOpenText } from "lucide-react";
import {
  additionalCoursework,
  certifications,
  languages,
} from "@/data/portfolio";
import { MotionCard } from "@/components/ui/MotionCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface CertificatePreviewProps {
  imagePath: string;
  name: string;
}

function CertificatePreview({ imagePath, name }: CertificatePreviewProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <div
        className="certificate-image-frame grid place-items-center"
        role="img"
        aria-label={`Preview unavailable for ${name}`}
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/95 px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm">
          <BadgeCheck size={15} />
          Verified Credential Preview
        </span>
      </div>
    );
  }

  return (
    <a
      href={imagePath}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open full certificate: ${name}`}
      className="certificate-image-frame"
    >
      <Image
        src={imagePath}
        alt={`${name} certificate`}
        fill
        sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
        className="object-contain p-2 transition-transform duration-500 group-hover:scale-[1.025]"
        onError={() => setImageFailed(true)}
      />
      <span className="certificate-image-label">View certificate</span>
    </a>
  );
}

export function Certifications() {
  return (
    <section
      id="certifications"
      className="section-shell border-y border-slate-200/70 dark:border-white/10"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="06 / Credentials"
          title="Courses and certificates."
          description="Completed courses, program participation, and training in software, web development, data analysis, and digital skills."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {certifications.map((certification) => (
            <MotionCard
              key={certification.name}
              className="certificate-card group"
            >
              {certification.imagePath ? (
                <CertificatePreview
                  imagePath={certification.imagePath}
                  name={certification.name}
                />
              ) : null}

              <div className="p-5">
                <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-blue-700 dark:text-blue-300">
                  {certification.date}
                </p>
                <h3 className="mt-2 text-lg font-bold leading-6 text-slate-950 dark:text-white">
                  {certification.name}
                </h3>
                <p className="mt-2 text-sm leading-5 text-slate-600 dark:text-slate-400">
                  {certification.issuer}
                </p>
                {certification.verificationUrl ? (
                  <a
                    href={certification.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 transition hover:text-blue-500 dark:text-blue-300 dark:hover:text-blue-200"
                  >
                    Verify credential
                    <ArrowUpRight size={14} />
                  </a>
                ) : (
                  <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                    <BadgeCheck size={14} />
                    Scanned certificate
                  </p>
                )}
              </div>
            </MotionCard>
          ))}
        </div>

        <div className="mt-12">
          <div className="mb-4 flex items-center gap-2">
            <BookOpenText size={17} className="text-blue-600 dark:text-blue-300" />
            <h3 className="text-sm font-bold text-slate-950 dark:text-white">
              Additional coursework
            </h3>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {additionalCoursework.map((item) => (
              <li
                key={`${item.issuer}-${item.name}`}
                className="flex min-h-16 items-center justify-between gap-4 rounded-xl border border-slate-200/80 bg-white/70 px-4 py-3 dark:border-white/10 dark:bg-slate-900/40"
              >
                <span className="text-sm font-medium leading-5 text-slate-800 dark:text-slate-200">
                  {item.name}
                  {item.date ? (
                    <span className="mt-1 block text-xs font-normal text-slate-500 dark:text-slate-400">
                      {item.date}
                    </span>
                  ) : null}
                </span>
                <span className="flex shrink-0 items-center gap-2 text-right">
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {item.issuer}
                  </span>
                  {item.verificationUrl ? (
                    <a
                      href={item.verificationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Verify ${item.name}`}
                      className="text-blue-700 transition hover:text-blue-500 dark:text-blue-300"
                    >
                      <ArrowUpRight size={15} />
                    </a>
                  ) : null}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-wrap gap-3 border-t border-slate-200 pt-6 dark:border-white/10">
          {languages.map((language) => (
            <span
              key={language.name}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-slate-900/60 dark:text-slate-300"
            >
              <span className="text-blue-700 dark:text-blue-300">
                {language.name}
              </span>
              {" · "}
              {language.level}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
