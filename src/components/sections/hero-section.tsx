"use client";

import { useEffect, useRef, type RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content } from "@/data/content";
import { HeroAccentLeft, HeroAccentRight } from "./hero-accents";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface HeroSectionProps {
  heroRef?: RefObject<HTMLElement | null>;
  heroSlotRef?: RefObject<HTMLDivElement | null>;
}

export function HeroSection({ heroRef, heroSlotRef }: HeroSectionProps = {}) {
  const internalSectionRef = useRef<HTMLElement | null>(null);
  const internalSlotRef = useRef<HTMLDivElement | null>(null);
  const resolvedSectionRef = heroRef ?? internalSectionRef;
  const resolvedSlotRef = heroSlotRef ?? internalSlotRef;

  const nameRef = useRef<HTMLHeadingElement | null>(null);
  const linksRowRef = useRef<HTMLDivElement | null>(null);

  const leftParallaxRef = useRef<HTMLDivElement | null>(null);
  const leftFloatRef = useRef<HTMLDivElement | null>(null);
  const rightParallaxRef = useRef<HTMLDivElement | null>(null);
  const rightFloatRef = useRef<HTMLDivElement | null>(null);

  // Pull GitHub, LinkedIn, Instagram from content.socials cleanly
  const heroSocialLinks = content.socials.filter((item) =>
    ["github", "linkedin", "instagram"].includes(item.platform.toLowerCase())
  );

  const heroLinks = [
    { label: "Resume", href: "/resume.pdf", external: true },
    ...heroSocialLinks.map((s) => ({
      label: s.label,
      href: s.href,
      external: true,
    })),
  ];

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const section = resolvedSectionRef.current;
    if (prefersReducedMotion || !section) return;

    const ctx = gsap.context(() => {
      // 1. Subtle GPU-only entrance (keep h1 opacity: 1 for instant LCP paint)
      if (nameRef.current) {
        gsap.fromTo(
          nameRef.current,
          { y: 12 },
          {
            y: 0,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      }

      const introTargets = [
        linksRowRef.current,
        leftParallaxRef.current,
        rightParallaxRef.current,
      ].filter(Boolean);

      gsap.fromTo(
        introTargets,
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
          onComplete: () => {
            // 2. Ambient gentle floating motion on inner wrappers (separate from scroll parallax)
            if (leftFloatRef.current) {
              gsap.to(leftFloatRef.current, {
                y: -10,
                rotation: 5,
                duration: 3.2,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
              });
            }
            if (rightFloatRef.current) {
              gsap.to(rightFloatRef.current, {
                y: 12,
                rotation: -6,
                duration: 3.6,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
              });
            }
          },
        }
      );

      // 3. Subtle scroll parallax on outer containers (desktop/tablet >480px)
      const mm = gsap.matchMedia();
      mm.add("(min-width: 481px)", () => {
        if (leftParallaxRef.current) {
          gsap.to(leftParallaxRef.current, {
            yPercent: -35,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
        if (rightParallaxRef.current) {
          gsap.to(rightParallaxRef.current, {
            yPercent: -55,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });
    }, section);

    return () => ctx.revert();
  }, [resolvedSectionRef]);

  return (
    <section
      ref={resolvedSectionRef}
      className="relative min-h-[100dvh] w-full bg-cream text-ink flex flex-col py-[3vh] px-[3vw] select-none"
    >
      {/* Center Hero Stage — no overflow-hidden/transform/clip-path on ancestors so 3D portrait is never clipped */}
      <div className="relative flex-1 flex flex-col items-center justify-center min-[481px]:justify-end w-full pt-[9vh] pb-[6vh] min-[481px]:pt-[6vh] min-[481px]:pb-[8vh] max-[480px]:gap-[1rem]">
        {/* Top-Left 3D Accent (stacks above name on <=480px mobile) */}
        <div
          ref={leftParallaxRef}
          className="pointer-events-none z-[3] w-[clamp(38px,11vw,48px)] min-[481px]:w-[clamp(60px,11vw,140px)] min-[481px]:absolute min-[481px]:top-[11%] min-[481px]:left-[5%] md:left-[9%] lg:left-[12%] will-change-transform"
        >
          <div ref={leftFloatRef} className="w-full h-auto will-change-transform">
            <HeroAccentLeft className="w-full h-auto" />
          </div>
        </div>

        {/* Centerpiece Stack: Giant Name + Overlapping Bottom-Anchored Portrait Slot + Quick Links */}
        <div className="relative flex flex-col items-center w-full max-w-full px-2">
          <h1
            ref={nameRef}
            className="relative z-[2] m-0 font-hero-sans font-extrabold uppercase text-center text-ink text-[clamp(40px,12vw,192px)] leading-[0.92] tracking-[-0.02em] will-change-transform"
          >
            KARTHEEK
          </h1>

          {/* Empty anchor slot matching hero portrait dimensions; upper portion overlaps lower edge of name */}
          <div
            ref={resolvedSlotRef}
            aria-hidden="true"
            className="relative z-[40] self-start left-1/2 -translate-x-1/2 -mt-[8px] min-[481px]:-mt-[clamp(22px,3.8vw,56px)] w-[clamp(220px,20vw,340px)] aspect-[4/5] rounded-[12px] pointer-events-none"
          />

          {/* One Row of Links: Resume, GitHub, LinkedIn, Instagram */}
          <nav
            ref={linksRowRef}
            aria-label="Hero Quick Links"
            className="relative z-[35] mt-5 sm:mt-7 flex flex-wrap items-center justify-center gap-[0.5rem] sm:gap-[0.65rem] will-change-[transform,opacity]"
          >
            {heroLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noopener noreferrer" : undefined}
                className="inline-flex items-center justify-center rounded-full bg-ink text-cream font-sans text-[11px] sm:text-[13px] leading-[1.5] font-semibold tracking-[0.02em] px-[1.05em] py-[0.52em] sm:px-[1.4em] sm:py-[0.65em] whitespace-nowrap transition-opacity duration-250 ease-out hover:opacity-80"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Bottom-Right 3D Accent (stacks below name/links on <=480px mobile) */}
        <div
          ref={rightParallaxRef}
          className="pointer-events-none z-[3] w-[clamp(40px,11vw,48px)] min-[481px]:w-[clamp(56px,12vw,155px)] min-[481px]:absolute min-[481px]:bottom-[18%] min-[481px]:right-[5%] md:right-[10%] lg:right-[14%] will-change-transform"
        >
          <div ref={rightFloatRef} className="w-full h-auto will-change-transform">
            <HeroAccentRight className="w-full h-auto" />
          </div>
        </div>
      </div>

      {/* Bottom-Left Copyright Label */}
      <span className="absolute left-[4vw] bottom-[2.2vh] min-[481px]:left-[3vw] min-[481px]:bottom-[3vh] font-sans text-[14px] leading-[21px] font-medium text-ink z-[3]">
        ©2026
      </span>
    </section>
  );
}
