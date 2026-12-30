"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROFILE } from "@/data/profile";

interface SiteFooterProps {
  variant?: "light" | "dark";
}

export function SiteFooter({ variant = "light" }: SiteFooterProps) {
  const pathname = usePathname();
  const isDark = variant === "dark";

  const textMuted = isDark
    ? "text-[#f4f3ee]/65"
    : "text-[var(--color-ink-muted)]";

  return (
    <footer
      className={`swiss-grid py-5 text-[0.8125rem] leading-none ${textMuted}`}
    >
      <div className="col-span-6 flex items-center gap-4">
        <span>
          {pathname === "/about"
            ? `${PROFILE.name} — ${PROFILE.cityShort}`
            : "©2026"}
        </span>
      </div>
      <div className="col-span-6 flex items-center justify-end gap-5">
        {pathname !== "/about" ? (
          <>
            <Link
              href="/work"
              className="hover:text-[var(--color-ink)] transition-colors hidden sm:inline"
            >
              Work
            </Link>
            <Link
              href="/about"
              className="hover:text-[var(--color-ink)] transition-colors hidden sm:inline"
            >
              About
            </Link>
            <span className="sm:hidden">{PROFILE.cityShort}</span>
          </>
        ) : (
          <span>©2026</span>
        )}
      </div>
    </footer>
  );
}
