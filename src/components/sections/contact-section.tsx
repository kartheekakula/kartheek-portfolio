"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { content } from "@/data/content";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  const email = content.email;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Clipboard fallback ignored cleanly when blocked
    }
    setCopied(true);
    if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopied(false), 1600);
  };

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  // Scroll-scrubbed diagonal slant reveal matching docs/inspo-design-spec.md (.slant-stage)
  useIsomorphicLayoutEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    if (!section || !stage) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      stage.style.clipPath = "polygon(0 120px, 100% 0, 100% 100%, 0 100%)";
      return;
    }

    const mm = gsap.matchMedia();

    const bindSlantReveal = (maxCutY: number) => {
      const ctx = gsap.context(() => {
        const slant = { cutY: 24 };
        stage.style.clipPath = `polygon(0 ${slant.cutY}px, 100% 0, 100% 100%, 0 100%)`;

        gsap.to(slant, {
          cutY: maxCutY,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top 95%",
            end: "bottom bottom",
            scrub: true,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            stage.style.clipPath = `polygon(0 ${slant.cutY.toFixed(1)}px, 100% 0, 100% 100%, 0 100%)`;
          },
        });
      }, section);

      return () => ctx.revert();
    };

    mm.add("(min-width: 769px)", () => bindSlantReveal(198));
    mm.add("(max-width: 768px)", () => bindSlantReveal(136));

    return () => mm.revert();
  }, []);

  const footerSocials = content.socials.filter((s) => {
    const p = s.platform.toLowerCase();
    return (
      Boolean(s.href) &&
      !s.href.includes("TODO") &&
      (p === "github" || p === "linkedin" || p === "instagram")
    );
  });

  return (
    <footer
      id="contact"
      ref={sectionRef}
      className="relative w-full bg-[#000000] text-[#0A0A0A] overflow-x-clip"
    >
      {/* Cream stage clipped by animated diagonal slant */}
      <div
        ref={stageRef}
        style={{ clipPath: "polygon(0 160px, 100% 0, 100% 100%, 0 100%)" }}
        className="w-full min-h-[100dvh] bg-[#EFEBE3] px-5 min-[769px]:px-[3vw] pt-[26vh] min-[769px]:pt-[34vh] pb-8 min-[769px]:pb-10 flex flex-col justify-between gap-[clamp(2.5rem,8vh,4rem)] min-[769px]:gap-[clamp(4rem,10vh,8rem)] will-change-[clip-path]"
      >
        {/* Main Two-Column Row (Left: Headline + Email + CTA, Right: "Say hii" + Social Circles) */}
        <div className="w-full flex-1 flex flex-col justify-end">
          <div className="w-full flex flex-col items-start justify-between gap-12 min-[769px]:flex-row min-[769px]:items-end min-[769px]:gap-8">
            {/* Left Column */}
            <div className="flex flex-col items-start max-w-full">
              <h2 className="font-hero-sans font-bold text-[clamp(30px,4vw,48px)] leading-[1.1] tracking-[-0.01em] text-[#0A0A0A]">
                <span className="block">{content.contactLine.line1}</span>
                <span className="inline-block bg-[#E85002] text-[#0A0A0A] px-2.5 py-0.5 mt-1">
                  {content.contactLine.line2}
                </span>
              </h2>

              {/* Large Email + Copy Pill */}
              <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4 max-w-full">
                <a
                  href={`mailto:${email}`}
                  className="font-hero-sans font-extrabold text-[clamp(22px,4.4vw,56px)] leading-[1.05] tracking-[-0.01em] text-[#1E1811] transition-[text-shadow] duration-250 ease-out hover:[text-shadow:0_6px_18px_rgba(30,24,17,0.3)]"
                >
                  {email}
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={
                    copied ? "Email copied to clipboard" : "Copy email address"
                  }
                  className="inline-flex items-center rounded-full border border-[#0A0A0A]/25 bg-transparent px-3.5 py-1.5 font-sans text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6B665C] transition-colors duration-200 hover:border-[#0A0A0A] hover:text-[#0A0A0A] cursor-pointer shrink-0"
                >
                  <span className={copied ? "text-[#E85002]" : undefined}>
                    {copied ? "Copied" : "Copy"}
                  </span>
                </button>
              </div>

              {/* "Contact Now ↗" Animated Underline CTA */}
              <div className="mt-7">
                <a
                  href={`mailto:${email}`}
                  className="group relative inline-flex items-center gap-2 pb-1.5 font-sans font-bold text-[clamp(15px,1.3vw,18px)] leading-[1.5] text-[#0A0A0A]"
                >
                  <span>Contact Now</span>
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                  >
                    ↗
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#0A0A0A]/25"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#0A0A0A] origin-left scale-x-0 transition-transform duration-[450ms] ease-[cubic-bezier(0.65,0,0.35,1)] group-hover:scale-x-100"
                  />
                </a>
              </div>
            </div>

            {/* Right Column: "Say hii" Speech Bubble + 3 Outlined Social Circles */}
            <div className="flex flex-col items-start min-[769px]:items-end gap-4 shrink-0">
              <div className="relative inline-block rounded-[14px] bg-[#0A0A0A] text-[#FFFFFF] px-4 py-2 font-sans font-semibold text-[13px] tracking-[0.02em] shadow-[0_8px_20px_rgba(10,10,10,0.18)]">
                <span>Say hii</span>
                <span
                  aria-hidden="true"
                  style={{ clipPath: "polygon(0 0, 100% 0, 15% 100%)" }}
                  className="absolute -bottom-[7px] left-5 min-[769px]:left-auto min-[769px]:right-7 w-2.5 h-2 bg-[#0A0A0A]"
                />
              </div>

              <div className="flex items-center gap-3.5">
                {footerSocials.map((social) => {
                  const platform = social.platform.toLowerCase();

                  return (
                    <a
                      key={social.platform}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      className="w-[44px] h-[44px] rounded-full border-[1.5px] border-[#0A0A0A] bg-transparent text-[#0A0A0A] flex items-center justify-center transition-colors duration-250 ease-out hover:bg-[#0A0A0A] hover:text-[#EFEBE3]"
                    >
                      <span className="sr-only">{social.label}</span>
                      {platform === "github" && (
                        <svg
                          className="w-[18px] h-[18px] fill-current"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            clipRule="evenodd"
                            d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                          />
                        </svg>
                      )}
                      {platform === "linkedin" && (
                        <svg
                          className="w-[18px] h-[18px] fill-current"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9h2.77v8.37H6.46v-8.37M7.85 6.25a1.62 1.62 0 1 0 0 3.24 1.62 1.62 0 0 0 0-3.24" />
                        </svg>
                      )}
                      {platform === "instagram" && (
                        <svg
                          className="w-[18px] h-[18px] fill-none stroke-current stroke-[1.75]"
                          viewBox="0 0 24 24"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                        </svg>
                      )}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Colophon + "+++" End-of-Page Marker */}
        <div className="w-full flex flex-col gap-5 pt-4">
          <p className="font-sans font-medium text-[12px] leading-[1.5] tracking-[0.04em] text-[#6B6B63] text-center">
            Written, directed and built by Kartheek · 2026
          </p>

          <div
            aria-hidden="true"
            className="w-full flex items-center justify-between text-[#0A0A0A]/35 select-none leading-none font-sans"
          >
            <span className="text-[20px]">+</span>
            <span className="text-[13px]">+</span>
            <span className="text-[20px]">+</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
