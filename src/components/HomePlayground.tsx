"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { PROFILE } from "@/data/profile";
import { SiteFooter } from "./SiteFooter";

gsap.registerPlugin(useGSAP);

const MOSAIC_COLORS = [
  "#0a2fff",
  "#ff3b14",
  "#ffb703",
  "#ff9bea",
  "#00a6e8",
  "#0e0e0e",
  "#f4f3ee",
];

/**
 * Home playground inspired by kenyzachelin.com/en:
 * - Taut interactive wire with hanging Bauhaus character whose eyes track cursor/tap
 * - Left (Introduction) block + Ekta's quote & primary navigation rules
 * - Monumental "Graphic design" mixed sans + italic serif headline
 * - Bottom geometric mosaic strip
 */
export function HomePlayground() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mascotGroupRef = useRef<SVGGElement | null>(null);
  const leftPupilRef = useRef<SVGCircleElement | null>(null);
  const rightPupilRef = useRef<SVGCircleElement | null>(null);
  const [tapCount, setTapCount] = useState(0);

  useGSAP(
    () => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (!reducedMotion) {
        gsap.from("[data-hero-reveal]", {
          y: 18,
          opacity: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        });
      }
    },
    { scope: containerRef }
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    const mascot = mascotGroupRef.current;
    const leftPupil = leftPupilRef.current;
    const rightPupil = rightPupilRef.current;
    if (!mascot || !leftPupil || !rightPupil) return;

    gsap.set(mascot, { rotation: -3, svgOrigin: "55 8" });

    const rotTo = gsap.quickTo(mascot, "rotation", {
      duration: 0.85,
      ease: "elastic.out(1, 0.45)",
    });
    const xTo = gsap.quickTo(mascot, "x", {
      duration: 0.75,
      ease: "power3.out",
    });
    const lxTo = gsap.quickTo(leftPupil, "cx", { duration: 0.22 });
    const lyTo = gsap.quickTo(leftPupil, "cy", { duration: 0.22 });
    const rxTo = gsap.quickTo(rightPupil, "cx", { duration: 0.22 });
    const ryTo = gsap.quickTo(rightPupil, "cy", { duration: 0.22 });

    const handlePointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / Math.max(rect.width, 1) - 0.5;
      const ny = (event.clientY - rect.top) / Math.max(rect.height, 1) - 0.35;

      rotTo(nx * -12);
      xTo(nx * 14);
      lxTo(46 + Math.max(-2.6, Math.min(2.6, nx * 6)));
      lyTo(59 + Math.max(-2.4, Math.min(2.4, ny * 5)));
      rxTo(64 + Math.max(-2.6, Math.min(2.6, nx * 6)));
      ryTo(59 + Math.max(-2.4, Math.min(2.4, ny * 5)));
    };

    const handlePointerLeave = () => {
      rotTo(-3);
      xTo(0);
      lxTo(46);
      lyTo(59);
      rxTo(64);
      ryTo(59);
    };

    container.addEventListener("pointermove", handlePointerMove);
    container.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, []);

  const handleMascotTap = () => {
    setTapCount((c) => c + 1);
    const mascot = mascotGroupRef.current;
    if (!mascot) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.fromTo(
      mascot,
      { rotation: tapCount % 2 === 0 ? 11 : -13 },
      {
        rotation: -3,
        duration: 1.15,
        ease: "elastic.out(1, 0.35)",
      }
    );
  };

  // Deterministic mosaic strip along bottom edge
  const stripTiles = Array.from({ length: 48 }, (_, idx) => {
    const color =
      MOSAIC_COLORS[(idx * 7 + (idx % 3) * 2) % MOSAIC_COLORS.length];
    return { id: idx, color, visible: idx % 5 !== 0 };
  });

  return (
    <div
      ref={containerRef}
      className="relative flex-1 flex flex-col justify-between overflow-hidden"
    >
      {/* Top interactive wire & hanging mascot */}
      <div className="relative w-full pt-1 sm:pt-2">
        {/* Taut wire anchored from the right so the knot aligns at every viewport */}
        <div
          aria-hidden="true"
          className="absolute left-0 right-0 top-[28px] sm:top-[34px] h-[1px] bg-[var(--color-ink)] rotate-[0.45deg] origin-right pointer-events-none"
        />

        {/* Hanging geometric mascot positioned cleanly on the right third */}
        <div className="relative flex justify-end pr-[7%] sm:pr-[12%] md:pr-[16%] pt-[20px] sm:pt-[24px]">
          <svg
            viewBox="0 0 110 164"
            className="w-[86px] sm:w-[112px] md:w-[126px] h-auto overflow-visible select-none"
            role="img"
            aria-label="Interactive geometric design mascot hanging on a wire"
          >
            <g
              ref={mascotGroupRef}
              onClick={handleMascotTap}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleMascotTap();
                }
              }}
              tabIndex={0}
              role="button"
              aria-label="Give the geometric studio mascot a gentle swing"
              className="cursor-pointer focus-visible:outline-none"
            >
              {/* Hanging thread */}
              <line
                x1="55"
                y1="8"
                x2="55"
                y2="42"
                stroke="#0e0e0e"
                strokeWidth="1.35"
              />
              {/* Pink knot */}
              <rect x="50.5" y="3.5" width="9" height="9" fill="#ff9bea" />

              {/* Blue square head */}
              <rect x="25" y="42" width="60" height="58" fill="#0a2fff" />

              {/* Eyes */}
              <circle cx="46" cy="59" r="7.5" fill="#f4f3ee" />
              <circle cx="64" cy="59" r="7.5" fill="#f4f3ee" />
              <circle ref={leftPupilRef} cx="46" cy="59" r="3.6" fill="#0e0e0e" />
              <circle ref={rightPupilRef} cx="64" cy="59" r="3.6" fill="#0e0e0e" />

              {/* Rosy blush */}
              <ellipse cx="39" cy="71" rx="4.2" ry="2.2" fill="#ff9bea" />
              <ellipse cx="71" cy="71" rx="4.2" ry="2.2" fill="#ff9bea" />

              {/* Smile */}
              <path
                d="M 48 70 Q 55 77 62 70"
                stroke="#0e0e0e"
                strokeWidth="2.4"
                strokeLinecap="round"
                fill="none"
              />

              {/* Marigold semicircle body */}
              <path d="M 7 154 A 48 48 0 0 1 103 154 Z" fill="#ffb703" />

              {/* Subtle pen nib / studio detail on collar */}
              <path d="M 51 101 L 59 101 L 55 111 Z" fill="#ff3b14" />
            </g>
          </svg>
        </div>
      </div>

      {/* Middle editorial intro row */}
      <section
        aria-label="Introduction"
        className="swiss-grid items-start mt-1 sm:-mt-24 md:-mt-28 relative z-10"
      >
        <div
          data-hero-reveal
          className="col-span-12 sm:col-span-7 md:col-span-5 lg:col-span-4"
        >
          <p className="m-0 text-[0.8125rem] text-[var(--color-ink-muted)] mb-2">
            (Introduction)
          </p>
          <p className="m-0 text-[1rem] md:text-[1.0625rem] leading-[1.4] text-[var(--color-ink)] mb-3.5">
            {PROFILE.introShort}
          </p>
          <blockquote className="m-0 font-serif italic text-[1.0625rem] md:text-[1.1875rem] leading-[1.35] text-[var(--color-ink)]/85 mb-5">
            &ldquo;{PROFILE.quote}&rdquo;
          </blockquote>

          <div className="grid grid-cols-2 gap-4 max-w-[22rem]">
            <Link href="/work" className="editorial-rule-link">
              <span>Explore Work</span>
              <span aria-hidden="true">05 →</span>
            </Link>
            <Link href="/about" className="editorial-rule-link">
              <span>About &amp; Skills</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom monumental headline + footer */}
      <div className="mt-auto pt-4 sm:pt-6">
        <div className="swiss-grid items-end">
          <div className="col-span-12">
            <p
              data-hero-reveal
              className="m-0 mb-1.5 text-[0.8125rem] sm:hidden text-[var(--color-ink-muted)]"
            >
              {PROFILE.role} · {PROFILE.cityShort}
            </p>
            <h1
              data-hero-reveal
              className="m-0 font-medium tracking-[-0.065em] leading-[0.86] text-[clamp(3.15rem,11.6vw,12rem)] text-[var(--color-ink)] select-none"
            >
              <span>Graphic</span>{" "}
              <span className="font-serif italic font-normal tracking-[-0.03em]">
                design
              </span>
            </h1>
          </div>
        </div>

        <SiteFooter variant="light" />

        {/* Signature bottom colorful pixel accent bar */}
        <div
          aria-hidden="true"
          className="w-full grid grid-cols-24 sm:grid-cols-48 h-2.5 overflow-hidden border-t border-[var(--color-ink-rule)]"
        >
          {stripTiles.map((tile) => (
            <span
              key={tile.id}
              style={{
                backgroundColor: tile.visible ? tile.color : "transparent",
              }}
              className="block h-full w-full"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
