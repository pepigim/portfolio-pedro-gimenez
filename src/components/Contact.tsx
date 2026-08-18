"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { socials } from "@/data/content";
import { Reveal } from "./Reveal";
import { GitHubIcon, LinkedInIcon, MailIcon, WhatsAppIcon, ArrowUpRightIcon, CopyIcon, CheckIcon } from "./Icons";

export function Contact() {
  const { content } = useLanguage();
  const { contact } = content;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(socials.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = socials.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const links = [
    { label: contact.emailLabel, value: socials.email, href: `mailto:${socials.email}`, icon: MailIcon, isEmail: true },
    { label: contact.phoneLabel, value: "+595 975 644909", href: socials.phoneHref, icon: WhatsAppIcon, isEmail: false },
    { label: "LinkedIn", value: "/in/pedro-giménez", href: socials.linkedin, icon: LinkedInIcon, isEmail: false },
    { label: "GitHub", value: "@pepigim", href: socials.github, icon: GitHubIcon, isEmail: false },
  ];

  return (
    <section id="contact" className="py-20 scroll-mt-20 border-t border-[var(--border)]">
      <Reveal>
        <span className="font-mono text-sm text-[var(--accent)]">06</span>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-3">{contact.heading}</h2>
        <p className="mt-3 text-[var(--muted)] max-w-md">{contact.subheading}</p>
      </Reveal>

      <div className="mt-10 grid sm:grid-cols-2 gap-4 max-w-2xl">
        {links.map((link, i) => (
          <Reveal key={link.label} delay={i * 0.05}>
            <motion.a
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
              whileHover={{ y: -3, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="group flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-4 hover:border-[var(--accent)] hover:shadow-lg hover:shadow-[var(--accent)]/5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="w-9 h-9 rounded-lg border border-[var(--border)] flex items-center justify-center text-[var(--accent)]">
                  <link.icon className="w-[18px] h-[18px]" />
                </span>
                <div>
                  <div className="text-xs text-[var(--muted)]">{link.label}</div>
                  <div className="text-sm font-medium">{link.value}</div>
                </div>
              </div>
              {link.isEmail ? (
                <button
                  onClick={handleCopyEmail}
                  aria-label="copy email"
                  className="flex items-center gap-1.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--accent)] transition-colors px-2 py-1 -mr-2 rounded-md hover:bg-[var(--background)]/50"
                >
                  {copied ? (
                    <>
                      <CheckIcon className="w-3.5 h-3.5 text-[var(--accent)]" />
                      <span className="text-[var(--accent)]">{contact.copiedLabel}</span>
                    </>
                  ) : (
                    <CopyIcon className="w-4 h-4" />
                  )}
                </button>
              ) : (
                <ArrowUpRightIcon className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors" />
              )}
            </motion.a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
