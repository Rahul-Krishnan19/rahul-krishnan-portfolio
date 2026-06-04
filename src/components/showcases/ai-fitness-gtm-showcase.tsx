import { cn } from "@/lib/cn";

const ACCENT = "hsl(340 55% 38%)";

export function FitnessNeedGapVisual({ className }: { className?: string }) {
  // x = current solution quality (0=low, 100=high)
  // y = user importance (0=low, 100=high) — rendered as (100-y)% from top
  const items: { label: string; x: number; y: number; highlight?: boolean }[] = [
    { label: "Real-time Form Feedback", x: 18, y: 82, highlight: true },
    { label: "Injury Prevention Guidance", x: 28, y: 72 },
    { label: "Personalised Plans", x: 55, y: 60 },
    { label: "Progress Tracking", x: 78, y: 35 },
    { label: "Video Workouts", x: 82, y: 22 },
    { label: "Social Features", x: 35, y: 20 },
  ];

  return (
    <div className={cn("rounded-xl border bg-card p-5 sm:p-6", className)}>
      <p className="mb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        Need-Gap Analysis
      </p>
      <p className="mb-4 text-[10px] text-muted-foreground">
        Importance to user vs. quality of existing solutions
      </p>

      {/* Matrix */}
      <div className="relative h-56 overflow-hidden rounded-lg border bg-muted/10">
        {/* Quadrant dividers + labels */}
        <div className="absolute inset-0 grid grid-cols-2 grid-rows-2">
          <div className="relative border-b border-r border-dashed border-border/60">
            <span
              className="absolute bottom-2 right-2 text-[9px] font-bold uppercase tracking-wide"
              style={{ color: ACCENT }}
            >
              Opportunity ↗
            </span>
          </div>
          <div className="relative border-b border-dashed border-border/60">
            <span className="absolute bottom-2 left-2 text-[9px] uppercase tracking-wide text-muted-foreground/60">
              Table Stakes
            </span>
          </div>
          <div className="relative border-r border-dashed border-border/60">
            <span className="absolute top-2 right-2 text-[9px] uppercase tracking-wide text-muted-foreground/60">
              Ignore
            </span>
          </div>
          <div className="relative">
            <span className="absolute top-2 left-2 text-[9px] uppercase tracking-wide text-muted-foreground/60">
              Nice-to-Have
            </span>
          </div>
        </div>

        {/* Dots */}
        {items.map((item) => (
          <div
            key={item.label}
            className="absolute"
            style={{
              left: `${item.x}%`,
              top: `${100 - item.y}%`,
              transform: "translate(-50%, -50%)",
              zIndex: 10,
            }}
          >
            <div
              className="rounded-full"
              style={{
                width: item.highlight ? 14 : 9,
                height: item.highlight ? 14 : 9,
                background: item.highlight ? ACCENT : "hsl(var(--muted-foreground) / 0.45)",
                boxShadow: item.highlight
                  ? `0 0 0 3px color-mix(in srgb, ${ACCENT} 20%, transparent)`
                  : undefined,
              }}
            />
            {item.highlight && (
              <div
                className="absolute left-4 top-1/2 -translate-y-1/2 whitespace-nowrap rounded border bg-card px-1.5 py-0.5 text-[9px] font-semibold shadow-sm"
                style={{ color: ACCENT, borderColor: `color-mix(in srgb, ${ACCENT} 30%, transparent)` }}
              >
                AI Form Coaching ← the gap
              </div>
            )}
          </div>
        ))}

        {/* Axis arrows */}
        <div className="absolute bottom-1 left-1/2 -translate-x-1/2 select-none text-[9px] text-muted-foreground/50">
          Solution Quality →
        </div>
        <div
          className="absolute left-1 top-1/2 select-none text-[9px] text-muted-foreground/50"
          style={{ writingMode: "vertical-rl", transform: "translateY(-50%) rotate(180deg)" }}
        >
          Importance →
        </div>
      </div>

      {/* Market stats */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        {[
          { v: "$96 bn", l: "Fitness App TAM" },
          { v: "68%", l: "Users lack form feedback" },
          { v: "#1", l: "Injury cause: poor form" },
        ].map((s) => (
          <div key={s.l} className="rounded-lg bg-muted/20 px-2 py-2.5 text-center">
            <p className="text-sm font-bold" style={{ color: ACCENT }}>
              {s.v}
            </p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{s.l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FitnessAiFeatureVisual({ className }: { className?: string }) {
  return (
    <div className={cn("flex justify-center", className)}>
      <div className="w-full max-w-[220px]">
        {/* Phone shell */}
        <div
          className="relative overflow-hidden rounded-[28px] border-[3px] shadow-2xl"
          style={{
            borderColor: "hsl(340 20% 22%)",
            background: "hsl(340 15% 7%)",
            aspectRatio: "9 / 19",
          }}
        >
          {/* Status bar */}
          <div className="flex items-center justify-between px-4 pt-2.5">
            <span className="text-[9px] text-white/40">9:41</span>
            <span className="text-[9px] text-white/40">●●●</span>
          </div>

          {/* Header */}
          <div className="px-4 pb-2 pt-0.5">
            <p className="text-[9px] font-semibold uppercase tracking-widest text-white/40">
              Live Form Analysis
            </p>
            <p className="text-[13px] font-bold text-white">Squat Assessment</p>
          </div>

          {/* Camera / pose area */}
          <div
            className="relative mx-3 overflow-hidden rounded-xl"
            style={{ background: "hsl(340 12% 11%)", aspectRatio: "3 / 4" }}
          >
            {/* Score badge */}
            <div
              className="absolute right-2 top-2 flex h-9 w-9 flex-col items-center justify-center rounded-full border-2"
              style={{
                borderColor: ACCENT,
                background: "hsl(340 20% 14%)",
              }}
            >
              <span className="text-[11px] font-bold leading-none text-white">87</span>
              <span className="text-[7px] leading-none text-white/40">/100</span>
            </div>

            {/* Pose skeleton SVG */}
            <svg
              viewBox="0 0 100 140"
              className="absolute inset-0 h-full w-full"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Head */}
              <circle cx="50" cy="18" r="7" stroke="hsl(340 60% 62%)" strokeWidth="1.5" />
              {/* Neck to torso */}
              <line x1="50" y1="25" x2="50" y2="55" stroke="hsl(340 60% 62%)" strokeWidth="1.5" />
              {/* Shoulders */}
              <line x1="28" y1="34" x2="72" y2="34" stroke="hsl(340 60% 62%)" strokeWidth="1.5" />
              {/* Left arm */}
              <line x1="28" y1="34" x2="18" y2="58" stroke="hsl(340 60% 62%)" strokeWidth="1.5" />
              {/* Right arm */}
              <line x1="72" y1="34" x2="82" y2="58" stroke="hsl(340 60% 62%)" strokeWidth="1.5" />
              {/* Hips */}
              <line x1="40" y1="55" x2="60" y2="55" stroke="hsl(340 60% 62%)" strokeWidth="1.5" />
              {/* Left leg — squat */}
              <line x1="40" y1="55" x2="26" y2="92" stroke="hsl(340 60% 62%)" strokeWidth="1.5" />
              <line x1="26" y1="92" x2="34" y2="128" stroke="hsl(340 60% 62%)" strokeWidth="1.5" />
              {/* Right leg — squat */}
              <line x1="60" y1="55" x2="74" y2="92" stroke="hsl(340 60% 62%)" strokeWidth="1.5" />
              <line x1="74" y1="92" x2="66" y2="128" stroke="hsl(340 60% 62%)" strokeWidth="1.5" />
              {/* Joint dots */}
              {[
                [50, 25], [28, 34], [72, 34], [50, 55],
                [40, 55], [60, 55], [26, 92], [74, 92],
              ].map(([cx, cy], i) => (
                <circle key={i} cx={cx} cy={cy} r="2.5" fill="hsl(340 70% 68%)" />
              ))}
              {/* Knee angle arc */}
              <path
                d="M 20 84 Q 26 92 34 88"
                stroke="hsl(48 90% 60%)"
                strokeWidth="1.5"
                strokeDasharray="2 2"
              />
            </svg>

            {/* Knee label */}
            <div
              className="absolute bottom-2 left-2 rounded px-1.5 py-0.5"
              style={{ background: "hsl(0 0% 0% / 0.55)" }}
            >
              <span className="font-mono text-[9px] text-yellow-300">∠ 95°</span>
            </div>
          </div>

          {/* Feedback list */}
          <div className="space-y-1.5 px-3 pb-4 pt-2">
            {[
              { label: "Knee angle: 95°", ok: true },
              { label: "Back alignment", ok: true },
              { label: "Depth: 85%", ok: false },
            ].map((f) => (
              <div
                key={f.label}
                className="flex items-center justify-between rounded-lg px-2.5 py-1.5"
                style={{ background: "hsl(340 12% 13%)" }}
              >
                <span className="text-[10px] text-white/60">{f.label}</span>
                <span
                  className="text-[10px] font-bold"
                  style={{ color: f.ok ? "hsl(142 55% 52%)" : "hsl(38 80% 58%)" }}
                >
                  {f.ok ? "✓" : "↕"}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Caption */}
        <p className="mt-3 text-center text-[11px] text-muted-foreground">
          Hero feature: AI squat posture analysis
        </p>
      </div>
    </div>
  );
}

export function FitnessGtmOutcomesVisual({ className }: { className?: string }) {
  return (
    <div className={cn("rounded-xl border bg-card p-5 sm:p-6", className)}>
      <p className="mb-5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
        GTM Outcomes
      </p>

      {/* Hero metrics */}
      <div className="mb-5 grid grid-cols-2 gap-3">
        {[
          { v: "2,000", l: "Beta Users Acquired", sub: "via community activation" },
          { v: "$330K", l: "Pre-Seed Raised", sub: "AI differentiation cited" },
        ].map((m) => (
          <div
            key={m.l}
            className="rounded-xl border-2 p-4 text-center"
            style={{
              borderColor: ACCENT,
              background: `color-mix(in srgb, ${ACCENT} 6%, transparent)`,
            }}
          >
            <p className="text-3xl font-bold leading-none" style={{ color: ACCENT }}>
              {m.v}
            </p>
            <p className="mt-2 text-[11px] font-medium">{m.l}</p>
            <p className="mt-0.5 text-[10px] text-muted-foreground">{m.sub}</p>
          </div>
        ))}
      </div>

      {/* GTM channels */}
      <div className="rounded-lg border bg-muted/10 p-4 dark:bg-muted/5">
        <p className="mb-3 text-[11px] font-semibold text-muted-foreground">
          GTM Activation Channels
        </p>
        <div className="space-y-3">
          {[
            { ch: "Fitness Communities", note: "Reddit, Discord, local gyms — organic seeding" },
            { ch: "Influencer Seeding", note: "Form-focused fitness creators, early-access codes" },
            { ch: "Referral Loop", note: "Share-your-score flow built into onboarding" },
          ].map((c, i) => (
            <div key={c.ch} className="flex items-start gap-3">
              <div
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold text-white"
                style={{ background: ACCENT, opacity: 1 - i * 0.12 }}
              >
                {i + 1}
              </div>
              <div>
                <p className="text-xs font-semibold">{c.ch}</p>
                <p className="text-[10px] text-muted-foreground">{c.note}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
