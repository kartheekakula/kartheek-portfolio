"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { content } from "@/data/content";
import { features } from "@/config/features";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";

/** Editable top-left header tagline (defaults to content.headerTagline) */
export const HEADER_TAGLINE = content.headerTagline;

const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "Info", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function TopNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { scrollTo } = useSmoothScroll();

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    setMobileMenuOpen(false);

    // On subpages (e.g. /work/[slug]), allow Next.js navigation to / or /#section
    if (pathname !== "/") {
      return;
    }

    e.preventDefault();
    scrollTo(href);
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-30 py-[3vh] px-[3vw] pointer-events-none select-none">
      <div className="w-full flex flex-col items-start gap-[0.6rem] min-[481px]:flex-row min-[481px]:items-center min-[481px]:justify-between">
        {/* Top-left: Small uppercase tagline (or wordmark if showHeaderLogo is enabled) */}
        {features.showHeaderLogo ? (
          <Link
            href={pathname === "/" ? "#" : "/"}
            onClick={(e) => handleScroll(e, "#")}
            className="font-sans text-[13px] tracking-[0.04em] text-ink hover:text-accent transition-colors pointer-events-auto font-semibold"
            aria-label="Kartheek - Back to Top"
          >
            {content.name}
          </Link>
        ) : (
          <span className="font-sans text-[12px] leading-[18px] font-extrabold tracking-[0.04em] uppercase text-ink pointer-events-auto">
            {HEADER_TAGLINE}
          </span>
        )}

        {/* Inline Nav: Work, Info, Contact */}
        <nav
          aria-label="Main Navigation"
          className={
            features.showMobileMenuButton ? "hidden min-[481px]:block" : "block"
          }
        >
          <ul className="flex flex-wrap items-center gap-[0.9rem] min-[481px]:gap-[1rem] md:gap-[1.8rem] font-sans text-[13px] leading-[19.5px] tracking-[0.06em] uppercase text-ink">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={pathname === "/" ? item.href : `/${item.href}`}
                  onClick={(e) => handleScroll(e, item.href)}
                  className="block font-medium text-ink opacity-75 hover:opacity-100 transition-opacity duration-250 ease-out pointer-events-auto"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Toggle Button (kept behind features.showMobileMenuButton) */}
        {features.showMobileMenuButton && (
          <div className="min-[481px]:hidden pointer-events-auto">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="font-sans text-xs uppercase tracking-widest text-ink hover:text-accent transition-colors py-1 cursor-pointer font-medium"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? "CLOSE" : "MENU"}
            </button>
          </div>
        )}
      </div>

      {/* Mobile Menu Dropdown (kept behind features.showMobileMenuButton) */}
      {features.showMobileMenuButton && mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="min-[481px]:hidden pointer-events-auto mt-4 border border-line bg-cream p-6 shadow-2xl"
        >
          <ul className="flex flex-col gap-4 font-sans text-sm tracking-wide text-muted">
            {NAV_ITEMS.map((item) => (
              <li key={item.label} className="border-b border-line/40 pb-2">
                <Link
                  href={pathname === "/" ? item.href : `/${item.href}`}
                  onClick={(e) => handleScroll(e, item.href)}
                  className="hover:text-ink transition-colors block font-medium"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
