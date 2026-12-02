"use client";

import { content } from "@/data/content";

// Alternating card rotations matching the inspo stacked card deck (-3.5deg, +2.5deg, -1.5deg, ...)
const CARD_ROTATIONS = [-3.5, 2.5, -1.5, 2.2, -2.5];
const MARQUEE_ITEMS = Array.from({ length: 6 }, (_, i) => i);

export function ExperienceSection() {
  const { experience, educationNote } = content;

  return (
    <section
      id="experience"
      className="relative w-full bg-[#000000] text-[#F9F9F9] select-none"
    >
      {/* Zero-height sticky marquee rail positioned behind the card pile */}
      <div
        aria-hidden="true"
        className="sticky top-[12vh] h-0 overflow-visible pointer-events-none z-0 motion-reduce:top-10"
      >
        <div className="w-full overflow-hidden">
          <div className="xp-mark-track">
            {[0, 1].map((pass) => (
              <div key={pass} className="flex shrink-0 items-center">
                {MARQUEE_ITEMS.map((idx) => (
                  <span
                    key={`${pass}-${idx}`}
                    className="font-hero-sans font-extrabold uppercase text-[clamp(64px,30vw,140px)] min-[769px]:text-[clamp(90px,15vw,220px)] leading-none tracking-[-0.02em] text-white/[0.06] whitespace-nowrap pr-[0.22em]"
                  >
                    EXPERIENCE
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Native sticky card stack */}
      <div className="relative z-10 w-full flex flex-col items-center pt-[32vh] pb-[14vh] min-[769px]:pt-[40vh] min-[769px]:pb-[16vh] motion-reduce:py-24 motion-reduce:gap-8">
        {experience.map((item, idx) => {
          const rotation = CARD_ROTATIONS[idx % CARD_ROTATIONS.length];

          return (
            <div
              key={`${item.role}-${item.period}`}
              style={{ zIndex: idx + 1 }}
              className="sticky top-[20vh] h-[max(52vh,340px)] min-[769px]:top-[34vh] min-[769px]:h-[72vh] w-full flex items-start justify-center pointer-events-none motion-reduce:static motion-reduce:h-auto"
            >
              <article
                style={{ transform: `rotate(${rotation}deg)` }}
                className="group pointer-events-auto w-[90vw] min-[769px]:w-[min(760px,82vw)] min-h-[250px] min-[769px]:min-h-[clamp(280px,34vh,340px)] bg-[#FFFFFF] text-[#0A0A0A] rounded-none p-[clamp(1.5rem,6vw,2.2rem)] min-[769px]:p-[clamp(2rem,4vw,3.2rem)] shadow-[0_24px_70px_rgba(0,0,0,0.45)] flex flex-col justify-between transition-shadow duration-300 ease-out hover:shadow-[0_32px_85px_rgba(0,0,0,0.65)] select-text"
              >
                <div>
                  {/* Header: Role on left, Year/Period on right (stacked below role on mobile) */}
                  <div className="flex flex-col items-start gap-1.5 min-[769px]:flex-row min-[769px]:items-baseline min-[769px]:justify-between min-[769px]:gap-6 border-b border-[#0A0A0A]/90 pb-4">
                    <h3 className="font-hero-sans font-bold text-[clamp(24px,3vw,42px)] leading-[1.05] tracking-[-0.01em] text-[#0A0A0A]">
                      {item.role}
                    </h3>
                    <span className="font-sans font-bold text-[13px] min-[769px]:text-[clamp(13px,1.1vw,16px)] leading-[1.5] tracking-[0.14em] uppercase text-[#6B665C] shrink-0">
                      {item.period}
                    </span>
                  </div>

                  {/* Organization / Company line */}
                  {item.org && (
                    <p className="font-sans font-normal text-[14px] min-[769px]:text-[clamp(14px,1.1vw,17px)] leading-[1.6] text-[#57534A] mt-4">
                      {item.org}
                    </p>
                  )}
                </div>

                {/* Outlined Pill Tags */}
                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2.5 pt-6">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center rounded-full bg-transparent text-[#0A0A0A] border border-[#0A0A0A]/35 px-4 py-1.5 font-sans font-semibold text-[12px] min-[769px]:text-[clamp(12px,0.95vw,13.68px)] leading-[1.5] tracking-[0.06em] uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </div>
          );
        })}
      </div>

      {/* Quiet Education Footnote below card pile */}
      <div className="relative z-10 w-full px-6 pb-[14vh] flex justify-center">
        <p className="font-sans font-medium text-[11px] sm:text-xs leading-[1.6] tracking-[0.18em] uppercase text-white/45 text-center">
          {educationNote ||
            "VIT-AP University, B.Tech Computer Science, 2024 to 2028"}
        </p>
      </div>
    </section>
  );
}
