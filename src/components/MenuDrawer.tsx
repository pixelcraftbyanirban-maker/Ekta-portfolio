"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PROFILE } from "@/data/profile";
import { GeometricGlyph, ShapeType } from "./GeometricGlyphs";

interface MenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  returnFocusRef: React.RefObject<HTMLButtonElement | null>;
}

const NAV_ITEMS: {
  href: string;
  label: string;
  index: string;
  shape: ShapeType;
  color: string;
}[] = [
  { href: "/", label: "Home", index: "01", shape: "square", color: "#0a2fff" },
  { href: "/work", label: "Work", index: "02", shape: "arch", color: "#ff3b14" },
  { href: "/about", label: "About", index: "03", shape: "triangle", color: "#ffb703" },
];

export function MenuDrawer({
  isOpen,
  onClose,
  returnFocusRef,
}: MenuDrawerProps) {
  const pathname = usePathname();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        returnFocusRef.current?.focus();
        return;
      }

      // Simple focus trap inside drawer
      if (event.key === "Tab" && drawerRef.current) {
        const focusables = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, returnFocusRef]);

  const handleClose = () => {
    onClose();
    window.setTimeout(() => {
      returnFocusRef.current?.focus();
    }, 50);
  };

  return (
    <aside
      ref={drawerRef}
      id="site-navigation-drawer"
      aria-label="Site navigation"
      aria-hidden={!isOpen}
      inert={!isOpen ? true : undefined}
      className={`fixed inset-y-0 right-0 z-40 w-[19rem] sm:w-[29rem] xl:w-[34rem] flex flex-col justify-between px-6 sm:px-10 py-6 md:py-7 text-[#f4f3ee] transition-opacity duration-300 ${
        isOpen
          ? "opacity-100 pointer-events-auto"
          : "opacity-0 pointer-events-none"
      }`}
    >
      {/* Top bar inside drawer */}
      <div className="flex items-center justify-between">
        <span className="text-[0.8125rem] text-[#f4f3ee]/55">
          (Navigation)
        </span>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={handleClose}
          className="inline-flex items-center gap-2 min-h-[44px] px-2 -mr-2 text-[0.9375rem] text-[#f4f3ee] cursor-pointer hover:opacity-75 transition-opacity"
        >
          <span>Close</span>
          <span className="menu-square" aria-hidden="true" />
        </button>
      </div>

      {/* Main oversized editorial links */}
      <nav aria-label="Main pages" className="my-auto py-8">
        <ul className="m-0 p-0 list-none flex flex-col gap-3 sm:gap-4">
          {NAV_ITEMS.map((item, i) => {
            const isActive = pathname === item.href;
            return (
              <li
                key={item.href}
                style={{
                  transitionDelay: isOpen ? `${90 + i * 55}ms` : "0ms",
                }}
                className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-4 opacity-0"
                }`}
              >
                <Link
                  href={item.href}
                  onClick={onClose}
                  className={`group inline-flex items-baseline gap-3 text-[2.75rem] sm:text-[3.75rem] lg:text-[4.25rem] leading-[0.95] tracking-[-0.045em] transition-colors ${
                    isActive
                      ? "text-[#f4f3ee]"
                      : "text-[#f4f3ee]/40 hover:text-[#f4f3ee]"
                  }`}
                >
                  <span
                    className={`inline-flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] ${
                      isActive
                        ? "w-4 sm:w-5 opacity-100 scale-100"
                        : "w-0 opacity-0 scale-50 group-hover:w-4 sm:group-hover:w-5 group-hover:opacity-100 group-hover:scale-100"
                    }`}
                  >
                    <GeometricGlyph
                      shape={item.shape}
                      color={item.color}
                      size={18}
                    />
                  </span>
                  <span>{item.label}</span>
                  <span className="font-serif italic text-[1.125rem] sm:text-[1.375rem] tracking-normal text-[#f4f3ee]/60">
                    {item.index}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Bottom drawer metadata grid */}
      <div className="grid grid-cols-2 gap-x-6 gap-y-5 pt-6 border-t border-white/12 text-[0.8125rem] leading-snug">
        <div>
          <p className="m-0 text-[#f4f3ee]/50 mb-1">Segments</p>
          <p className="m-0 text-[#f4f3ee]">Still &amp; Motion Graphics</p>
        </div>
        <div>
          <p className="m-0 text-[#f4f3ee]/50 mb-1">Education</p>
          <p className="m-0 text-[#f4f3ee]">Jadavpur University</p>
        </div>
        <div>
          <p className="m-0 text-[#f4f3ee]/50 mb-1">Say hello</p>
          <a
            href={`mailto:${PROFILE.contact.email}`}
            className="text-[#f4f3ee] underline underline-offset-4 hover:text-[#ffb703] transition-colors break-all"
          >
            {PROFILE.contact.email}
          </a>
        </div>
        <div>
          <p className="m-0 text-[#f4f3ee]/50 mb-1">Elsewhere</p>
          <a
            href={PROFILE.contact.behanceProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#f4f3ee] underline underline-offset-4 hover:text-[#00a6e8] transition-colors"
          >
            Behance ↗
          </a>
        </div>
      </div>
    </aside>
  );
}
