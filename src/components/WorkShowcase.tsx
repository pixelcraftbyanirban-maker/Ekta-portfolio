"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, Clock } from "lucide-react";
import {
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  WORK_SEGMENTS,
  WorkSegment,
} from "@/data/projects";
import { GeometricGlyph } from "./GeometricGlyphs";
import { ProjectArtwork } from "./ProjectArtwork";
import { ProjectBriefModal } from "./ProjectBriefModal";
import { SiteFooter } from "./SiteFooter";

type SegmentFilter = "all" | WorkSegment;

/**
 * Work Showcase inspired by kenyzachelin.com/en/work:
 * - Left: Editorial statement + 2-segment filter tabs (Still Graphics / Motion Graphics)
 * - Center: Warm stone showcase frame with smooth artwork & metadata transition
 * - Right: Interactive segmented index (Still Graphics: Logo, Poster, Branding -> Behance;
 *          Motion Graphics: 2 projects -> Link coming soon)
 * - Mobile/Tablet: Segmented editorial card showcase with direct action triggers
 */
export function WorkShowcase() {
  const [segmentFilter, setSegmentFilter] = useState<SegmentFilter>("all");
  const [activeId, setActiveId] = useState<string>(PORTFOLIO_PROJECTS[0].id);
  const [modalProject, setModalProject] = useState<PortfolioProject | null>(
    null
  );

  const visibleProjects = useMemo(() => {
    if (segmentFilter === "all") return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter((p) => p.segment === segmentFilter);
  }, [segmentFilter]);

  const activeProject = useMemo(() => {
    return (
      visibleProjects.find((p) => p.id === activeId) ??
      visibleProjects[0] ??
      PORTFOLIO_PROJECTS[0]
    );
  }, [visibleProjects, activeId]);

  const stillProjects = useMemo(
    () => visibleProjects.filter((p) => p.segment === "still"),
    [visibleProjects]
  );

  const motionProjects = useMemo(
    () => visibleProjects.filter((p) => p.segment === "motion"),
    [visibleProjects]
  );

  const handleSegmentChange = (next: SegmentFilter) => {
    setSegmentFilter(next);
    const firstMatch =
      next === "all"
        ? PORTFOLIO_PROJECTS[0]
        : PORTFOLIO_PROJECTS.find((p) => p.segment === next);
    if (firstMatch) setActiveId(firstMatch.id);
  };

  return (
    <div className="flex-1 flex flex-col justify-between">
      {/* Desktop 12-Column Swiss Single-Viewport Layout (lg and above) */}
      <section
        aria-label="Portfolio work index"
        className="hidden lg:grid swiss-grid flex-1 items-center py-8 xl:py-10 min-h-[calc(100svh-8.5rem)]"
      >
        {/* Left Columns (1-3): Editorial intro & Segment Controls */}
        <div className="col-span-3 self-start pt-6 pr-2 space-y-8">
          <p className="m-0 text-[0.9375rem] leading-[1.42] text-[var(--color-ink)] max-w-[16rem]">
            Selected graphic design and motion projects across branding,
            posters, logos, and commercial films—published on Behance.
          </p>

          <div
            role="tablist"
            aria-label="Filter projects by work segment"
            className="flex flex-col items-start gap-2.5 pt-2 border-t border-[var(--color-ink-rule)] max-w-[14rem]"
          >
            <span className="text-[0.75rem] text-[var(--color-ink-muted)] pt-2">
              (Segments)
            </span>
            {(
              [
                { id: "all", label: "All Works", count: "05" },
                { id: "still", label: "Still Graphics", count: "03" },
                { id: "motion", label: "Motion Graphics", count: "02" },
              ] as const
            ).map((tab) => {
              const selected = segmentFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => handleSegmentChange(tab.id)}
                  className={`w-full flex items-center justify-between py-1 text-[0.875rem] cursor-pointer transition-colors ${
                    selected
                      ? "text-[var(--color-ink)] underline underline-offset-4"
                      : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="font-serif italic text-[0.875rem]">
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Columns (4-6): Artwork Showcase + Parenthetical Metadata */}
        <div className="col-span-3 self-start pt-6">
          <div className="relative aspect-[4/4.35] w-full border border-[var(--color-ink-rule)] bg-[var(--color-surface-card)] overflow-hidden">
            {PORTFOLIO_PROJECTS.map((project, index) => {
              const isCurrent = project.id === activeProject.id;
              return (
                <div
                  key={project.id}
                  aria-hidden={!isCurrent}
                  className={`absolute inset-0 transition-all duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isCurrent
                      ? "opacity-100 scale-100 z-10"
                      : "opacity-0 scale-[0.95] pointer-events-none z-0"
                  }`}
                >
                  <ProjectArtwork
                    coverImage={project.coverImage}
                    coverAlt={project.coverAlt}
                    priority={index < 2}
                  />
                </div>
              );
            })}
          </div>

          <dl className="m-0 mt-3.5 space-y-1.5 text-[0.8125rem] leading-[1.35]">
            <div className="grid grid-cols-12 gap-2">
              <dt className="col-span-4 text-[var(--color-ink-muted)]">
                (Segment)
              </dt>
              <dd className="col-span-8 m-0 text-[var(--color-ink)]">
                {activeProject.segment === "still"
                  ? "Still Graphics"
                  : "Motion Graphics"}
              </dd>
            </div>
            <div className="grid grid-cols-12 gap-2">
              <dt className="col-span-4 text-[var(--color-ink-muted)]">
                (Category)
              </dt>
              <dd className="col-span-8 m-0 text-[var(--color-ink)]">
                {activeProject.category}
              </dd>
            </div>
            <div className="grid grid-cols-12 gap-2">
              <dt className="col-span-4 text-[var(--color-ink-muted)]">
                (Tools)
              </dt>
              <dd className="col-span-8 m-0 text-[var(--color-ink)]">
                {activeProject.tools.join(", ")}
              </dd>
            </div>
            <div className="grid grid-cols-12 gap-2">
              <dt className="col-span-4 text-[var(--color-ink-muted)]">
                (Link)
              </dt>
              <dd className="col-span-8 m-0 text-[var(--color-ink)]">
                {activeProject.externalUrl ? "Behance ↗" : "Coming soon"}
              </dd>
            </div>
          </dl>
        </div>

        {/* Right Columns (7-12): Two-Segment Interactive Index List */}
        <div className="col-span-6 self-start pt-4 pl-4 xl:pl-8">
          <div className="space-y-6">
            {stillProjects.length > 0 && (
              <div>
                <p className="m-0 mb-2 text-[0.75rem] text-[var(--color-ink-muted)]">
                  (01) Still Graphics — Logo · Poster · Branding
                </p>
                <ul className="m-0 p-0 list-none">
                  {stillProjects.map((project) => (
                    <IndexRow
                      key={project.id}
                      project={project}
                      isActive={activeProject.id === project.id}
                      onActivate={() => setActiveId(project.id)}
                      onInspect={() => setModalProject(project)}
                    />
                  ))}
                </ul>
              </div>
            )}

            {motionProjects.length > 0 && (
              <div>
                <p className="m-0 mb-2 text-[0.75rem] text-[var(--color-ink-muted)]">
                  (02) Motion Graphics — 02 Projects
                </p>
                <ul className="m-0 p-0 list-none">
                  {motionProjects.map((project) => (
                    <IndexRow
                      key={project.id}
                      project={project}
                      isActive={activeProject.id === project.id}
                      onActivate={() => setActiveId(project.id)}
                      onInspect={() => setModalProject(project)}
                    />
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Bottom Hairline Action Bar matching Keny Zachelin's "Open the project" */}
          <div className="mt-8 max-w-[24rem] space-y-2.5">
            {activeProject.externalUrl ? (
              <a
                href={activeProject.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-rule-link"
              >
                <span>
                  {activeProject.segment === "still"
                    ? `Open ${activeProject.category} on Behance`
                    : "Open Motion Reel on Behance"}
                </span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() => setModalProject(activeProject)}
                className="editorial-rule-link cursor-pointer text-left"
              >
                <span>Link coming soon — Preview concept</span>
                <Clock className="w-4 h-4" aria-hidden="true" />
              </button>
            )}

            <button
              type="button"
              onClick={() => setModalProject(activeProject)}
              className="inline-flex items-center min-h-[44px] text-[0.75rem] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)] underline underline-offset-4 cursor-pointer"
            >
              Read project brief &amp; deliverables
            </button>
          </div>
        </div>
      </section>

      {/* Mobile & Tablet Segmented Showcase (< lg) */}
      <section
        aria-label="Portfolio work showcase"
        className="lg:hidden swiss-grid py-6 space-y-8"
      >
        <div className="col-span-12 space-y-4">
          <p className="m-0 text-[0.9375rem] leading-[1.42] text-[var(--color-ink)]">
            Selected works across Still Graphics (Logo, Poster, Branding) and
            Motion Graphics (2 promotional brand films) on Behance.
          </p>

          <div
            role="tablist"
            aria-label="Filter mobile projects by segment"
            className="flex flex-wrap gap-2"
          >
            {(
              [
                { id: "all", label: "All (05)" },
                { id: "still", label: "Still Graphics (03)" },
                { id: "motion", label: "Motion Graphics (02)" },
              ] as const
            ).map((tab) => {
              const selected = segmentFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => handleSegmentChange(tab.id)}
                  className={`min-h-[44px] px-4 text-[0.875rem] border cursor-pointer transition-colors ${
                    selected
                      ? "bg-[var(--color-ink)] text-[#f4f3ee] border-[var(--color-ink)]"
                      : "bg-transparent text-[var(--color-ink)] border-[var(--color-ink-rule)] hover:border-[var(--color-ink)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Render segments cleanly */}
        <div className="col-span-12 space-y-12">
          {WORK_SEGMENTS.filter(
            (seg) => segmentFilter === "all" || segmentFilter === seg.id
          ).map((segment) => {
            const items = visibleProjects.filter(
              (p) => p.segment === segment.id
            );
            return (
              <div key={segment.id} className="space-y-5">
                <div className="pt-4 border-t border-[var(--color-ink-rule)]">
                  <p className="m-0 text-[0.75rem] text-[var(--color-ink-muted)]">
                    ({segment.code}) Segment
                  </p>
                  <h2 className="m-0 mt-1 text-[1.5rem] tracking-[-0.03em] text-[var(--color-ink)]">
                    {segment.label}
                  </h2>
                  <p className="m-0 mt-1 text-[0.875rem] text-[var(--color-ink-muted)]">
                    {segment.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {items.map((project) => (
                    <article
                      key={project.id}
                      className="flex flex-col border border-[var(--color-ink-rule)] bg-[var(--color-paper)]"
                    >
                      <div className="aspect-[4/4.3] w-full border-b border-[var(--color-ink-rule)]">
                        <ProjectArtwork
                          coverImage={project.coverImage}
                          coverAlt={project.coverAlt}
                        />
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 text-[0.75rem] text-[var(--color-ink-muted)] mb-1">
                            <GeometricGlyph
                              shape={project.glyph}
                              color={project.accentColor}
                              size={12}
                            />
                            <span>{project.category}</span>
                          </div>
                          <h3 className="m-0 text-[1.25rem] tracking-[-0.03em]">
                            {project.title}
                          </h3>
                          <p className="m-0 font-serif italic text-[0.9375rem] text-[var(--color-ink-muted)]">
                            {project.subtitle}
                          </p>
                          <p className="m-0 mt-2.5 text-[0.8125rem] text-[var(--color-ink-muted)]">
                            {project.tools.join(" · ")}
                          </p>
                        </div>

                        <div className="flex items-center justify-between gap-3 pt-3 border-t border-[var(--color-ink-rule)]">
                          {project.externalUrl ? (
                            <a
                              href={project.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 min-h-[44px] text-[0.875rem] text-[var(--color-ink)] underline underline-offset-4"
                            >
                              <span>View on Behance</span>
                              <ArrowUpRight className="w-4 h-4" />
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 text-[0.8125rem] text-[var(--color-ink-muted)]">
                              <Clock className="w-3.5 h-3.5" />
                              <span>Link coming soon</span>
                            </span>
                          )}

                          <button
                            type="button"
                            onClick={() => setModalProject(project)}
                            className="min-h-[44px] px-3 text-[0.8125rem] border border-[var(--color-ink-rule)] cursor-pointer hover:border-[var(--color-ink)]"
                          >
                            Brief
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <SiteFooter variant="light" />

      <ProjectBriefModal
        project={modalProject}
        onClose={() => setModalProject(null)}
      />
    </div>
  );
}

interface IndexRowProps {
  project: PortfolioProject;
  isActive: boolean;
  onActivate: () => void;
  onInspect: () => void;
}

function IndexRow({
  project,
  isActive,
  onActivate,
  onInspect,
}: IndexRowProps) {
  return (
    <li>
      <button
        type="button"
        onMouseEnter={onActivate}
        onFocus={onActivate}
        onClick={() => {
          onActivate();
          onInspect();
        }}
        aria-current={isActive ? "true" : undefined}
        className={`group w-full flex items-baseline gap-2.5 py-1 text-left cursor-pointer transition-colors duration-200 ${
          isActive
            ? "text-[var(--color-ink)]"
            : "text-[var(--color-ink-inactive)] hover:text-[var(--color-ink)]"
        }`}
      >
        {/* Colored geometric glyph that pops in for the active project */}
        <span
          className={`inline-flex items-center justify-center shrink-0 glyph-spring ${
            isActive
              ? "w-4 opacity-100 scale-100 rotate-90"
              : "w-0 opacity-0 scale-50 rotate-0 overflow-hidden"
          }`}
        >
          <GeometricGlyph
            shape={project.glyph}
            color={project.accentColor}
            size={15}
          />
        </span>

        <span className="text-[clamp(1.75rem,2.85vw,2.75rem)] leading-[1.06] tracking-[-0.045em] font-medium">
          {project.title}
        </span>

        <span
          className={`font-serif italic font-normal text-[1rem] xl:text-[1.125rem] tracking-normal whitespace-nowrap transition-all duration-200 ${
            isActive
              ? "opacity-100 translate-x-0 text-[var(--color-ink-muted)]"
              : "opacity-0 -translate-x-2 pointer-events-none"
          }`}
        >
          {project.subtitle}
        </span>
      </button>
    </li>
  );
}
