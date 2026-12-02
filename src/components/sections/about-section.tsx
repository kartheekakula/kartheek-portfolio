"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content } from "@/data/content";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const portraitWrapRef = useRef<HTMLDivElement | null>(null);
  const textItemsRef = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Editorial text scroll reveal (transform + opacity only)
      const items = textItemsRef.current.filter(
        (el): el is HTMLElement => el !== null
      );

      if (items.length > 0) {
        gsap.fromTo(
          items,
          {
            opacity: 0.15,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            stagger: 0.16,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              end: "center 52%",
              scrub: true,
            },
          }
        );
      }

      // 2. Portrait 3D scroll reveal on desktop/tablet (>768px), flat fade on mobile
      if (portraitWrapRef.current) {
        const mm = gsap.matchMedia();

        mm.add("(min-width: 769px)", () => {
          gsap.fromTo(
            portraitWrapRef.current,
            {
              opacity: 0.15,
              y: 44,
              rotateY: 68,
              rotateX: 10,
              scale: 0.92,
              transformPerspective: 700,
            },
            {
              opacity: 1,
              y: 0,
              rotateY: 0,
              rotateX: 0,
              scale: 1,
              transformPerspective: 700,
              ease: "power2.out",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 88%",
                end: "center 52%",
                scrub: true,
              },
            }
          );
        });

        mm.add("(max-width: 768px)", () => {
          gsap.fromTo(
            portraitWrapRef.current,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              ease: "power2.out",
              scrollTrigger: {
                trigger: portraitWrapRef.current,
                start: "top 85%",
                end: "top 55%",
                scrub: true,
              },
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const mailtoHref = `mailto:${content.email}`;

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative min-h-[100dvh] w-full bg-cream text-ink py-[6vh] px-[3vw] sm:py-[8vh] flex flex-col justify-center scroll-mt-6 overflow-x-clip"
    >
      {/* Inspo Three-Slot Editorial Grid (Left Intro | Center Portrait | Right Bio + CTA) */}
      <div className="w-full flex-1 grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center justify-items-center lg:justify-items-stretch text-center lg:text-left gap-12 lg:gap-[4vw]">
        {/* Left Side: Heading "Hey!" + Paragraph 1 */}
        <div className="flex flex-col items-center lg:items-start gap-[1.4rem] max-w-[46ch] lg:max-w-none lg:ml-[clamp(2rem,8vw,9rem)]">
          <h2
            ref={(el) => {
              textItemsRef.current[0] = el;
            }}
            className="m-0 font-hero-sans font-extrabold text-[clamp(40px,5vw,72px)] leading-none text-ink tracking-tight will-change-[transform,opacity]"
          >
            Hey!
          </h2>

          <p
            ref={(el) => {
              textItemsRef.current[1] = el;
            }}
            className="font-sans text-[14px] lg:text-[clamp(14px,1.05vw,16px)] leading-[1.6] text-muted-strong font-medium max-w-[34ch] lg:max-w-[30ch] tracking-[-0.01em] will-change-[transform,opacity]"
          >
            I&apos;m Kartheek, a builder based in India, currently working on{" "}
            <strong className="font-extrabold text-ink">Arkee</strong>, a
            platform where filmmakers share short films and collaborate by
            craft.
          </p>
        </div>

        {/* Center: Main Portrait (/images/portrait.jpg) */}
        <div
          ref={portraitWrapRef}
          className="group relative w-[220px] sm:w-[250px] lg:w-[clamp(220px,20vw,310px)] aspect-[3/4] rounded-[10px] overflow-hidden shadow-[0_22px_50px_rgba(10,10,10,0.16)] bg-surface will-change-transform"
        >
          <Image
            src="/images/portrait.jpg"
            alt="Portrait of Kartheek Akula"
            fill
            sizes="(max-width: 768px) 220px, (max-width: 1024px) 250px, 310px"
            className="object-cover object-[center_20%] transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            priority
          />
        </div>

        {/* Right Side: Paragraphs 2 & 3 + Animated Underline CTA */}
        <div className="flex flex-col items-center lg:items-start gap-[1.1rem] max-w-[46ch] lg:max-w-[34ch]">
          <p
            ref={(el) => {
              textItemsRef.current[2] = el;
            }}
            className="font-sans text-[18px] lg:text-[clamp(16px,1.25vw,19px)] leading-[1.65] text-muted-strong font-semibold tracking-[-0.03em] will-change-[transform,opacity]"
          >
            I&apos;m a CS undergrad with a strong focus on building fast,
            functional, and genuinely useful products.
          </p>

          <p
            ref={(el) => {
              textItemsRef.current[3] = el;
            }}
            className="font-sans text-[18px] lg:text-[clamp(16px,1.25vw,19px)] leading-[1.65] text-muted-strong font-semibold tracking-[-0.03em] will-change-[transform,opacity]"
          >
            I&apos;ve interned at Alfaleus, led the entrepreneurship club, and
            done freelance video editing. I&apos;m a curious mind with a weird
            fascination for building things better and turning rough sketches
            into clean, working products.
          </p>

          {/* Inspo-style Animated Underline + Travelling Arrow CTA */}
          <div
            ref={(el) => {
              textItemsRef.current[4] = el;
            }}
            className="pt-1 will-change-[transform,opacity]"
          >
            <a
              href={mailtoHref}
              className="group/cta relative inline-flex items-center gap-[0.4em] mt-[0.4rem] pb-[0.15em] font-sans text-[13px] font-semibold tracking-[0.02em] text-ink no-underline w-fit"
            >
              {/* Faint resting underline */}
              <span
                aria-hidden="true"
                className="absolute left-0 right-0 bottom-0 h-[1px] bg-ink/25"
              />
              {/* Animated left-to-right solid wipe underline */}
              <span
                aria-hidden="true"
                className="absolute left-0 bottom-0 w-full h-[1px] bg-ink origin-left scale-x-0 group-hover/cta:scale-x-100 transition-transform duration-[450ms] ease-[cubic-bezier(0.65,0,0.35,1)] z-[1]"
              />

              <span className="transition-transform duration-[350ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover/cta:-translate-x-[2px]">
                Get in touch
              </span>

              {/* Travelling dual-glyph arrow */}
              <span
                aria-hidden="true"
                className="relative inline-block w-[1em] h-[1em] overflow-hidden"
              >
                <span className="absolute inset-0 inline-flex items-center justify-center transition-transform duration-[350ms] ease-[cubic-bezier(0.65,0,0.35,1)] translate-x-0 translate-y-0 group-hover/cta:translate-x-[1.1em] group-hover/cta:-translate-y-[1.1em]">
                  ↗
                </span>
                <span className="absolute inset-0 inline-flex items-center justify-center transition-transform duration-[350ms] ease-[cubic-bezier(0.65,0,0.35,1)] -translate-x-[1.1em] translate-y-[1.1em] group-hover/cta:translate-x-0 group-hover/cta:translate-y-0">
                  ↗
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
