"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  const { content } = useLanguage();
  const { education } = content;

  return (
    <section id="education" className="py-20 scroll-mt-20 border-t border-[var(--border)]">
      <SectionHeading eyebrow="05" title={education.heading} />

      <div className="mt-10 grid sm:grid-cols-3 gap-8">
        <Reveal className="sm:col-span-1">
          <h3 className="font-semibold">{education.degree}</h3>
          <p className="text-sm text-[var(--muted)] mt-1">{education.school}</p>
          <p className="text-sm text-[var(--muted)]">{education.location}</p>
          <p className="font-mono text-xs text-[var(--accent)] mt-2">{education.period}</p>
        </Reveal>

        <Reveal delay={0.05}>
          <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--muted)] mb-3">
            {education.certificationsHeading}
          </h3>
          {education.certifications.map((cert) => (
            <div key={cert.title} className="text-sm">
              <div className="font-medium">{cert.title}</div>
              <div className="text-[var(--muted)]">
                {cert.issuer} · {cert.year}
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--muted)] mb-3">
            {education.languagesHeading}
          </h3>
          <div className="flex flex-col gap-1.5">
            {education.languages.map((l) => (
              <div key={l.name} className="text-sm flex items-center gap-2">
                <span className="font-medium">{l.name}</span>
                <span className="text-[var(--muted)]">— {l.level}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
