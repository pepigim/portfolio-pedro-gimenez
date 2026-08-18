"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Skills() {
  const { content } = useLanguage();

  return (
    <section id="skills" className="py-20 scroll-mt-20 border-t border-[var(--border)]">
      <SectionHeading eyebrow="02" title={content.skills.heading} />

      <div className="mt-10 grid sm:grid-cols-2 gap-x-10 gap-y-8">
        {content.skills.groups.map((group, i) => (
          <Reveal key={group.title} delay={i * 0.04}>
            <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--muted)] mb-3">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-sm hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                >
                  {item}
                </span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
