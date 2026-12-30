"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { GeometricGlyph } from "./GeometricGlyphs";
import { PixelWaveCanvas } from "./PixelWaveCanvas";
import { SiteFooter } from "./SiteFooter";

/**
 * About dossier inspired by kenyzachelin.com/en/about:
 * - Upper light paper section with interactive 4-pillar capability selector (left),
 *   Ekta's portrait in the upper center, and Profile + Quote (right)
 * - Clean Swiss 12-column bands for Education, Technical Skills, Creative Skills,
 *   Personal Strengths, Personal Interests & Location
 * - Lower dark ink section with animated Bauhaus pixel-wave canvas + footer
 */
export function AboutInteractiveDossier() {
  const [activePillarId, setActivePillarId] = useState<string | null>(null);

  const selectedPillar =
    PROFILE.pillars.find((p) => p.id === activePillarId) ?? null;

  return (
    <div className="flex-1 flex flex-col justify-between">
      {/* Upper Light Paper Section */}
      <div className="pt-8 md:pt-14 pb-16 md:pb-24 space-y-16 md:space-y-24">
        {/* Top split: Interactive Pillars (left) + Portrait (upper center) + Profile / Spotlight (right) */}
        <section
          aria-label="Profile and creative pillars"
          className="swiss-grid gap-y-10 items-start"
        >
          {/* Left: 4 clickable creative pillars */}
          <div className="col-span-12 lg:col-span-4 order-3 lg:order-1">
            <p className="m-0 text-[0.8125rem] text-[var(--color-ink-muted)] mb-5">
              (What I explore)
            </p>
            <ul className="m-0 p-0 list-none flex flex-col gap-3.5">
              {PROFILE.pillars.map((pillar) => {
                const isSelected = activePillarId === pillar.id;
                const isDimmed = activePillarId !== null && !isSelected;

                return (
                  <li key={pillar.id}>
                    <button
                      type="button"
                      onClick={() =>
                        setActivePillarId(isSelected ? null : pillar.id)
                      }
                      aria-pressed={isSelected}
                      className={`group flex items-center gap-3.5 text-left text-[1.0625rem] sm:text-[1.1875rem] tracking-[-0.02em] py-1 min-h-[44px] cursor-pointer transition-opacity ${
                        isDimmed
                          ? "opacity-45 hover:opacity-85"
                          : "opacity-100"
                      }`}
                    >
                      <span className="transition-transform duration-300 ease-[cubic-bezier(0.3,1.6,0.5,1)] group-hover:scale-110">
                        <GeometricGlyph
                          shape={pillar.glyph}
                          color={pillar.color}
                          size={16}
                        />
                      </span>
                      <span
                        className={
                          isSelected ? "underline underline-offset-4" : ""
                        }
                      >
                        {pillar.title}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Upper Center: Ekta Sengupta Portrait */}
          <div className="col-span-12 sm:col-span-5 lg:col-span-3 order-1 lg:order-2 flex flex-col items-center sm:items-start">
            <div className="w-full max-w-[16rem] sm:max-w-none">
              <p className="m-0 text-[0.8125rem] text-[var(--color-ink-muted)] mb-5">
                (Portrait)
              </p>
              <div className="relative aspect-square w-full border border-[var(--color-ink-rule)] bg-[var(--color-ink)] overflow-hidden">
                <Image
                  src={PROFILE.portraitImage}
                  alt={PROFILE.portraitAlt}
                  fill
                  priority
                  sizes="(min-width: 1024px) 22vw, (min-width: 640px) 38vw, 256px"
                  className="object-cover object-top select-none"
                />
              </div>
              <dl className="m-0 mt-3 space-y-1 text-[0.8125rem] leading-[1.35]">
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 text-[var(--color-ink-muted)]">
                    (Name)
                  </dt>
                  <dd className="col-span-8 m-0 text-[var(--color-ink)]">
                    {PROFILE.name}
                  </dd>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <dt className="col-span-4 text-[var(--color-ink-muted)]">
                    (Base)
                  </dt>
                  <dd className="col-span-8 m-0 text-[var(--color-ink)]">
                    {PROFILE.cityShort}
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Right: Editorial Profile (or Selected Pillar details) */}
          <div className="col-span-12 sm:col-span-7 lg:col-span-5 order-2 lg:order-3 lg:pl-4">
            {selectedPillar ? (
              <div className="max-w-[44rem]">
                <div className="flex items-center justify-between gap-4 mb-5">
                  <p className="m-0 text-[0.8125rem] text-[var(--color-ink-muted)]">
                    ({selectedPillar.index}) {selectedPillar.title}
                  </p>
                  <button
                    type="button"
                    onClick={() => setActivePillarId(null)}
                    className="inline-flex items-center min-h-[44px] text-[0.8125rem] text-[var(--color-ink)] underline underline-offset-4 cursor-pointer hover:text-[var(--color-blue)]"
                  >
                    Back to profile
                  </button>
                </div>

                <h2 className="m-0 text-[1.5rem] sm:text-[2rem] md:text-[2.25rem] leading-[1.18] tracking-[-0.03em] text-[var(--color-ink)] mb-6">
                  {selectedPillar.summary}
                </h2>

                <div className="flex flex-wrap gap-2">
                  {selectedPillar.tools.map((tool) => (
                    <span
                      key={tool}
                      className="inline-flex items-center px-3 py-1.5 text-[0.8125rem] bg-[var(--color-surface-media)] text-[var(--color-ink)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ) : (
              <div className="max-w-[46rem]">
                <p className="m-0 text-[0.8125rem] text-[var(--color-ink-muted)] mb-5">
                  (Profile)
                </p>
                <div className="space-y-4 text-[1.0625rem] lg:text-[1.125rem] leading-[1.45] tracking-[-0.015em] text-[var(--color-ink)]">
                  {PROFILE.bioParagraphs.map((paragraph, idx) => (
                    <p key={idx} className="m-0">
                      {paragraph}
                    </p>
                  ))}
                </div>

                <blockquote className="m-0 mt-7 pt-6 border-t border-[var(--color-ink-rule)] font-serif italic text-[1.375rem] sm:text-[1.625rem] leading-[1.3] text-[var(--color-ink)]">
                  &ldquo;{PROFILE.quote}&rdquo;
                </blockquote>
              </div>
            )}
          </div>
        </section>

        {/* Band 2: Education + Personal Details */}
        <section
          aria-label="Education and personal details"
          className="swiss-grid pt-10 border-t border-[var(--color-ink-rule)] gap-y-10"
        >
          <div className="col-span-12 md:col-span-5">
            <p className="m-0 text-[0.8125rem] text-[var(--color-ink-muted)] mb-5">
              (Education)
            </p>
            <div className="space-y-6">
              {PROFILE.education.map((edu) => (
                <div key={edu.institution} className="max-w-[26rem]">
                  <div className="flex items-baseline justify-between gap-4">
                    <h2 className="m-0 text-[1.125rem] sm:text-[1.25rem] tracking-[-0.02em] text-[var(--color-ink)]">
                      {edu.institution}
                    </h2>
                    <span className="font-serif italic text-[0.9375rem] text-[var(--color-ink-muted)]">
                      {edu.periodLabel}
                    </span>
                  </div>
                  <p className="m-0 mt-1 text-[0.9375rem] text-[var(--color-ink-muted)]">
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-12 md:col-span-7">
            <p className="m-0 text-[0.8125rem] text-[var(--color-ink-muted)] mb-5">
              (Personal details)
            </p>
            <dl className="m-0 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 text-[0.9375rem]">
              <div>
                <dt className="text-[0.8125rem] text-[var(--color-ink-muted)] mb-1">
                  Full Name
                </dt>
                <dd className="m-0 text-[var(--color-ink)]">{PROFILE.name}</dd>
              </div>
              <div>
                <dt className="text-[0.8125rem] text-[var(--color-ink-muted)] mb-1">
                  Discipline
                </dt>
                <dd className="m-0 text-[var(--color-ink)]">{PROFILE.role}</dd>
              </div>
              <div>
                <dt className="text-[0.8125rem] text-[var(--color-ink-muted)] mb-1">
                  Location
                </dt>
                <dd className="m-0 text-[var(--color-ink)]">
                  {PROFILE.location}
                </dd>
              </div>
              <div>
                <dt className="text-[0.8125rem] text-[var(--color-ink-muted)] mb-1">
                  Portfolio
                </dt>
                <dd className="m-0">
                  <Link
                    href="/work"
                    className="inline-flex items-center min-h-[44px] -my-2 text-[var(--color-ink)] underline underline-offset-4 hover:text-[var(--color-blue)]"
                  >
                    Explore Still &amp; Motion Works →
                  </Link>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        {/* Band 3: Technical Skills (3 structured tracks) */}
        <section
          aria-label="Technical skills"
          className="swiss-grid pt-10 border-t border-[var(--color-ink-rule)] gap-y-8"
        >
          <div className="col-span-12 md:col-span-5">
            <p className="m-0 text-[0.8125rem] text-[var(--color-ink-muted)] mb-2">
              (Technical skills)
            </p>
            <h2 className="m-0 text-[1.5rem] sm:text-[1.75rem] tracking-[-0.03em] leading-[1.15] text-[var(--color-ink)] max-w-[20rem]">
              Tools across{" "}
              <span className="font-serif italic font-normal">
                graphic, 3D &amp; motion
              </span>{" "}
              workflows.
            </h2>
          </div>

          <div className="col-span-12 md:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8">
            {PROFILE.technicalSkills.map((group) => (
              <div key={group.category}>
                <h3 className="m-0 text-[0.875rem] text-[var(--color-ink-muted)] mb-3 leading-snug">
                  {group.category}
                </h3>
                <ul className="m-0 p-0 list-none space-y-2 text-[0.9375rem] text-[var(--color-ink)]">
                  {group.tools.map((tool) => (
                    <li key={tool} className="flex items-center gap-2">
                      <span
                        className="inline-block w-1.5 h-1.5 bg-[var(--color-ink)]"
                        aria-hidden="true"
                      />
                      <span>{tool}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Band 4: Creative Skills, Strengths, and Personal Interests */}
        <section
          aria-label="Creative skills, strengths and personal interests"
          className="swiss-grid pt-10 border-t border-[var(--color-ink-rule)] gap-y-10"
        >
          <div className="col-span-12 sm:col-span-6 lg:col-span-4">
            <p className="m-0 text-[0.8125rem] text-[var(--color-ink-muted)] mb-4">
              (Creative skills)
            </p>
            <ul className="m-0 p-0 list-none space-y-2 text-[0.9375rem] text-[var(--color-ink)]">
              {PROFILE.creativeSkills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 sm:col-span-6 lg:col-span-4">
            <p className="m-0 text-[0.8125rem] text-[var(--color-ink-muted)] mb-4">
              (Personal strengths)
            </p>
            <ul className="m-0 p-0 list-none space-y-2 text-[0.9375rem] text-[var(--color-ink)]">
              {PROFILE.strengths.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="col-span-12 sm:col-span-12 lg:col-span-4">
            <p className="m-0 text-[0.8125rem] text-[var(--color-ink-muted)] mb-4">
              (Personal interests)
            </p>
            <ul className="m-0 p-0 list-none space-y-2 text-[0.9375rem] text-[var(--color-ink)]">
              {PROFILE.interests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>

      {/* Lower Dark Pixel-Wave Band */}
      <section
        aria-label="Interactive pixel wave visual"
        className="bg-[var(--color-ink)] text-[#f4f3ee] pt-6"
      >
        <PixelWaveCanvas />
        <SiteFooter variant="dark" />
      </section>
    </div>
  );
}
