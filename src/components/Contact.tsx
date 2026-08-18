"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import { socials } from "@/data/content";
import { Reveal } from "./Reveal";
import { GitHubIcon, LinkedInIcon, MailIcon, WhatsAppIcon, ArrowUpRightIcon } from "./Icons";

export function Contact() {
  const { content } = useLanguage();
  const { contact } = content;

  const links = [
    { label: contact.emailLabel, value: socials.email, href: `mailto:${socials.email}`, icon: MailIcon },
    { label: contact.phoneLabel, value: "+595 975 644909", href: socials.phoneHref, icon: WhatsAppIcon },
    { label: "LinkedIn", value: "/in/pedro-giménez", href: socials.linkedin, icon: LinkedInIcon },
    { label: "GitHub", value: "@pepigim", href: socials.github, icon: GitHubIcon },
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
              <ArrowUpRightIcon className="w-4 h-4 text-[var(--muted)] group-hover:text-[var(--accent)] transition-colors" />
            </motion.a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
