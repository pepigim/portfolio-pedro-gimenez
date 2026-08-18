import { Reveal } from "./Reveal";

export function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal>
      <div className="flex items-baseline gap-3">
        <span className="font-mono text-sm text-[var(--accent)]">{eyebrow}</span>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h2>
        <span className="h-px flex-1 bg-[var(--border)]" />
      </div>
    </Reveal>
  );
}
