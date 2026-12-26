import { BriefcaseBusiness, CodeXml, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-slate-200/70 bg-slate-50 dark:border-white/10 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-5 py-8 sm:px-8 md:flex-row">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          © 2026 {profile.name}.
        </p>
        <nav
          className="flex items-center gap-2"
          aria-label="Social media and contact links"
        >
          <a
            className="social-link"
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub — 135+ Repositories"
            title="135+ Repositories"
          >
            <CodeXml size={17} aria-hidden="true" />
          </a>
          <a
            className="social-link"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
          >
            <BriefcaseBusiness size={17} aria-hidden="true" />
          </a>
          <a className="social-link" href={`mailto:${profile.email}`} aria-label="Email">
            <Mail size={17} />
          </a>
        </nav>
      </div>
    </footer>
  );
}
