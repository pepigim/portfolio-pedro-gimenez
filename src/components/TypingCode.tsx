"use client";

import { useEffect, useState } from "react";

export function TypingCode({ lines, className }: { lines: string[]; className?: string }) {
  const [rendered, setRendered] = useState<string[]>([]);
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (lineIndex >= lines.length) return;
    const currentLine = lines[lineIndex];

    if (charIndex <= currentLine.length) {
      const timeout = setTimeout(() => {
        setRendered((prev) => {
          const next = [...prev];
          next[lineIndex] = currentLine.slice(0, charIndex);
          return next;
        });
        setCharIndex((c) => c + 1);
      }, 18 + Math.random() * 22);
      return () => clearTimeout(timeout);
    }

    const pause = setTimeout(() => {
      setLineIndex((l) => l + 1);
      setCharIndex(0);
    }, 220);
    return () => clearTimeout(pause);
  }, [charIndex, lineIndex, lines]);

  const isDone = lineIndex >= lines.length;

  return (
    <pre className={className}>
      <code>
        {rendered.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
        {!isDone && <span className="caret-blink">▍</span>}
      </code>
    </pre>
  );
}
