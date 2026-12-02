"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
} from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

function getAnchorOffset(hash: string): number {
  switch (hash) {
    case "#about":
      return -24;
    case "#work":
    case "#contact":
    default:
      return 0;
  }
}

interface SmoothScrollProviderProps {
  children: React.ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const prevPathnameRef = useRef<string | null>(null);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, explicitOffset?: number) => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const offset =
        typeof explicitOffset === "number"
          ? explicitOffset
          : typeof target === "string" && target.startsWith("#")
            ? getAnchorOffset(target)
            : 0;

      if (lenisRef.current && !reducedMotion) {
        if (target === "#" || target === 0) {
          lenisRef.current.scrollTo(0, { duration: 1.1 });
          return;
        }
        lenisRef.current.scrollTo(target, { offset, duration: 1.1 });
        return;
      }

      // Native fallback when reduced motion is active or Lenis isn't mounted
      if (target === "#" || target === 0) {
        window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({
          top: Math.max(0, target + offset),
          behavior: reducedMotion ? "auto" : "smooth",
        });
        return;
      }

      const el =
        typeof target === "string" ? document.querySelector(target) : target;
      if (el instanceof HTMLElement) {
        const top =
          el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({
          top: Math.max(0, top),
          behavior: reducedMotion ? "auto" : "smooth",
        });
      }
    },
    []
  );

  useEffect(() => {
    // Strictly respect prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (mediaQuery.matches) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    const updateTicker = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateTicker);
    gsap.ticker.lagSmoothing(0);

    // Handle initial URL hash smoothly after layout/pin-spacers settle
    if (window.location.hash) {
      const initialHash = window.location.hash;
      requestAnimationFrame(() => {
        ScrollTrigger.refresh();
        const el = document.querySelector(initialHash);
        if (el instanceof HTMLElement) {
          lenis.scrollTo(el, {
            offset: getAnchorOffset(initialHash),
            duration: 1.1,
          });
        }
      });
    }

    // Intercept same-page hash anchor clicks so all #work / #about / #contact links use Lenis
    const handleAnchorClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href) return;

      const isRootHash = href === "#";
      const isHashOnly = href.startsWith("#") && href.length > 1;
      const isHomeHash =
        href.startsWith("/#") && window.location.pathname === "/";

      if (!isRootHash && !isHashOnly && !isHomeHash) return;

      const hash = isHomeHash ? href.slice(1) : href;
      if (hash === "#") {
        event.preventDefault();
        scrollTo(0);
        return;
      }

      const targetEl = document.querySelector(hash);
      if (targetEl instanceof HTMLElement) {
        event.preventDefault();
        scrollTo(targetEl, getAnchorOffset(hash));
      }
    };

    document.addEventListener("click", handleAnchorClick);

    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        gsap.ticker.remove(updateTicker);
        lenis.destroy();
        lenisRef.current = null;
      }
    };

    mediaQuery.addEventListener("change", handleMediaChange);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      mediaQuery.removeEventListener("change", handleMediaChange);
      gsap.ticker.remove(updateTicker);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [scrollTo]);

  // Refresh ScrollTrigger & align hash scroll when navigating back from /work/* routes
  useEffect(() => {
    const previousPath = prevPathnameRef.current;
    prevPathnameRef.current = pathname;

    if (previousPath === null || previousPath === pathname) return;

    let innerRaf = 0;
    let settleTimer = 0;

    const alignAfterRouteChange = () => {
      lenisRef.current?.resize();
      ScrollTrigger.refresh();
      lenisRef.current?.resize();

      const hash = window.location.hash;
      if (!hash) return;

      const target = document.querySelector(hash);
      if (target instanceof HTMLElement) {
        const anchor = (target.closest(".pin-spacer") as HTMLElement | null) ?? target;
        const targetTop = Math.max(
          0,
          anchor.getBoundingClientRect().top +
            window.scrollY +
            getAnchorOffset(hash)
        );
        if (lenisRef.current) {
          lenisRef.current.resize();
          lenisRef.current.scrollTo(targetTop, { immediate: true });
        } else {
          window.scrollTo({ top: targetTop, behavior: "auto" });
        }
      }
    };

    const outerRaf = requestAnimationFrame(() => {
      innerRaf = requestAnimationFrame(() => {
        alignAfterRouteChange();
        // Re-align cleanly once fonts/images finish settling so pin-spacers never cause a jump
        settleTimer = window.setTimeout(alignAfterRouteChange, 120);
      });
    });

    return () => {
      cancelAnimationFrame(outerRaf);
      cancelAnimationFrame(innerRaf);
      window.clearTimeout(settleTimer);
    };
  }, [pathname]);

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
