"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { features } from "@/config/features";
import { useSmoothScroll } from "@/components/providers/smooth-scroll-provider";

const NAV_ITEMS = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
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

    // If on a subpage (e.g. /work/[slug]), let normal navigation go to / or /#section
    if (pathname !== "/") {
      return;
    }

    e.preventDefault();
    scrollTo(href);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 px-6 py-6 sm:px-12 md:px-20 lg:px-32 mix-blend-difference pointer-events-none">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        <Link
          href={pathname === "/" ? "#" : "/"}
          onClick={(e) => handleScroll(e, "#")}
          className="font-sans text-[13px] tracking-[0.04em] text-white hover:text-accent transition-colors pointer-events-auto font-semibold"
          aria-label="Kartheek - Back to Top"
        >
          Kartheek
        </Link>

        {/* Inline Nav: Visible on all viewports when showMobileMenuButton is false */}
        <nav
          aria-label="Main Navigation"
          className={features.showMobileMenuButton ? "hidden sm:block" : "block"}
        >
          <ul className="flex items-center gap-4 sm:gap-8 md:gap-10 font-sans text-[13px] tracking-[0.06em] uppercase text-white">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <Link
                  href={pathname === "/" ? item.href : `/${item.href}`}
                  onClick={(e) => handleScroll(e, item.href)}
                  className="opacity-75 hover:opacity-100 transition-opacity duration-250 pointer-events-auto py-1 font-medium"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Toggle Button (gated behind features.showMobileMenuButton) */}
        {features.showMobileMenuButton && (
          <div className="sm:hidden pointer-events-auto">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="font-sans text-xs uppercase tracking-widest text-white hover:text-accent transition-colors py-1 cursor-pointer font-medium"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? "CLOSE" : "MENU"}
            </button>
          </div>
        )}
      </div>

      {/* Mobile Menu Dropdown (gated behind features.showMobileMenuButton) */}
      {features.showMobileMenuButton && mobileMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="sm:hidden pointer-events-auto mt-4 border border-line bg-cream p-6 shadow-2xl"
          style={{ mixBlendMode: "normal" }}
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
