"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BrandMark } from "./GeometricGlyphs";
import { LiveKolkataClock } from "./LiveKolkataClock";

interface SiteHeaderProps {
  isMenuOpen: boolean;
  onOpenMenu: () => void;
  menuTriggerRef: React.RefObject<HTMLButtonElement | null>;
}

function getHeaderContext(pathname: string) {
  if (pathname === "/work") {
    return {
      mode: "section" as const,
      paren: "(Work)",
      title: "05 projects",
    };
  }
  if (pathname === "/about") {
    return {
      mode: "section" as const,
      paren: "(About)",
      title: "Ekta Sengupta",
    };
  }
  return {
    mode: "home" as const,
  };
}

export function SiteHeader({
  isMenuOpen,
  onOpenMenu,
  menuTriggerRef,
}: SiteHeaderProps) {
  const pathname = usePathname();
  const context = getHeaderContext(pathname);

  return (
    <header className="swiss-grid items-center py-4 md:py-5 text-[0.875rem] md:text-[0.9375rem] leading-none">
      {/* Left: Geometric Brand Mark */}
      <div className="col-span-4 md:col-span-3 flex items-center">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 py-1 transition-opacity hover:opacity-80"
          aria-label="Ekta Sengupta — Home"
        >
          <BrandMark />
        </Link>
      </div>

      {/* Center: Contextual page indicator (desktop / tablet) */}
      <div className="col-span-5 md:col-span-6 hidden sm:flex items-center gap-6 lg:gap-12">
        {context.mode === "home" ? (
          <>
            <p className="m-0 whitespace-nowrap">
              <span className="text-[var(--color-ink)]">Ekta Sengupta</span>
              <span className="text-[var(--color-ink-muted)]">
                {" "}
                — Graphic designer
              </span>
            </p>
            <p className="m-0 hidden lg:block whitespace-nowrap">
              <span className="text-[var(--color-ink)]">Kolkata, India</span>
              <span className="text-[var(--color-ink-muted)]"> — </span>
              <LiveKolkataClock />
            </p>
          </>
        ) : (
          <p className="m-0 whitespace-nowrap">
            <span className="text-[var(--color-ink-muted)]">
              {context.paren}
            </span>{" "}
            <span className="text-[var(--color-ink)]">{context.title}</span>
          </p>
        )}
      </div>

      {/* Right: Menu trigger */}
      <div className="col-span-8 sm:col-span-3 flex items-center justify-end gap-4">
        <nav
          aria-label="Primary quick links"
          className="hidden md:flex items-center gap-5 mr-2 text-[0.875rem]"
        >
          <Link
            href="/work"
            className={`transition-colors ${
              pathname === "/work"
                ? "text-[var(--color-ink)] underline underline-offset-4"
                : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
            }`}
          >
            Work
          </Link>
          <Link
            href="/about"
            className={`transition-colors ${
              pathname === "/about"
                ? "text-[var(--color-ink)] underline underline-offset-4"
                : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
            }`}
          >
            About
          </Link>
        </nav>

        <button
          ref={menuTriggerRef}
          type="button"
          onClick={onOpenMenu}
          aria-expanded={isMenuOpen}
          aria-controls="site-navigation-drawer"
          className="inline-flex items-center gap-2 min-h-[44px] pl-3 pr-1 -mr-1 text-[var(--color-ink)] cursor-pointer transition-opacity hover:opacity-75"
        >
          <span>Menu</span>
          <span className="menu-square" aria-hidden="true" />
        </button>
      </div>
    </header>
  );
}
