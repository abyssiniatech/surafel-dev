"use client";

import { Mail, MapPin, Phone } from "lucide-react";
import { FormEvent, useState } from "react";
import { profile } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Contact() {
  const [notice, setNotice] = useState<string | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const payload = {
      name: String(formData.get("name") ?? "").trim(),
      email: String(formData.get("email") ?? "").trim(),
      subject: String(formData.get("subject") ?? "").trim(),
      message: String(formData.get("message") ?? "").trim(),
    };
    const body = `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`;
    window.location.href =
      `mailto:${profile.email}?subject=${encodeURIComponent(payload.subject)}&body=${encodeURIComponent(body)}`;
    setNotice(
      "Your email app should open with a draft. Review it and press Send; this site does not send messages directly.",
    );
  }

  return (
    <section id="contact" className="section-shell">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <SectionHeading
              eyebrow="08 / Contact"
              title="Tell me what you’re working on."
              description="For a software project, engineering role, or collaboration, send me a message."
            />
            <div className="mt-8 space-y-4">
              <a href={`mailto:${profile.email}`} className="contact-detail">
                <Mail size={18} />
                <span><small>Email</small>{profile.email}</span>
              </a>
              <a href={profile.whatsapp} target="_blank" rel="noopener noreferrer" className="contact-detail">
                <Phone size={18} />
                <span><small>Phone / WhatsApp</small>{profile.phone}</span>
              </a>
              <div className="contact-detail">
                <MapPin size={18} />
                <span><small>Location</small>{profile.location}</span>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-200 bg-white p-5 sm:p-7 dark:border-white/10 dark:bg-slate-900/50">
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="form-label">
                Name
                <input className="form-input" type="text" name="name" minLength={2} maxLength={80} required placeholder="Your name" />
              </label>
              <label className="form-label">
                Email
                <input className="form-input" type="email" name="email" maxLength={120} required placeholder="you@example.com" />
              </label>
            </div>
            <label className="form-label mt-5">
              Subject
              <input className="form-input" type="text" name="subject" minLength={3} maxLength={150} required placeholder="Project, role, or opportunity" />
            </label>
            <label className="form-label mt-5">
              Message
              <textarea className="form-input min-h-36 resize-y" name="message" minLength={10} maxLength={1200} required placeholder="Tell me about your goals..." />
            </label>

            <p className="mt-4 text-xs leading-5 text-slate-500 dark:text-slate-400">
              This opens a draft in your default email app. Your message is only sent when you choose Send.
            </p>
            {notice ? (
              <div role="status" aria-live="polite" className="mt-4 rounded-xl border border-blue-500/25 bg-blue-500/5 px-4 py-3 text-sm text-blue-800 dark:text-blue-200">
              {notice}
              </div>
            ) : null}

            <button type="submit" className="primary-button mt-5 w-full sm:w-auto">
              Open email draft
              <Mail size={17} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
