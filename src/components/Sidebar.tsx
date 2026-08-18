"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { useTheme } from "@/context/ThemeContext";
import { socials } from "@/data/content";
import {
  MailIcon,
  WhatsAppIcon,
  GitHubIcon,
  LinkedInIcon,
  DownloadIcon,
  SunIcon,
  MoonIcon,
  MenuIcon,
  CloseIcon,
} from "./Icons";

const SECTION_IDS = ["about", "skills", "experience", "projects", "education", "contact"] as const;

export function Sidebar() {
  const { lang, toggleLang, content } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [active, setActive] = useState<string>("about");
  const [mobileOpen, setMobileOpen] = useState(false);
  const observerRef = useRef<IntersectionObserver | null>(null);

  const cvHref = lang === "en" ? "/CV-Pedro-Gimenez-EN.pdf" : "/CV-Pedro-Gimenez.pdf";
  const cvFileName = lang === "en" ? "CV-Pedro-Gimenez-EN.pdf" : "CV-Pedro-Gimenez.pdf";

  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    observerRef.current?.disconnect();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    observerRef.current = observer;
    return () => observer.disconnect();
  }, []);

  const navItems: { id: (typeof SECTION_IDS)[number]; label: string }[] = [
    { id: "about", label: content.nav.about },
    { id: "skills", label: content.nav.skills },
    { id: "experience", label: content.nav.experience },
    { id: "projects", label: content.nav.projects },
    { id: "education", label: content.education.heading },
    { id: "contact", label: content.nav.contact },
  ];

  const closeAndScroll = () => setMobileOpen(false);

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden sticky top-0 z-40 flex items-center justify-between border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur px-4 py-3">
        <a href="#about" className="font-mono text-sm font-semibold gradient-text">
          {content.hero.name}
        </a>
        <div className="flex items-center gap-2">
          <ThemeLangButtons lang={lang} theme={theme} toggleLang={toggleLang} toggleTheme={toggleTheme} compact />
          <button
            aria-label="menu"
            onClick={() => setMobileOpen((v) => !v)}
            className="p-2 rounded-lg border border-[var(--border)]"
          >
            {mobileOpen ? <CloseIcon className="w-5 h-5" /> : <MenuIcon className="w-5 h-5" />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-30 bg-[var(--background)] pt-16 px-6 flex flex-col">
          <nav className="flex flex-col gap-1 mt-4">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={closeAndScroll}
                className={`py-3 text-lg border-b border-[var(--border)] ${
                  active === item.id ? "text-[var(--accent)] font-medium" : "text-[var(--muted)]"
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto pb-10 flex flex-col gap-5">
            <a
              href={cvHref}
              download={cvFileName}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-4 py-3 text-sm font-medium hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
            >
              <DownloadIcon className="w-4 h-4" />
              {content.hero.ctaDownloadCv}
            </a>

            <div className="flex items-center justify-center gap-3">
              <SocialLink href={`mailto:${socials.email}`} label="Email">
                <MailIcon className="w-[18px] h-[18px]" />
              </SocialLink>
              <SocialLink href={socials.phoneHref} label="WhatsApp">
                <WhatsAppIcon className="w-[18px] h-[18px]" />
              </SocialLink>
              <SocialLink href={socials.github} label="GitHub">
                <GitHubIcon className="w-[18px] h-[18px]" />
              </SocialLink>
              <SocialLink href={socials.linkedin} label="LinkedIn">
                <LinkedInIcon className="w-[18px] h-[18px]" />
              </SocialLink>
            </div>
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:justify-between fixed left-0 top-0 h-screen w-[320px] border-r border-[var(--border)] px-9 py-10">
        <div>
          <a href="#about" className="flex items-center gap-3 group w-fit">
            <Image
              src="/avatar.jpg"
              alt={content.hero.name}
              width={48}
              height={48}
              priority
              className="w-12 h-12 rounded-2xl object-cover ring-2 ring-[var(--accent)] ring-offset-2 ring-offset-[var(--background)]"
            />
            <div>
              <div className="font-semibold text-lg leading-tight">{content.hero.name}</div>
              <div className="text-xs text-[var(--muted)] font-mono">{content.hero.title}</div>
            </div>
          </a>

          <nav className="mt-12 flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="group relative flex items-center gap-3 py-2.5 text-sm"
              >
                <span
                  className={`h-px transition-all duration-300 ${
                    active === item.id ? "w-8 bg-[var(--accent)]" : "w-4 bg-[var(--border)] group-hover:w-6 group-hover:bg-[var(--muted)]"
                  }`}
                />
                <span
                  className={`transition-colors ${
                    active === item.id
                      ? "text-[var(--foreground)] font-medium"
                      : "text-[var(--muted)] group-hover:text-[var(--foreground)]"
                  }`}
                >
                  {item.label}
                </span>
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-5">
          <a
            href={cvHref}
            download={cvFileName}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm font-medium hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <DownloadIcon className="w-4 h-4" />
            {content.hero.ctaDownloadCv}
          </a>

          <div className="flex items-center justify-center gap-3">
            <SocialLink href={`mailto:${socials.email}`} label="Email">
              <MailIcon className="w-[18px] h-[18px]" />
            </SocialLink>
            <SocialLink href={socials.phoneHref} label="WhatsApp">
              <WhatsAppIcon className="w-[18px] h-[18px]" />
            </SocialLink>
            <SocialLink href={socials.github} label="GitHub">
              <GitHubIcon className="w-[18px] h-[18px]" />
            </SocialLink>
            <SocialLink href={socials.linkedin} label="LinkedIn">
              <LinkedInIcon className="w-[18px] h-[18px]" />
            </SocialLink>
          </div>

          <ThemeLangButtons lang={lang} theme={theme} toggleLang={toggleLang} toggleTheme={toggleTheme} />
        </div>
      </aside>
    </>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      aria-label={label}
      className="w-9 h-9 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
    >
      {children}
    </a>
  );
}

function ThemeLangButtons({
  lang,
  theme,
  toggleLang,
  toggleTheme,
  compact = false,
}: {
  lang: string;
  theme: string;
  toggleLang: () => void;
  toggleTheme: () => void;
  compact?: boolean;
}) {
  return (
    <div className={`flex items-center ${compact ? "gap-1.5" : "gap-2"}`}>
      <button
        onClick={toggleLang}
        aria-label="toggle language"
        className={`rounded-lg border border-[var(--border)] font-mono font-semibold text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors ${
          compact ? "px-2 py-1.5 text-[11px]" : "px-3 py-2 text-xs flex-1 text-center"
        }`}
      >
        {lang === "es" ? "ES / EN" : "EN / ES"}
      </button>
      <button
        onClick={toggleTheme}
        aria-label="toggle theme"
        className={`rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors ${
          compact ? "p-1.5" : "p-2"
        }`}
      >
        {theme === "dark" ? <SunIcon className="w-4 h-4" /> : <MoonIcon className="w-4 h-4" />}
      </button>
    </div>
  );
}
