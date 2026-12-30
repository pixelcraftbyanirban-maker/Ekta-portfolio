"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SiteHeader } from "./SiteHeader";
import { MenuDrawer } from "./MenuDrawer";

interface SiteShellProps {
  children: React.ReactNode;
}

/**
 * Coordinates the global dark backdrop + tilted paper page-stage drawer reveal.
 */
export function SiteShell({ children }: SiteShellProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement | null>(null);

  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const openMenu = useCallback(() => setIsMenuOpen(true), []);

  // Close drawer on browser history navigation (back/forward)
  useEffect(() => {
    const handlePopState = () => setIsMenuOpen(false);
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  return (
    <div className="relative min-h-svh w-full overflow-x-clip bg-[var(--color-ink)]">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <MenuDrawer
        isOpen={isMenuOpen}
        onClose={closeMenu}
        returnFocusRef={menuTriggerRef}
      />

      {/* Click-outside backdrop when menu is open */}
      {isMenuOpen && (
        <div
          aria-hidden="true"
          onClick={closeMenu}
          className="fixed inset-0 z-30 cursor-pointer bg-transparent"
        />
      )}

      <div
        className="page-stage relative z-20 flex flex-col justify-between"
        data-menu-open={isMenuOpen ? "true" : "false"}
        inert={isMenuOpen ? true : undefined}
      >
        <SiteHeader
          isMenuOpen={isMenuOpen}
          onOpenMenu={openMenu}
          menuTriggerRef={menuTriggerRef}
        />

        <main id="main-content" className="flex-1 flex flex-col">
          {children}
        </main>
      </div>
    </div>
  );
}
