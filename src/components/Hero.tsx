"use client";

import { useRef } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { TypingCode } from "./TypingCode";
import { Reveal } from "./Reveal";
import { ArrowUpRightIcon } from "./Icons";

const TILT_MAX_DEG = 8;

export function Hero() {
  const { content, lang } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--y", `${e.clientY - rect.top}px`);
  };

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateX(${(-py * TILT_MAX_DEG).toFixed(2)}deg) rotateY(${(px * TILT_MAX_DEG).toFixed(2)}deg)`;
  };

  const handleCardMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(900px) rotateX(0deg) rotateY(0deg)";
  };

  const codeLines =
    lang === "es"
      ? [
          "const pedro = {",
          "  rol: 'Front End Developer',",
          "  ubicacion: 'Asunción, Paraguay',",
          "  experiencia: '5+ años',",
          "  stack: [",
          "    'React', 'TypeScript',",
          "    'Node.js',",
          "  ],",
          "  disponible: true,",
          "};",
        ]
      : [
          "const pedro = {",
          "  role: 'Front End Developer',",
          "  location: 'Asunción, Paraguay',",
          "  experience: '5+ years',",
          "  stack: [",
          "    'React', 'TypeScript',",
          "    'Node.js',",
          "  ],",
          "  available: true,",
          "};",
        ];

  return (
    <section id="about" className="relative pt-20 lg:pt-24 pb-20 scroll-mt-20">
      <div
        ref={ref}
        onMouseMove={handleMouseMove}
        className="absolute inset-0 -z-10 bg-grid pointer-events-none"
        style={{
          backgroundImage: `
            radial-gradient(500px circle at var(--x, 50%) var(--y, 0%), color-mix(in srgb, var(--accent) 12%, transparent), transparent 70%),
            linear-gradient(to right, var(--border) 1px, transparent 1px),
            linear-gradient(to bottom, var(--border) 1px, transparent 1px)
          `,
          backgroundSize: "auto, 44px 44px, 44px 44px",
        }}
      />

      <Reveal delay={0.05}>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.05]">
          {content.hero.name}
        </h1>
      </Reveal>

      <Reveal delay={0.1}>
        <h2 className="mt-3 text-2xl sm:text-3xl font-semibold text-[var(--muted)]">
          <span className="gradient-text">{content.hero.title}</span>
        </h2>
      </Reveal>

      <Reveal delay={0.15}>
        <p className="mt-2 text-sm text-[var(--muted)]">{content.hero.location}</p>
      </Reveal>

      <div className="mt-10 grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start min-w-0">
        <Reveal delay={0.2} className="space-y-4 max-w-xl min-w-0">
          {content.hero.bio.map((p, i) => (
            <p key={i} className="text-[15px] leading-relaxed text-[var(--foreground)]/90">
              {p}
            </p>
          ))}
          <a
            href="#contact"
            className="inline-flex items-center gap-2 mt-4 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] px-5 py-3 text-sm font-semibold hover:opacity-90 transition-opacity"
          >
            {content.hero.ctaContact}
            <ArrowUpRightIcon className="w-4 h-4" />
          </a>
        </Reveal>

        <Reveal delay={0.25} className="min-w-0" style={{ perspective: 900 }}>
          <div
            ref={cardRef}
            onMouseMove={handleCardMouseMove}
            onMouseLeave={handleCardMouseLeave}
            className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden shadow-sm transition-transform duration-200 ease-out will-change-transform"
          >
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-[var(--border)]">
              <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-green-400/70" />
              <span className="ml-3 font-mono text-xs text-[var(--muted)]">pedro.ts</span>
            </div>
            <TypingCode
              key={lang}
              lines={codeLines}
              className="font-mono text-[13px] leading-relaxed p-5 min-h-[190px] text-[var(--foreground)]/90 overflow-x-auto"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
