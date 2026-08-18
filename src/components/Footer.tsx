"use client";

import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { content } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] py-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[var(--muted)]">
      <span>
        © {year} {content.hero.name}
      </span>
      <span className="font-mono">{content.footer}</span>
    </footer>
  );
}
