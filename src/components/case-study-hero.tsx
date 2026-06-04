"use client";

import { AnimatedGroup } from "@/components/ui/animated-group";

interface CaseStudyHeroProps {
  title: string;
  subtitle?: string;
  period?: string;
  /** CSS color string, e.g. "hsl(211 50% 40%)". Drives SVG highlights + glow. */
  accent: string;
  tags?: string[];
}

const SHELL = "mx-auto max-w-[1100px] px-[6vw] md:px-8";

/** The three strategy phases rendered in the decorative right-side visual. */
const PHASES: ReadonlyArray<{ label: string; nodes: number }> = [
  { label: "Discover", nodes: 3 },
  { label: "Define", nodes: 2 },
  { label: "Deliver", nodes: 3 },
];

const ANIM = {
  container: {
    hidden: {},
    visible: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } },
  },
  item: {
    hidden: { opacity: 0, filter: "blur(8px)", y: 18 },
    visible: {
      opacity: 1,
      filter: "blur(0px)",
      y: 0,
      transition: { type: "spring", bounce: 0.3, duration: 1.2 },
    },
  },
} as const;

/**
 * Decorative strategy-framework composition. Pure SVG so it scales crisply and
 * needs no real screenshot. `accent` tints the highlighted nodes and lines.
 */
function StrategyVisual({ accent }: { accent: string }) {
  // Evenly spaced column centres across a 300-wide viewBox.
  const columnX = [60, 150, 240];

  return (
    <svg
      viewBox="0 0 300 220"
      className="h-full w-full"
      role="img"
      aria-label="Abstract strategy framework: Discover, Define, Deliver"
    >
      {/* Dotted connectors between phase columns */}
      {columnX.slice(0, -1).map((x, i) => (
        <line
          key={`connector-${i}`}
          x1={x + 36}
          y1={110}
          x2={columnX[i + 1] - 36}
          y2={110}
          stroke={accent}
          strokeWidth={1.5}
          strokeDasharray="2 5"
          strokeLinecap="round"
          opacity={0.6}
        />
      ))}

      {PHASES.map((phase, ci) => {
        const cx = columnX[ci];
        // Stack this column's nodes vertically, centred around y=110.
        const gap = 30;
        const startY = 110 - ((phase.nodes - 1) * gap) / 2;
        return (
          <g key={phase.label}>
            {/* Phase card outline */}
            <rect
              x={cx - 36}
              y={50}
              width={72}
              height={120}
              rx={10}
              fill="hsl(60 3.4% 17% / 0.03)"
              stroke="hsl(60 3.4% 17% / 0.14)"
              strokeWidth={1}
            />
            {/* Phase nodes — first node of each column highlighted in accent */}
            {Array.from({ length: phase.nodes }).map((_, ni) => {
              const cy = startY + ni * gap;
              const highlighted = ni === 0;
              return (
                <circle
                  key={ni}
                  cx={cx}
                  cy={cy}
                  r={6}
                  fill={highlighted ? accent : "hsl(60 3.4% 17% / 0.18)"}
                  stroke={highlighted ? accent : "transparent"}
                  strokeWidth={highlighted ? 3 : 0}
                  strokeOpacity={0.25}
                />
              );
            })}
            {/* Phase label */}
            <text
              x={cx}
              y={42}
              textAnchor="middle"
              fontSize={11}
              fontWeight={500}
              fill="hsl(60 3% 42%)"
            >
              {phase.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

export function CaseStudyHero({
  title,
  subtitle,
  period,
  accent,
  tags,
}: CaseStudyHeroProps) {
  return (
    <header className="relative overflow-hidden bg-cream-deep">
      {/* Subtle radial glow tinted with the project accent */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 70% 60% at 85% 30%, ${accent} 0%, transparent 60%)`,
          opacity: 0.18,
        }}
      />

      <div
        className={`relative ${SHELL} grid min-h-[380px] items-center gap-10 py-14 md:min-h-[440px] md:grid-cols-2 md:gap-16`}
      >
        {/* Left — project meta */}
        <AnimatedGroup
          preset="blur-slide"
          variants={ANIM}
          className="flex flex-col items-start"
        >
          {period && (
            <span className="rounded-full border border-ink/20 bg-cream/40 px-3 py-1 text-xs font-medium text-muted">
              {period}
            </span>
          )}
          <h1 className="mt-5 text-4xl font-medium tracking-tightish text-ink sm:text-5xl">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-4 max-w-md text-base leading-relaxed text-ink/70">
              {subtitle}
            </p>
          )}
          {tags && tags.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink/70"
                >
                  {tag}
                </li>
              ))}
            </ul>
          )}
        </AnimatedGroup>

        {/* Right — decorative strategy framework */}
        <AnimatedGroup
          preset="blur-slide"
          variants={ANIM}
          className="hidden md:block"
        >
          <div className="rounded-2xl border border-ink/10 bg-cream/30 p-6 shadow-sm">
            <StrategyVisual accent={accent} />
          </div>
        </AnimatedGroup>
      </div>
    </header>
  );
}
