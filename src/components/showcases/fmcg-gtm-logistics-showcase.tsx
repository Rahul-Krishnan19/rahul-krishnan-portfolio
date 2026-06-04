import { cn } from "@/lib/cn";

const ACCENT = "hsl(200 55% 38%)";

export function FmcgDistributionVisual({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-xl border bg-card p-5 sm:p-6", className)}>
      <p className="mb-5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        Milk Route Distribution Model
      </p>

      {/* Level 1: Manufacturer */}
      <div className="flex justify-center">
        <div
          className="flex items-center gap-3 rounded-lg border-2 px-5 py-3"
          style={{ borderColor: ACCENT, background: `color-mix(in srgb, ${ACCENT} 8%, transparent)` }}
        >
          <span className="text-xl">🏭</span>
          <div>
            <p className="text-sm font-semibold">Central Cold Storage</p>
            <p className="text-[11px] text-muted-foreground">Manufacturer Hub · 4°C–8°C maintained</p>
          </div>
        </div>
      </div>

      {/* Connector */}
      <div className="my-3 flex flex-col items-center gap-0.5">
        <div className="h-6 w-px bg-border" />
        <span className="text-xs text-muted-foreground">↓</span>
      </div>

      {/* Level 2: Zone Hubs */}
      <div className="grid grid-cols-3 gap-2">
        {["North", "Central", "South"].map((zone) => (
          <div
            key={zone}
            className="rounded-lg border bg-muted/30 px-2 py-2.5 text-center dark:bg-muted/20"
          >
            <p className="text-[10px] text-muted-foreground">Zone Hub</p>
            <p className="mt-0.5 text-xs font-semibold">{zone}</p>
            <p className="mt-1 text-[10px] text-muted-foreground">❄ Cold store</p>
          </div>
        ))}
      </div>

      {/* Connector */}
      <div className="my-3 flex flex-col items-center gap-0.5">
        <div className="h-6 w-px bg-border" />
        <span className="text-xs text-muted-foreground">↓</span>
      </div>

      {/* Level 3: Routes */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { route: "Route A", outlets: 8, km: "12 km" },
          { route: "Route B", outlets: 6, km: "9 km" },
          { route: "Route C", outlets: 5, km: "7 km" },
        ].map((r) => (
          <div key={r.route} className="rounded-lg border bg-card px-2 py-2 text-center">
            <p className="text-[10px] font-medium text-muted-foreground">{r.route}</p>
            <p className="mt-0.5 text-xl font-bold leading-none">{r.outlets}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">outlets · {r.km}</p>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="mt-5 grid grid-cols-3 gap-3 border-t pt-4">
        {[
          { v: "4°C", l: "Cold chain maintained" },
          { v: "<2 hr", l: "Last-mile delivery" },
          { v: "19", l: "Retail touchpoints" },
        ].map((s) => (
          <div key={s.l} className="text-center">
            <p className="text-base font-bold" style={{ color: ACCENT }}>
              {s.v}
            </p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FmcgMarketComparisonVisual({ className }: { className?: string }) {
  const rows = [
    { dim: "Market Size", india: "$2.1 bn", uae: "$0.8 bn", indiaScore: 4, uaeScore: 2 },
    { dim: "Cold Chain Maturity", india: "Developing", uae: "Advanced", indiaScore: 2, uaeScore: 4 },
    { dim: "Consumer Behaviour", india: "Value-led", uae: "Premium", indiaScore: 3, uaeScore: 3 },
    { dim: "Retail Infrastructure", india: "Fragmented", uae: "Consolidated", indiaScore: 2, uaeScore: 4 },
    { dim: "Regulatory Complexity", india: "High", uae: "Medium", indiaScore: 2, uaeScore: 3 },
    { dim: "Near-term Upside", india: "High", uae: "Medium", indiaScore: 4, uaeScore: 3 },
  ];

  function Dots({ score }: { score: number }) {
    return (
      <div className="mt-1 flex justify-center gap-0.5">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="h-1.5 w-1.5 rounded-full"
            style={{
              background: i < score ? ACCENT : "hsl(var(--border))",
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className={cn("rounded-xl border bg-card p-5 sm:p-6", className)}>
      <p className="mb-5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        Market Comparison — India vs UAE
      </p>

      {/* Country headers */}
      <div className="mb-4 grid grid-cols-[1fr_auto_auto] items-center gap-3">
        <div />
        {[
          { flag: "🇮🇳", name: "India", tag: "Emerging" },
          { flag: "🇦🇪", name: "UAE", tag: "Mature" },
        ].map((c) => (
          <div
            key={c.name}
            className="w-28 rounded-lg border-2 px-3 py-2 text-center"
            style={{ borderColor: ACCENT, background: `color-mix(in srgb, ${ACCENT} 6%, transparent)` }}
          >
            <p className="text-lg">{c.flag}</p>
            <p className="text-xs font-bold">{c.name}</p>
            <p className="text-[10px] text-muted-foreground">{c.tag}</p>
          </div>
        ))}
      </div>

      {/* Rows */}
      <div className="overflow-hidden rounded-lg border divide-y divide-border">
        {rows.map((row) => (
          <div
            key={row.dim}
            className="grid grid-cols-[1fr_auto_auto] items-center gap-3 bg-muted/10 px-3 py-2.5 dark:bg-muted/5"
          >
            <p className="text-[11px] font-medium text-muted-foreground">{row.dim}</p>
            <div className="w-28 text-center">
              <p className="text-xs font-semibold">{row.india}</p>
              <Dots score={row.indiaScore} />
            </div>
            <div className="w-28 text-center">
              <p className="text-xs font-semibold">{row.uae}</p>
              <Dots score={row.uaeScore} />
            </div>
          </div>
        ))}
      </div>

      <p className="mt-2 text-right text-[10px] text-muted-foreground">
        Score: 1 (low) → 5 (high) per dimension
      </p>
    </div>
  );
}

export function FmcgPricingVisual({ className }: { className?: string }) {
  const MIN = 50;
  const MAX = 215;
  const RANGE = MAX - MIN;
  const pct = (v: number) => `${((v - MIN) / RANGE) * 100}%`;
  const width = (a: number, b: number) => `${((b - a) / RANGE) * 100}%`;

  const brands = [
    { name: "Brand A", segment: "Economy", min: 60, max: 92, opacity: 0.55 },
    { name: "Brand B", segment: "Mid-Range", min: 85, max: 135, opacity: 0.55 },
    { name: "Brand C", segment: "Premium", min: 145, max: 200, opacity: 0.55 },
    { name: "Brand D", segment: "Economy", min: 55, max: 80, opacity: 0.55 },
  ];

  const ticks = [60, 80, 100, 120, 140, 160, 180, 200];

  return (
    <div className={cn("rounded-xl border bg-card p-5 sm:p-6", className)}>
      <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        Competitive Pricing Landscape
      </p>
      <p className="mb-5 text-[10px] text-muted-foreground">
        ₹ per 500 g — Refrigerated Foods Category
      </p>

      {/* Tick marks */}
      <div className="relative mb-1 h-5">
        {ticks.map((t) => (
          <span
            key={t}
            className="absolute -translate-x-1/2 text-[10px] text-muted-foreground"
            style={{ left: pct(t) }}
          >
            ₹{t}
          </span>
        ))}
      </div>

      {/* Axis */}
      <div className="mb-4 h-px bg-border" />

      {/* Brand bars */}
      <div className="space-y-3">
        {brands.map((b) => (
          <div key={b.name} className="flex items-center gap-3">
            <span className="w-24 shrink-0 text-right text-[10px] text-muted-foreground">
              {b.name}
            </span>
            <div className="relative h-5 flex-1">
              <div
                className="absolute top-1 h-3 rounded-full"
                style={{
                  left: pct(b.min),
                  width: width(b.min, b.max),
                  background: ACCENT,
                  opacity: b.opacity,
                }}
              />
            </div>
          </div>
        ))}

        {/* Gap */}
        <div className="flex items-center gap-3">
          <span
            className="w-24 shrink-0 rounded-full px-2 py-0.5 text-center text-[10px] font-semibold"
            style={{ background: `color-mix(in srgb, ${ACCENT} 15%, transparent)`, color: ACCENT }}
          >
            ★ Gap
          </span>
          <div className="relative h-5 flex-1">
            <div
              className="absolute top-0 h-5 rounded border-2 border-dashed"
              style={{
                left: pct(130),
                width: width(130, 148),
                borderColor: ACCENT,
                background: `color-mix(in srgb, ${ACCENT} 10%, transparent)`,
              }}
            />
          </div>
        </div>

        {/* Target */}
        <div className="flex items-center gap-3">
          <span
            className="w-24 shrink-0 text-right text-[10px] font-semibold"
            style={{ color: ACCENT }}
          >
            Target Price
          </span>
          <div className="relative h-5 flex-1">
            <div
              className="absolute top-1 h-3 rounded-full"
              style={{
                left: pct(128),
                width: width(128, 148),
                background: ACCENT,
              }}
            />
          </div>
        </div>
      </div>

      {/* Segment legend */}
      <div className="mt-5 flex flex-wrap gap-4 border-t pt-3">
        {["Economy", "Mid-Range", "Premium"].map((seg, i) => (
          <div key={seg} className="flex items-center gap-1.5">
            <div
              className="h-2 w-5 rounded-full"
              style={{ background: ACCENT, opacity: 0.4 + i * 0.2 }}
            />
            <span className="text-[10px] text-muted-foreground">{seg}</span>
          </div>
        ))}
        <div className="flex items-center gap-1.5">
          <div
            className="h-2 w-5 rounded border border-dashed"
            style={{ borderColor: ACCENT }}
          />
          <span className="text-[10px] text-muted-foreground">Pricing Gap</span>
        </div>
      </div>
    </div>
  );
}
