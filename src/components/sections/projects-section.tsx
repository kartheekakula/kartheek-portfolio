"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content } from "@/data/content";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Synchronous client layout setup avoids unpinned height flashes when returning from /work/* routes
const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  const { projects } = content;
  const totalCount = String(projects.length).padStart(2, "0");

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);

  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) return;

    const mm = gsap.matchMedia();

    // Desktop (>= 769px): Pinned horizontal track synced with Lenis + ScrollTrigger
    mm.add("(min-width: 769px)", () => {
      const ctx = gsap.context(() => {
        let maxScroll = 0;
        let cardCenters: number[] = [];

        const measureTrack = () => {
          maxScroll = Math.max(0, track.scrollWidth - window.innerWidth);
          cardCenters = cardsRef.current.map((card) =>
            card ? card.offsetLeft + card.offsetWidth / 2 : 0
          );
        };

        measureTrack();

        const updateTracker = (progress: number) => {
          if (progressBarRef.current) {
            const fill = Math.max(0.04, Math.min(1, progress));
            progressBarRef.current.style.transform = `scaleX(${fill})`;
          }

          const focalX = window.innerWidth * 0.5;
          let nextIdx = 0;

          if (progress >= 0.96) {
            nextIdx = projects.length - 1;
          } else if (cardCenters.length > 0) {
            const trackShift = progress * maxScroll;
            let bestDistance = Infinity;
            cardCenters.forEach((centerOffset, idx) => {
              const viewportCenter = centerOffset - trackShift;
              const distance = Math.abs(viewportCenter - focalX);
              if (distance < bestDistance) {
                bestDistance = distance;
                nextIdx = idx;
              }
            });
          }

          if (nextIdx !== activeIndexRef.current) {
            activeIndexRef.current = nextIdx;
            setActiveIndex(nextIdx);
          }
        };

        const horizontalTween = gsap.to(track, {
          x: () => -Math.max(0, track.scrollWidth - window.innerWidth),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () =>
              `+=${Math.max(
                window.innerHeight,
                track.scrollWidth - window.innerWidth
              )}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.65,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => updateTracker(self.progress),
            onRefresh: (self) => {
              measureTrack();
              updateTracker(self.progress);
            },
          },
        });

        // Card entrance reveals (opacity + y + unblur)
        cardsRef.current.forEach((card, idx) => {
          if (!card) return;
          const reveals = card.querySelectorAll(".card-reveal");
          if (reveals.length === 0) return;

          if (idx === 0) {
            // Card 01 is already visible beside the "Projects" header when pinned
            gsap.fromTo(
              reveals,
              { opacity: 0, y: 16, filter: "blur(6px)" },
              {
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
                duration: 0.7,
                stagger: 0.06,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: section,
                  start: "top 75%",
                  once: true,
                },
              }
            );
            return;
          }

          gsap.fromTo(
            reveals,
            { opacity: 0, y: 16, filter: "blur(6px)" },
            {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              stagger: 0.05,
              ease: "power2.out",
              scrollTrigger: {
                trigger: card,
                containerAnimation: horizontalTween,
                start: "left 96%",
                end: "left 68%",
                scrub: true,
              },
            }
          );
        });
      }, section);

      return () => ctx.revert();
    });

    // Mobile (<= 768px): Unpinned vertical stack with simple scroll fade/unblur
    mm.add("(max-width: 768px)", () => {
      const ctx = gsap.context(() => {
        gsap.set(track, { clearProps: "transform" });

        cardsRef.current.forEach((card) => {
          if (!card) return;
          const reveals = card.querySelectorAll(".card-reveal");
          if (reveals.length === 0) return;

          gsap.fromTo(
            reveals,
            { opacity: 0, y: 16, filter: "blur(6px)" },
            {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 0.65,
              stagger: 0.05,
              ease: "power3.out",
              scrollTrigger: {
                trigger: card,
                start: "top 86%",
                once: true,
              },
            }
          );
        });
      }, section);

      return () => ctx.revert();
    });

    return () => {
      mm.revert();
    };
  }, [projects.length]);

  const currentNumber =
    projects[activeIndex]?.numeral ?? String(activeIndex + 1).padStart(2, "0");

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative w-full bg-[#000000] text-[#F9F9F9] overflow-x-clip min-[769px]:h-[100dvh] min-[769px]:overflow-hidden max-[768px]:py-[6vh] max-[768px]:px-[5vw] max-[768px]:pb-[8vh] flex flex-col justify-between motion-reduce:h-auto motion-reduce:py-16"
    >
      {/* Animated aurora gradient on the right/top-right */}
      <div
        aria-hidden="true"
        className="aurora-flow pointer-events-none absolute inset-0 z-0"
      />

      {/* Main track: horizontal scroller on desktop, vertical stack on mobile */}
      <div className="relative z-10 flex-1 flex items-center min-h-0">
        <div
          ref={trackRef}
          className="relative flex flex-col gap-[8vh] w-full min-[769px]:flex-row min-[769px]:items-center min-[769px]:gap-[4vw] min-[769px]:w-max min-[769px]:pl-[6vw] min-[769px]:pr-[22vw] will-change-transform motion-reduce:flex-col motion-reduce:w-full motion-reduce:px-[6vw] motion-reduce:items-start"
        >
          {/* Intro Panel */}
          <div className="w-full text-center pt-2 min-[769px]:w-[clamp(280px,30vw,432px)] min-[769px]:text-left min-[769px]:pt-0 min-[769px]:shrink-0 flex flex-col justify-center">
            <h2 className="font-hero-sans font-medium text-[clamp(48px,6.5vw,93.6px)] leading-[0.95] tracking-[-0.03em] text-[#F9F9F9]">
              Projects
            </h2>

            {/* Desktop mini scroll bar + "SCROLL" cue (hidden on mobile per spec) */}
            <div className="hidden min-[769px]:flex flex-col gap-3 mt-7">
              <div className="w-16 h-[1.5px] bg-white/25 relative overflow-hidden">
                <div className="ml-auto h-full w-6 bg-white/85" />
              </div>
              <span className="font-sans font-medium text-[15px] leading-[1.5] tracking-[0.32em] uppercase text-white/45">
                Scroll
              </span>
            </div>
          </div>

          {/* Project Cards */}
          {projects.map((project, idx) => (
            <article
              key={project.id}
              ref={(el) => {
                cardsRef.current[idx] = el;
              }}
              className="group w-full pt-[6vh] border-t border-white/[0.08] flex flex-col items-start text-left min-[769px]:w-[clamp(440px,44.03vw,634px)] min-[769px]:shrink-0 min-[769px]:pt-[27px] min-[769px]:border-t-0 min-[769px]:py-[27px] min-[769px]:px-[clamp(24px,3.5vw,50.4px)]"
            >
              {/* 1. Number + vertical hairline + Category */}
              <div className="card-reveal flex items-center gap-3 font-sans font-medium text-[11px] leading-[1.5] tracking-[0.25em] uppercase text-white/55 mb-4">
                <span className="tabular-nums">{project.numeral}</span>
                <span
                  aria-hidden="true"
                  className="h-3 w-px bg-white/[0.22] shrink-0"
                />
                <span>{project.category}</span>
              </div>

              {/* 2. Title */}
              <h3 className="card-reveal font-hero-sans font-medium text-[clamp(36px,4vw,57.6px)] leading-[0.95] tracking-[-0.03em] text-[#F9F9F9] mb-6">
                {project.title}
              </h3>

              {/* 3. Action Link ("View case study ↗") + Status Pill */}
              <div className="card-reveal flex flex-wrap items-center gap-4 mb-7">
                {!project.comingSoon ? (
                  <>
                    <Link
                      href={`/work/${project.slug}`}
                      className="inline-flex items-center gap-2 font-sans font-medium text-[13px] leading-[1.5] tracking-[0.18em] uppercase text-[#F9F9F9] border border-white/20 px-5 py-2.5 transition-colors duration-200 hover:bg-[#F9F9F9] hover:text-[#000000] hover:border-[#F9F9F9]"
                    >
                      <span>View case study</span>
                      <span aria-hidden="true">↗</span>
                    </Link>

                    {project.status && (
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/[0.07] border border-white/[0.13] px-3 py-1 font-sans font-medium text-[10px] leading-[1.5] tracking-[0.14em] uppercase text-[#D0D0D0]">
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-tangerine"
                        />
                        <span>{project.status}</span>
                      </span>
                    )}
                  </>
                ) : (
                  /* Placeholder status for TBD project — replace once project details are added in content.ts */
                  <span className="inline-flex items-center rounded-full bg-white/[0.07] border border-white/[0.13] px-3.5 py-1 font-sans font-medium text-[11px] leading-[1.5] tracking-[0.18em] uppercase text-[#A0A0A0]">
                    {project.status ?? "Coming Soon"}
                  </span>
                )}
              </div>

              {/* 4. 2-to-3 Line Description */}
              <p className="card-reveal font-hero-sans font-medium text-[clamp(13px,1vw,14.4px)] leading-[1.7] text-[#A0A0A0] max-w-[436px] mb-6">
                {project.description}
              </p>

              {/* 5. Tech Chips */}
              {project.tags.length > 0 && (
                <div className="card-reveal flex flex-wrap items-center gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-white/[0.07] text-[#D0D0D0] border border-white/[0.13] rounded-[3px] px-2 py-[3.5px] font-hero-sans font-medium text-[10px] leading-[1.5] tracking-[0.12em] uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>

      {/* Bottom Progress Bar & Live Counter ("01 / 03") — Desktop only per spec */}
      <div className="hidden min-[769px]:flex relative z-10 w-full pl-[6vw] pr-[88px] min-[1280px]:pr-[6vw] pb-[5vh] items-center justify-between gap-6 motion-reduce:hidden">
        <div className="flex-1 h-[1.5px] bg-white/[0.22] relative overflow-hidden">
          <div
            ref={progressBarRef}
            className="absolute inset-0 bg-[#FFFFFF] origin-left"
            style={{ transform: "scaleX(0.04)" }}
          />
        </div>

        <div
          aria-live="polite"
          className="font-sans font-medium text-[12px] leading-[1.5] tracking-[0.22em] text-white/60 tabular-nums whitespace-nowrap"
        >
          {currentNumber} / {totalCount}
        </div>
      </div>
    </section>
  );
}
