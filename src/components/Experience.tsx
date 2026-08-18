"use client";

import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  const { content } = useLanguage();
  const fullItems = content.experience.items.filter((item) => !item.compact);
  const compactItems = content.experience.items.filter((item) => item.compact);

  return (
    <section id="experience" className="py-20 scroll-mt-20 border-t border-[var(--border)]">
      <SectionHeading eyebrow="03" title={content.experience.heading} />

      <div className="mt-10 relative">
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-[var(--border)]" aria-hidden />
        <div className="flex flex-col gap-10">
          {fullItems.map((item, i) => (
            <Reveal key={`${item.company}-${item.period}`} delay={i * 0.05} className="relative pl-8">
              <span className="absolute left-0 top-1.5 w-[15px] h-[15px] rounded-full border-2 border-[var(--accent)] bg-[var(--background)]" />

              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-semibold text-lg">{item.company}</h3>
                <span className="font-mono text-xs text-[var(--muted)]">{item.period}</span>
              </div>
              <div className="text-sm text-[var(--accent)] font-medium mt-0.5">{item.role}</div>
              <div className="text-xs text-[var(--muted)] mt-0.5">{item.location}</div>

              <ul className="mt-3 space-y-2">
                {item.bullets.map((bullet, bi) => (
                  <li key={bi} className="text-[14px] leading-relaxed text-[var(--foreground)]/85 flex gap-2">
                    <span className="text-[var(--accent)] mt-1.5">▹</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs rounded-md border border-[var(--border)] px-2 py-1 text-[var(--muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {compactItems.length > 0 && (
        <Reveal delay={0.1} className="mt-10">
          <h3 className="font-mono text-xs uppercase tracking-wider text-[var(--muted)] mb-4">
            {content.experience.additionalHeading}
          </h3>
          <div className="flex flex-col divide-y divide-[var(--border)] rounded-xl border border-[var(--border)] overflow-hidden">
            {compactItems.map((item) => (
              <div key={`${item.company}-${item.period}`} className="p-4 sm:p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-0.5">
                  <span className="font-medium">
                    {item.role} <span className="text-[var(--muted)] font-normal">· {item.company}</span>
                  </span>
                  <span className="font-mono text-xs text-[var(--muted)] whitespace-nowrap">{item.period}</span>
                </div>
                <p className="text-[13px] text-[var(--foreground)]/75 leading-relaxed mt-1.5">
                  {item.bullets[0]}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {item.stack.map((tech) => (
                    <span key={tech} className="text-[11px] rounded border border-[var(--border)] px-1.5 py-0.5 text-[var(--muted)]">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      )}
    </section>
  );
}
