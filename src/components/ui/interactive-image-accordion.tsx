"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/portfolio";
import { ArrowUpRight } from "@/components/icons";

/**
 * Maps a project slug to a relevant Unsplash placeholder image.
 * Swap out for real screenshots when available.
 */
const PLACEHOLDER_IMAGES: Record<string, string> = {
  "ai-expense-tracker":
    "https://images.unsplash.com/photo-1563013544-824ae1b704d3?q=80&w=800&auto=format&fit=crop",
  "tournament-webpage":
    "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?q=80&w=800&auto=format&fit=crop",
  "tournament-admin":
    "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop",
};

const FALLBACK =
  "https://images.unsplash.com/photo-1526628953301-3e589a6a8b74?q=80&w=800&auto=format&fit=crop";

// ─── Single panel ─────────────────────────────────────────────────────────────

type PanelProps = {
  project: Project;
  isActive: boolean;
  onActivate: () => void;
};

function AccordionPanel({ project, isActive, onActivate }: PanelProps) {
  const imageUrl =
    (project.slug in PLACEHOLDER_IMAGES
      ? PLACEHOLDER_IMAGES[project.slug]
      : FALLBACK);

  const href = project.external ?? (project.comingSoon ? "#" : `/${project.slug}`);

  return (
    <div
      className={[
        "relative overflow-hidden rounded-2xl cursor-pointer",
        "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
        "h-[420px]",
        isActive ? "flex-1 min-w-[260px]" : "w-[62px] shrink-0",
      ].join(" ")}
      onMouseEnter={onActivate}
      onClick={onActivate}
      role="button"
      tabIndex={0}
      aria-expanded={isActive}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onActivate()}
    >
      {/* Background image */}
      <Image
        src={imageUrl}
        alt={project.name}
        fill
        className="object-cover transition-transform duration-700 ease-out"
        style={{ transform: isActive ? "scale(1.03)" : "scale(1)" }}
        sizes="(max-width: 768px) 100vw, 420px"
      />

      {/* Accent-tinted dark overlay */}
      <div
        className="absolute inset-0 transition-opacity duration-500"
        style={{
          background: `linear-gradient(
            to top,
            color-mix(in srgb, ${project.accent} 55%, black) 0%,
            color-mix(in srgb, ${project.accent} 20%, rgba(0,0,0,0.35)) 50%,
            rgba(0,0,0,0.1) 100%
          )`,
          opacity: isActive ? 1 : 0.85,
        }}
      />

      {/* ── Collapsed state: rotated label ── */}
      <span
        className={[
          "absolute text-white text-base font-medium whitespace-nowrap",
          "transition-all duration-300 ease-out pointer-events-none select-none",
          isActive
            ? "opacity-0 bottom-6 left-1/2 -translate-x-1/2"
            : "opacity-100 bottom-24 left-1/2 -translate-x-1/2 rotate-90",
        ].join(" ")}
        style={{ fontFamily: "var(--font-hanken, sans-serif)" }}
      >
        {project.name}
      </span>

      {/* ── Expanded state: full content card ── */}
      <div
        className={[
          "absolute inset-x-0 bottom-0 px-5 pb-6 pt-14",
          "transition-all duration-500 ease-out",
          isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none",
        ].join(" ")}
        style={{
          background:
            "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0) 100%)",
        }}
      >
        <h3
          className="text-xl font-semibold text-white leading-tight"
          style={{ fontFamily: "var(--font-hanken, sans-serif)" }}
        >
          {project.name}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-white/70 line-clamp-2">
          {project.cardDescription}
        </p>

        {project.comingSoon ? (
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm text-white/45">
            Coming soon
          </span>
        ) : (
          <Link
            href={href}
            target={project.external ? "_blank" : undefined}
            rel={project.external ? "noopener noreferrer" : undefined}
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-white/85 underline decoration-white/30 underline-offset-4 hover:text-white transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            View Work
            {project.external && <ArrowUpRight className="h-3.5 w-3.5" />}
          </Link>
        )}
      </div>
    </div>
  );
}

// ─── Main accordion ───────────────────────────────────────────────────────────

type Props = {
  projects: Project[];
  /** Index that starts expanded (default: 0) */
  defaultActive?: number;
};

export function ProjectAccordion({ projects, defaultActive = 0 }: Props) {
  const [active, setActive] = useState(defaultActive);

  return (
    <>
      {/* Desktop: side-by-side accordion */}
      <div className="hidden md:flex items-stretch gap-3">
        {projects.map((p, i) => (
          <AccordionPanel
            key={p.slug}
            project={p}
            isActive={i === active}
            onActivate={() => setActive(i)}
          />
        ))}
      </div>

      {/* Mobile: vertical stack of cards */}
      <div className="flex flex-col gap-4 md:hidden">
        {projects.map((p) => {
          const imageUrl = p.slug in PLACEHOLDER_IMAGES ? PLACEHOLDER_IMAGES[p.slug] : FALLBACK;
          const href = p.external ?? (p.comingSoon ? "#" : `/${p.slug}`);
          return (
            <div key={p.slug} className="relative h-52 overflow-hidden rounded-2xl">
              <Image
                src={imageUrl}
                alt={p.name}
                fill
                className="object-cover"
                sizes="100vw"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(to top, color-mix(in srgb, ${p.accent} 60%, black) 0%, rgba(0,0,0,0.15) 100%)`,
                }}
              />
              <div className="absolute inset-x-0 bottom-0 px-4 pb-4">
                <h3 className="text-base font-semibold text-white">{p.name}</h3>
                <p className="mt-0.5 text-xs text-white/65 line-clamp-1">{p.cardDescription}</p>
                {!p.comingSoon && (
                  <Link
                    href={href}
                    target={p.external ? "_blank" : undefined}
                    rel={p.external ? "noopener noreferrer" : undefined}
                    className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-white/80 underline decoration-white/30 underline-offset-4"
                  >
                    View Work {p.external && <ArrowUpRight className="h-3 w-3" />}
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}
