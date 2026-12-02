"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content, SkillCategory } from "@/data/content";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Large off-screen circle arc geometry matching docs/inspo-design-spec.md
const SVG_WIDTH = 340;
const SVG_HEIGHT = 900;
const ARC_CX = -560;
const ARC_CY = 450;
const ARC_R = 820;
const STEP_DEG = 8.2;
const INITIAL_HEAD_DEG = 7;
const FINAL_TAIL_DEG = 14;
const HEAD_TRAVEL_DEG =
  INITIAL_HEAD_DEG - (FINAL_TAIL_DEG - 5 * STEP_DEG); // 34deg sweep across progress 0..1

function degToRad(deg: number): number {
  return (deg * Math.PI) / 180;
}

function pointOnArc(deg: number): { x: number; y: number } {
  const rad = degToRad(deg);
  return {
    x: ARC_CX + ARC_R * Math.cos(rad),
    y: ARC_CY + ARC_R * Math.sin(rad),
  };
}

function describeArc(startDeg: number, endDeg: number): string {
  if (Math.abs(endDeg - startDeg) < 0.01) {
    const p = pointOnArc(startDeg);
    return `M ${p.x.toFixed(2)} ${p.y.toFixed(2)}`;
  }
  const start = pointOnArc(startDeg);
  const end = pointOnArc(endDeg);
  const largeArc = Math.abs(endDeg - startDeg) > 180 ? 1 : 0;
  const sweep = endDeg >= startDeg ? 1 : 0;
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${ARC_R} ${ARC_R} 0 ${largeArc} ${sweep} ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

const BASE_ARC_PATH = describeArc(-48, 48);

export function SkillsSection() {
  const { scrollTo } = useSmoothScroll();
  const sectionRef = useRef<HTMLElement | null>(null);
  const activePathRef = useRef<SVGPathElement | null>(null);
  const nodeRefs = useRef<(SVGGElement | null)[]>([]);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const pillsRef = useRef<HTMLDivElement | null>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);
  const hasMountedRef = useRef(false);
  const [isReducedMotion, setIsReducedMotion] = useState(false);

  const { skills } = content;

  const updateArcGeometry = useCallback(
    (progress: number) => {
      const clamped = Math.max(0, Math.min(1, progress));
      const headDeg = INITIAL_HEAD_DEG - clamped * HEAD_TRAVEL_DEG;
      const tailDeg = headDeg + clamped * (skills.length - 1) * STEP_DEG;

      if (activePathRef.current) {
        activePathRef.current.setAttribute(
          "d",
          describeArc(headDeg, Math.max(headDeg, tailDeg))
        );
      }

      skills.forEach((_, idx) => {
        const node = nodeRefs.current[idx];
        if (!node) return;
        const pos = pointOnArc(headDeg + idx * STEP_DEG);
        node.setAttribute(
          "transform",
          `translate(${pos.x.toFixed(2)}, ${pos.y.toFixed(2)})`
        );
      });
    },
    [skills]
  );

  // Animate panel + staggered chips whenever active category changes (non-blocking)
  useEffect(() => {
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      return;
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const panel = panelRef.current;
    const pills = pillsRef.current?.querySelectorAll(".sk-tag");

    if (panel) {
      gsap.fromTo(
        panel,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          ease: "power3.out",
          overwrite: "auto",
        }
      );
    }

    if (pills && pills.length > 0) {
      gsap.fromTo(
        pills,
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.36,
          stagger: 0.045,
          ease: "power3.out",
          overwrite: "auto",
        }
      );
    }
  }, [activeIdx]);

  // Bind sticky 600vh scroll range to ScrollTrigger synced with Lenis
  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    setIsReducedMotion(prefersReducedMotion);

    updateArcGeometry(0);

    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          updateArcGeometry(self.progress);
          const nextIdx = Math.min(
            skills.length - 1,
            Math.max(0, Math.round(self.progress * (skills.length - 1)))
          );
          if (nextIdx !== activeIdxRef.current) {
            activeIdxRef.current = nextIdx;
            setActiveIdx(nextIdx);
          }
        },
        onRefresh: (self) => {
          updateArcGeometry(self.progress);
        },
      });

      scrollTriggerRef.current = st;
    }, section);

    return () => {
      scrollTriggerRef.current = null;
      ctx.revert();
    };
  }, [skills.length, updateArcGeometry]);

  const handleNodeSelect = useCallback(
    (index: number) => {
      const clampedIdx = Math.max(0, Math.min(skills.length - 1, index));
      const fraction = clampedIdx / Math.max(1, skills.length - 1);

      if (isReducedMotion) {
        activeIdxRef.current = clampedIdx;
        setActiveIdx(clampedIdx);
        updateArcGeometry(fraction);
        return;
      }

      const st = scrollTriggerRef.current;
      if (st && st.end > st.start) {
        const targetY = st.start + fraction * (st.end - st.start);
        scrollTo(targetY, 0);
        return;
      }

      const section = sectionRef.current;
      if (section) {
        const sectionTop =
          section.getBoundingClientRect().top + window.scrollY;
        const travel = Math.max(0, section.offsetHeight - window.innerHeight);
        scrollTo(sectionTop + fraction * travel, 0);
      }
    },
    [isReducedMotion, scrollTo, skills.length, updateArcGeometry]
  );

  const currentCategory: SkillCategory = skills[activeIdx] || skills[0];

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative w-full h-[600vh] bg-[#EFEBE3] text-[#0A0A0A] select-none motion-reduce:h-auto motion-reduce:py-20"
    >
      {/* Sticky full-viewport stage inside the 600vh scroll track */}
      <div className="sticky top-0 h-[100dvh] w-full flex items-center motion-reduce:static motion-reduce:h-auto">
        <div className="w-full h-full grid grid-cols-1 min-[900px]:grid-cols-[clamp(240px,22.4vw,322px)_minmax(340px,452px)_1fr] items-center justify-items-center min-[900px]:justify-items-stretch gap-[3vw] px-6 min-[900px]:px-[6vw] max-[899px]:pt-[4vh]">
          {/* Left Column (Desktop >= 900px): SVG Arc + Numbered Nodes 01..06 */}
          <div className="hidden min-[900px]:block relative w-full h-full overflow-visible">
            <svg
              viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-full overflow-visible"
              aria-label="Skill categories dial"
            >
              {/* Static base circular arc */}
              <path
                d={BASE_ARC_PATH}
                fill="none"
                stroke="#C9C5BD"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Active progress overlay arc from Node 01 to current position */}
              <path
                ref={activePathRef}
                d={describeArc(INITIAL_HEAD_DEG, INITIAL_HEAD_DEG)}
                fill="none"
                stroke="#151310"
                strokeWidth="2.5"
                strokeLinecap="round"
              />

              {/* Numbered Index Circles 01..06 */}
              {skills.map((cat, idx) => {
                const isActive = idx === activeIdx;
                const initialPos = pointOnArc(
                  INITIAL_HEAD_DEG + idx * STEP_DEG
                );

                return (
                  <g
                    key={cat.numeral}
                    ref={(el) => {
                      nodeRefs.current[idx] = el;
                    }}
                    transform={`translate(${initialPos.x.toFixed(2)}, ${initialPos.y.toFixed(2)})`}
                    role="button"
                    tabIndex={0}
                    aria-label={`Category ${cat.numeral}: ${cat.category}`}
                    aria-pressed={isActive}
                    onClick={() => handleNodeSelect(idx)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleNodeSelect(idx);
                      }
                    }}
                    className="cursor-pointer focus:outline-none"
                  >
                    <circle
                      cx={0}
                      cy={0}
                      r={isActive ? 36 : 28}
                      fill={isActive ? "#151310" : "#EFEBE3"}
                      stroke={isActive ? "#151310" : "rgba(10, 10, 10, 0.40)"}
                      strokeWidth={2}
                      className="transition-[r,fill,stroke] duration-300 ease-out"
                    />
                    <text
                      x={0}
                      y={1}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill={isActive ? "#F5F1E8" : "rgba(10, 10, 10, 0.75)"}
                      style={{ fontSize: isActive ? "19px" : "14px" }}
                      className="font-serif font-bold italic pointer-events-none select-none transition-[fill,font-size] duration-300 ease-out"
                    >
                      {cat.numeral}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Middle Column: Single Unified Category Panel (Desktop & Mobile) */}
          <div className="w-full max-w-[452px] flex flex-col items-center min-[900px]:items-start text-center min-[900px]:text-left">
            <div ref={panelRef} className="w-full flex flex-col items-center min-[900px]:items-start gap-4">
              {/* Category Label */}
              <span className="font-sans font-bold text-[11px] leading-[1.5] tracking-[0.22em] uppercase text-[#6B665C]">
                Category {currentCategory.numeral}
              </span>

              {/* Category Title */}
              <h3 className="font-serif font-bold text-[clamp(32px,3.6vw,51.84px)] leading-[1.08] text-[#0A0A0A]">
                {currentCategory.category}
              </h3>

              {/* One-line Description */}
              <p className="font-sans font-light text-[clamp(13px,0.95vw,13.68px)] leading-[1.6] text-[#57534A] max-w-[420px]">
                {currentCategory.description}
              </p>

              {/* Tech Chips */}
              <div
                ref={pillsRef}
                className="flex flex-wrap items-center justify-center min-[900px]:justify-start gap-2.5 pt-2"
              >
                {currentCategory.items.map((skill) => (
                  <span
                    key={skill}
                    className="sk-tag inline-flex items-center rounded-full bg-[#151310] text-[#F5F1E8] border border-[#151310] px-5 py-2.5 font-sans font-bold text-[clamp(14px,1.05vw,15.12px)] leading-[1.5] tracking-[0.01em] whitespace-nowrap transition-transform duration-200 hover:scale-[1.04]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Spacer Column on Desktop (matches spec .sk-grid 3-column geometry) */}
          <div aria-hidden="true" className="hidden min-[900px]:block" />
        </div>
      </div>
    </section>
  );
}
