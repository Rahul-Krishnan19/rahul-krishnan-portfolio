"use client";

import { AnimatedGroup } from "@/components/ui/animated-group";

/**
 * Impact metrics shown in the banner. These are real, sourced numbers from
 * Rahul's product work — kept inline since this banner is purpose-built for
 * the homepage and not yet driven by the portfolio data layer.
 */
const METRICS: ReadonlyArray<{
  value: string;
  label: string;
  context: string;
}> = [
  {
    value: "+51%",
    label: "Monthly limit orders",
    context: "CoinSwitch",
  },
  {
    value: "INR 3.75 Cr",
    label: "Monthly GMV in 4 months",
    context: "Rupifi",
  },
  {
    value: "2K users",
    label: "Beta launch",
    context: "AI Fitness GTM",
  },
  {
    value: "$330K",
    label: "Pre-seed raise facilitated",
    context: "AI Fitness GTM",
  },
];

const SHELL = "mx-auto max-w-[1100px] px-[6vw] md:px-8";

export function HeroBanner() {
  return (
    <section className="relative overflow-hidden pb-20 md:pb-28">
      <AnimatedGroup
        preset="blur-slide"
        variants={{
          container: {
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.12, delayChildren: 0.05 },
            },
          },
          item: {
            hidden: { opacity: 0, filter: "blur(10px)", y: 24 },
            visible: {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
              transition: { type: "spring", bounce: 0.3, duration: 1.3 },
            },
          },
        }}
        className={SHELL}
      >
        {/* Section label with a divider that fills the remaining width */}
        <div className="flex items-center gap-4">
          <span className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
            Selected impact
          </span>
          <span className="h-px flex-1 bg-ink/15" aria-hidden />
        </div>

        {/* 2×2 on mobile, single row on md+ */}
        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {METRICS.map((metric) => (
            <li key={`${metric.context}-${metric.label}`}>
              <div className="h-full rounded-2xl border border-ink/10 bg-cream-deep/40 p-5 shadow-sm transition-shadow duration-300 hover:shadow-md md:p-6">
                <p className="text-3xl font-medium leading-none tracking-tightish text-ink md:text-4xl">
                  {metric.value}
                </p>
                <p className="mt-3 text-sm leading-snug text-ink/75">
                  {metric.label}
                </p>
                <p className="mt-1 text-xs text-muted">{metric.context}</p>
              </div>
            </li>
          ))}
        </ul>
      </AnimatedGroup>
    </section>
  );
}
