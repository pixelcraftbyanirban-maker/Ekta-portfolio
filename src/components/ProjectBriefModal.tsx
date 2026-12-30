"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Clock, X } from "lucide-react";
import { PortfolioProject } from "@/data/projects";
import { GeometricGlyph } from "./GeometricGlyphs";
import { ProjectArtwork } from "./ProjectArtwork";

interface ProjectBriefModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

/**
 * Accessible preview dialog showing project deliverables, tools, and either
 * the external Behance link (Still Graphics) or coming-soon state (Motion Graphics).
 */
export function ProjectBriefModal({
  project,
  onClose,
}: ProjectBriefModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!project) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  if (!project) return null;

  const segmentLabel =
    project.segment === "still" ? "Still Graphics" : "Motion Graphics";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[46rem] bg-[var(--color-paper)] text-[var(--color-ink)] border border-[var(--color-ink)] shadow-2xl overflow-hidden max-h-[90svh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-ink-rule)]">
          <div className="flex items-center gap-2.5 text-[0.8125rem] text-[var(--color-ink-muted)]">
            <GeometricGlyph
              shape={project.glyph}
              color={project.accentColor}
              size={14}
            />
            <span>
              ({project.index}) {segmentLabel} · {project.category}
            </span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] -mr-2 cursor-pointer text-[var(--color-ink)] hover:text-[var(--color-blue)] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 aspect-[4/4.35] md:aspect-auto md:min-h-[22rem] border-b md:border-b-0 md:border-r border-[var(--color-ink-rule)]">
            <ProjectArtwork
              coverImage={project.coverImage}
              coverAlt={project.coverAlt}
              priority
            />
          </div>

          <div className="md:col-span-7 p-6 sm:p-7 flex flex-col justify-between gap-6">
            <div>
              <h2
                id="project-modal-title"
                className="m-0 text-[1.75rem] sm:text-[2rem] tracking-[-0.04em] leading-[1.05]"
              >
                {project.title}
              </h2>
              <p className="m-0 mt-1 font-serif italic text-[1.125rem] text-[var(--color-ink-muted)]">
                {project.subtitle}
              </p>

              <p className="m-0 mt-5 text-[0.9375rem] leading-[1.5] text-[var(--color-ink)]">
                {project.summary}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-[0.875rem]">
                <div>
                  <p className="m-0 text-[0.75rem] text-[var(--color-ink-muted)] mb-1.5">
                    (Deliverables)
                  </p>
                  <ul className="m-0 p-0 list-none space-y-1">
                    {project.deliverables.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="m-0 text-[0.75rem] text-[var(--color-ink-muted)] mb-1.5">
                    (Tools)
                  </p>
                  <ul className="m-0 p-0 list-none space-y-1">
                    {project.tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* External Behance or Motion Coming-Soon footer */}
            <div className="pt-4 border-t border-[var(--color-ink-rule)]">
              {project.externalUrl ? (
                <div className="space-y-2">
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full px-4 py-3 bg-[var(--color-ink)] text-[#f4f3ee] text-[0.875rem] hover:bg-[var(--color-blue)] transition-colors"
                  >
                    <span>Open project on Behance</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  {project.isLinkPlaceholder && (
                    <p className="m-0 text-[0.75rem] text-[var(--color-ink-muted)]">
                      Tip: Update{" "}
                      <code className="font-mono text-[var(--color-ink)]">
                        externalUrl
                      </code>{" "}
                      for{" "}
                      <code className="font-mono text-[var(--color-ink)]">
                        {project.id}
                      </code>{" "}
                      in{" "}
                      <code className="font-mono text-[var(--color-ink)]">
                        src/data/projects.ts
                      </code>{" "}
                      with your exact Behance case-study link.
                    </p>
                  )}
                </div>
              ) : (
                <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[var(--color-surface-media)] text-[var(--color-ink)] text-[0.875rem]">
                  <span className="inline-flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[var(--color-ink-muted)]" />
                    <span>Motion project link will be added soon</span>
                  </span>
                  <span className="font-serif italic text-[var(--color-ink-muted)]">
                    2026
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
