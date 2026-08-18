"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { ArrowUpRightIcon, GitHubIcon } from "./Icons";

export function Projects() {
  const { content } = useLanguage();
  const { featured, items } = content.projects;

  return (
    <section id="projects" className="py-20 scroll-mt-20 border-t border-[var(--border)]">
      <SectionHeading eyebrow="04" title={content.projects.heading} />

      <Reveal delay={0.05} className="mt-10">
        <motion.div
          whileHover={{ y: -6, scale: 1.015 }}
          whileTap={{ scale: 0.98 }}
          transition={{ type: "spring", stiffness: 320, damping: 22 }}
          className="relative rounded-2xl border border-[var(--accent)]/40 bg-gradient-to-br from-[var(--surface)] to-[var(--surface-2)] p-6 sm:p-8 overflow-hidden hover:shadow-xl hover:shadow-[var(--accent)]/10"
        >
          <div
            className="absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-20 blur-3xl float"
            style={{ background: "linear-gradient(135deg, var(--accent), var(--accent-2))" }}
            aria-hidden
          />
          <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)]">
            {content.projects.featuredLabel}
          </span>
          <h3 className="text-xl sm:text-2xl font-bold mt-2">{featured.name}</h3>
          <p className="mt-3 text-[15px] leading-relaxed text-[var(--foreground)]/85 max-w-2xl">
            {featured.description}
          </p>

          <ul className="mt-4 space-y-2 max-w-2xl">
            {featured.bullets.map((bullet, i) => (
              <li key={i} className="text-[14px] leading-relaxed text-[var(--foreground)]/80 flex gap-2">
                <span className="text-[var(--accent)] mt-1.5">▹</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-wrap gap-1.5 mt-5">
            {featured.stack.map((tech) => (
              <span
                key={tech}
                className="text-xs rounded-md border border-[var(--border)] bg-[var(--background)]/60 px-2 py-1"
              >
                {tech}
              </span>
            ))}
          </div>

          <p className="mt-5 text-xs text-[var(--muted)] italic">{featured.note}</p>
        </motion.div>
      </Reveal>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map((project, i) => {
          const isOrphan = i === items.length - 1 && items.length % 3 === 1;
          return (
            <Reveal
              key={project.name}
              delay={0.1 + i * 0.05}
              className={isOrphan ? "sm:col-span-2 lg:col-span-1 lg:col-start-2" : undefined}
            >
              <motion.div
                whileHover={{ y: -6, scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 320, damping: 22 }}
                className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 flex flex-col mx-auto sm:mx-0 max-w-sm sm:max-w-none hover:border-[var(--accent)]/60 hover:shadow-xl hover:shadow-[var(--accent)]/5 transition-colors"
              >
                <h3 className="font-semibold">{project.name}</h3>
                <p className="mt-2 text-sm text-[var(--foreground)]/80 leading-relaxed flex-1">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs rounded-md border border-[var(--border)] px-2 py-1 text-[var(--muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                {project.links.length > 0 && (
                  <div className="flex gap-3 mt-4 pt-4 border-t border-[var(--border)]">
                    {project.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--accent)] hover:opacity-80"
                      >
                        <GitHubIcon className="w-4 h-4" />
                        {link.label}
                        <ArrowUpRightIcon className="w-3.5 h-3.5" />
                      </a>
                    ))}
                  </div>
                )}
              </motion.div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
