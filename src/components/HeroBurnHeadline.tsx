"use client";

import { useEffect, useState } from "react";

const staticLine = "Transformamos procesos";

const rotatingPhrases = [
  "en soluciones digitales.",
  "en software a medida.",
  "en APIs inteligentes.",
  "en sistemas escalables.",
  "en automatización real.",
];

function BurnText({
  text,
  startIndex = 0,
  className = "",
}: {
  text: string;
  startIndex?: number;
  className?: string;
}) {
  let charCounter = startIndex;
  const words = text.split(" ");

  return (
    <span className={className} aria-hidden="true">
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
          {Array.from(word).map((ch, cIdx) => {
            const idx = charCounter++;
            return (
              <span
                key={`${idx}-${cIdx}`}
                className="burn-char"
                style={{ ["--i" as string]: idx }}
              >
                {ch}
              </span>
            );
          })}
          {wIdx < words.length - 1 && <span>&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}

export default function HeroBurnHeadline() {
  const [phraseIndex, setPhraseIndex] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % rotatingPhrases.length);
    }, 3000);

    return () => window.clearInterval(timer);
  }, []);

  const currentPhrase = rotatingPhrases[phraseIndex];

  return (
    <h1
      className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-ink"
      style={{ fontFamily: "var(--font-display)" }}
    >
      <span className="sr-only">
        {staticLine} {currentPhrase}
      </span>

      <span className="block">
        <BurnText text={staticLine} startIndex={0} />
      </span>

      <span className="block mt-1 -m-[0.12em] p-[0.12em] overflow-hidden">
        <span
          key={phraseIndex}
          className="inline-block text-accent-hover"
        >
          <BurnText
            text={currentPhrase}
            startIndex={phraseIndex === 0 ? 18 : 0}
          />
        </span>
      </span>
    </h1>
  );
}
