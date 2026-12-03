"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content } from "@/data/content";
import { HeroAccentLeft, HeroAccentRight } from "./hero-accents";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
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

    if (prefersReducedMotion || !sectionRef.current) return;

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
              trigger: sectionRef.current,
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
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] w-full bg-cream text-ink overflow-hidden flex flex-col py-[3vh] px-[3vw] select-none"
    >
      {/* Center Hero Stage */}
      <div className="relative flex-1 flex flex-col items-center justify-center w-full max-[480px]:gap-[clamp(1rem,4vh,2rem)] pt-[5vh] pb-[6vh]">
        {/* Top-Left 3D Accent (stacks above name on <=480px mobile) */}
        <div
          ref={leftParallaxRef}
          className="pointer-events-none z-[3] w-[clamp(38px,11vw,48px)] min-[481px]:w-[clamp(60px,11vw,140px)] min-[481px]:absolute min-[481px]:top-[10%] min-[481px]:left-[5%] md:left-[9%] lg:left-[12%] will-change-transform"
        >
          <div ref={leftFloatRef} className="w-full h-auto will-change-transform">
            <HeroAccentLeft className="w-full h-auto" />
          </div>
        </div>

        {/* Centerpiece Name + One Row of Links */}
        <div className="relative z-[2] flex flex-col items-center max-w-full px-2">
          <h1
            ref={nameRef}
            className="m-0 font-hero-sans font-extrabold uppercase text-center text-ink text-[clamp(40px,12vw,192px)] leading-[0.92] tracking-[-0.02em] will-change-[transform,opacity]"
          >
            KARTHEEK
          </h1>

          {/* One Row of Links: Resume, GitHub, LinkedIn, Instagram */}
          <nav
            ref={linksRowRef}
            aria-label="Hero Quick Links"
            className="mt-7 sm:mt-10 flex flex-wrap items-center justify-center gap-[0.5rem] sm:gap-[0.65rem] will-change-[transform,opacity]"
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
          className="pointer-events-none z-[3] w-[clamp(40px,11vw,48px)] min-[481px]:w-[clamp(56px,12vw,155px)] min-[481px]:absolute min-[481px]:bottom-[16%] min-[481px]:right-[5%] md:right-[10%] lg:right-[15%] will-change-transform"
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
