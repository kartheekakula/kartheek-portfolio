"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroSection } from "./hero-section";
import { AboutSection } from "./about-section";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export function HeroAboutBridge() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const heroRef = useRef<HTMLElement | null>(null);
  const heroSlotRef = useRef<HTMLDivElement | null>(null);
  const aboutSlotRef = useRef<HTMLDivElement | null>(null);

  const photoMoverRef = useRef<HTMLDivElement | null>(null);
  const photoCardRef = useRef<HTMLDivElement | null>(null);
  const photoImgRef = useRef<HTMLImageElement | null>(null);

  useIsomorphicLayoutEffect(() => {
    const stage = stageRef.current;
    const hero = heroRef.current;
    const heroSlot = heroSlotRef.current;
    const aboutSlot = aboutSlotRef.current;
    const mover = photoMoverRef.current;
    const card = photoCardRef.current;
    const img = photoImgRef.current;

    if (!stage || !hero || !heroSlot || !aboutSlot || !mover || !card || !img) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const getSlotGeometry = () => {
      const stageRect = stage.getBoundingClientRect();
      const heroRect = heroSlot.getBoundingClientRect();
      const aboutRect = aboutSlot.getBoundingClientRect();

      const heroX = heroRect.left - stageRect.left;
      const heroY = heroRect.top - stageRect.top;
      const aboutCenterX = aboutRect.left - stageRect.left + aboutRect.width / 2;
      const aboutCenterY = aboutRect.top - stageRect.top + aboutRect.height / 2;

      return {
        heroWidth: heroRect.width,
        heroHeight: heroRect.height,
        heroX,
        heroY,
        aboutX: aboutCenterX - heroRect.width / 2,
        aboutY: aboutCenterY - heroRect.height / 2,
        aboutScale:
          heroRect.width > 0 ? aboutRect.width / heroRect.width : 1,
      };
    };

    const syncMoverDimensions = () => {
      const heroRect = heroSlot.getBoundingClientRect();
      mover.style.width = `${heroRect.width}px`;
      mover.style.height = `${heroRect.height}px`;
    };

    syncMoverDimensions();

    const onRefreshInit = () => {
      syncMoverDimensions();
    };
    ScrollTrigger.addEventListener("refreshInit", onRefreshInit);

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        // Respect prefers-reduced-motion: no flip; stay in hero and cross-fade into About slot
        gsap.set(mover, {
          x: () => getSlotGeometry().heroX,
          y: () => getSlotGeometry().heroY,
          scale: 1,
          opacity: 1,
          transformOrigin: "center center",
        });
        gsap.set(card, { rotationY: 0, rotationZ: 0 });
        gsap.set(img, { filter: "grayscale(100%)" });

        const rmTl = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            endTrigger: aboutSlot,
            end: "center center",
            scrub: true,
            invalidateOnRefresh: true,
          },
        });

        rmTl
          .to(mover, { opacity: 0, duration: 0.45, ease: "none" }, 0)
          .set(
            mover,
            {
              x: () => getSlotGeometry().aboutX,
              y: () => getSlotGeometry().aboutY,
              scale: () => getSlotGeometry().aboutScale,
              immediateRender: false,
            },
            0.5
          )
          .set(img, { filter: "grayscale(0%)", immediateRender: false }, 0.5)
          .to(
            mover,
            { opacity: 1, duration: 0.45, ease: "none", immediateRender: false },
            0.55
          );
        return;
      }

      // Baseline at Scroll 0: hero slot position, grayscale, flat
      gsap.set(mover, {
        x: () => getSlotGeometry().heroX,
        y: () => getSlotGeometry().heroY,
        scale: 1,
        opacity: 1,
        transformOrigin: "center center",
      });
      gsap.set(card, { rotationY: 0, rotationZ: 0 });
      gsap.set(img, { filter: "grayscale(100%)" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top top",
          endTrigger: aboutSlot,
          end: "center center",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      // 1. Move x, y & scale from heroSlot to aboutPhotoSlot using functional values
      tl.fromTo(
        mover,
        {
          x: () => getSlotGeometry().heroX,
          y: () => getSlotGeometry().heroY,
          scale: 1,
        },
        {
          x: () => getSlotGeometry().aboutX,
          y: () => getSlotGeometry().aboutY,
          scale: () => getSlotGeometry().aboutScale,
          duration: 1,
          ease: "none",
        },
        0
      );

      // 2. Non-mirrored 3D Y flip: 0 -> 90 (edge-on) -> instant jump to -90 -> 0
      tl.to(card, { rotationY: 90, duration: 0.5, ease: "power1.in" }, 0)
        .set(card, { rotationY: -90, immediateRender: false }, 0.5)
        .to(
          card,
          {
            rotationY: 0,
            duration: 0.5,
            ease: "power1.out",
            immediateRender: false,
          },
          0.5
        );

      // 3. Subtle rotationZ wobble up to 4deg in the middle, returning to 0 on arrival
      tl.to(card, { rotationZ: 4, duration: 0.5, ease: "sine.inOut" }, 0).to(
        card,
        {
          rotationZ: 0,
          duration: 0.5,
          ease: "sine.inOut",
          immediateRender: false,
        },
        0.5
      );

      // 4. Stay grayscale until the last 15% of the timeline, then transition to full color
      tl.to(
        img,
        {
          filter: "grayscale(0%)",
          duration: 0.15,
          ease: "none",
          immediateRender: false,
        },
        0.85
      );
    }, stage);

    const handleResize = () => {
      syncMoverDimensions();
      ScrollTrigger.refresh();
    };
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      ScrollTrigger.removeEventListener("refreshInit", onRefreshInit);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={stageRef} className="relative w-full">
      {/* Hero + About sections without any overflow/clip-path/transform ancestors */}
      <HeroSection heroRef={heroRef} heroSlotRef={heroSlotRef} />
      <AboutSection aboutPhotoSlotRef={aboutSlotRef} />

      {/* Unclipped root layer for the single travelling portrait <img> */}
      <div className="pointer-events-none absolute inset-0 z-40">
        <div
          ref={photoMoverRef}
          style={{ perspective: "1200px" }}
          className="absolute top-0 left-0 w-[clamp(220px,20vw,340px)] aspect-[4/5]"
        >
          <div
            ref={photoCardRef}
            style={{
              transformStyle: "preserve-3d",
              willChange: "transform",
            }}
            className="relative w-full h-full rounded-[12px] overflow-hidden shadow-[0_22px_50px_rgba(10,10,10,0.22)] bg-surface"
          >
            <Image
              ref={photoImgRef}
              src="/images/portrait.jpg"
              alt="Portrait of Kartheek Akula"
              fill
              priority
              sizes="(max-width: 768px) 220px, (max-width: 1024px) 250px, 340px"
              className="object-cover object-[center_20%]"
              style={{ filter: "grayscale(100%)" }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
