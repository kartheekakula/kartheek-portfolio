"use client";

import { useState } from "react";

interface ExperienceDetailsExpanderProps {
  bullets: string[];
}

/**
 * Preserved Details+ expander component kept unused per current inspo card layout.
 */
export function ExperienceDetailsExpander({
  bullets,
}: ExperienceDetailsExpanderProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!bullets || bullets.length === 0) return null;

  return (
    <div className="pt-2">
      <button
        type="button"
        onClick={() => setIsExpanded((prev) => !prev)}
        className="font-sans text-xs uppercase tracking-wider text-tangerine hover:text-ink font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
        aria-expanded={isExpanded}
      >
        <span>Details</span>
        <span className="text-[10px]">{isExpanded ? "—" : "+"}</span>
      </button>

      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-ink/10">
          <ul className="flex flex-col gap-2.5">
            {bullets.map((bullet, bIdx) => (
              <li
                key={bIdx}
                className="font-sans text-xs sm:text-sm text-ink/80 flex items-start gap-2.5 leading-relaxed"
              >
                <span className="text-tangerine select-none font-bold">•</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
