"use client";

import Image from "next/image";
import { cn } from "@/lib/cn";

// Phone aspect ratio from App Store / Play Store screenshots (390×844)
const PHONE_RATIO = 844 / 390;

type Shot = {
  src: string;
  alt: string;
  width: number;
  rotate: string;
  dy: number; // vertical offset in px — positive = pushed down
  z: number;
};

type MetricChip = {
  value: string;
  label: string;
};

function PhoneFrame({ shot }: { shot: Shot }) {
  const h = Math.round(shot.width * PHONE_RATIO);
  const dominant = shot.z === 3;
  return (
    <div
      className="relative shrink-0"
      style={{
        width: shot.width,
        transform: `rotate(${shot.rotate}) translateY(${shot.dy}px)`,
        zIndex: shot.z,
        marginLeft: "-10px",
        marginRight: "-10px",
      }}
    >
      <div
        className="relative overflow-hidden"
        style={{
          width: shot.width,
          height: h,
          borderRadius: dominant ? 20 : 16,
          boxShadow: dominant
            ? "0 28px 64px rgba(0,0,0,0.65), 0 0 0 1px rgba(255,255,255,0.09)"
            : "0 14px 36px rgba(0,0,0,0.5)",
        }}
      >
        <Image src={shot.src} alt={shot.alt} fill className="object-cover" sizes="200px" />
      </div>
    </div>
  );
}

function MetricRow({ chips }: { chips: MetricChip[] }) {
  return (
    <div className="flex flex-wrap justify-center gap-2 px-5 pt-4 pb-5">
      {chips.map((c) => (
        <div
          key={c.label}
          className="rounded-full px-3.5 py-1.5 text-xs"
          style={{
            background: "rgba(255,255,255,0.07)",
            border: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <span className="font-semibold text-white">{c.value}</span>
          <span className="ml-1.5 text-white/55">{c.label}</span>
        </div>
      ))}
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// DreamPlay
// ─────────────────────────────────────────────────────────────────────────────

const DREAMPLAY_SHOTS: Shot[] = [
  { src: "/images/dreamplay-1.png", alt: "DreamPlay leaderboard",   width: 132, rotate: "-5deg", dy: 20, z: 1 },
  { src: "/images/dreamplay-2.png", alt: "DreamPlay video reel",    width: 158, rotate:  "0deg", dy:  0, z: 3 },
  { src: "/images/dreamplay-3.png", alt: "DreamPlay DPR rating",    width: 132, rotate:  "5deg", dy: 20, z: 1 },
];

const DREAMPLAY_METRICS: MetricChip[] = [
  { value: "−15%",     label: "booking drop-off" },
  { value: "+25%",     label: "report engagement" },
  { value: "33% faster", label: "report TAT" },
];

export function DreamPlayShowcase({ className }: { className?: string }) {
  return (
    <figure
      className={cn("relative w-full select-none overflow-hidden rounded-2xl", className)}
      style={{
        background:
          "radial-gradient(ellipse 140% 80% at 50% -10%, hsl(278 42% 12%) 0%, hsl(265 48% 6%) 55%, hsl(255 36% 3%) 100%)",
      }}
    >
      {/* ambient glow behind phones */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-2/3"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 25%, hsla(278,65%,45%,0.22) 0%, transparent 70%)",
        }}
      />

      {/* Phone fan */}
      <div className="relative flex items-end justify-center px-3 pt-10">
        {DREAMPLAY_SHOTS.map((s) => (
          <PhoneFrame key={s.src} shot={s} />
        ))}
      </div>

      <MetricRow chips={DREAMPLAY_METRICS} />
    </figure>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// Rushline
// ─────────────────────────────────────────────────────────────────────────────

// Best 3: live scorecard+AI chat (1), player predictions (2), ball-by-ball (4)
const RUSHLINE_SHOTS: Shot[] = [
  { src: "/images/rushline-1.png", alt: "Rushline live scorecard & AI",  width: 132, rotate: "-5deg", dy: 20, z: 1 },
  { src: "/images/rushline-2.png", alt: "Rushline player predictions",   width: 158, rotate:  "0deg", dy:  0, z: 3 },
  { src: "/images/rushline-4.png", alt: "Rushline ball-by-ball updates", width: 132, rotate:  "5deg", dy: 20, z: 1 },
];

const RUSHLINE_METRICS: MetricChip[] = [
  { value: "+50%", label: "engagement uplift" },
  { value: "+35%", label: "chatbot adoption" },
];

export function RushlineShowcase({ className }: { className?: string }) {
  return (
    <figure
      className={cn("relative w-full select-none overflow-hidden rounded-2xl", className)}
      style={{
        background:
          "radial-gradient(ellipse 140% 80% at 50% -10%, hsl(215 68% 10%) 0%, hsl(218 62% 5%) 55%, hsl(220 50% 3%) 100%)",
      }}
    >
      {/* ambient glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-2/3"
        style={{
          background:
            "radial-gradient(ellipse 55% 45% at 50% 25%, hsla(212,80%,52%,0.18) 0%, transparent 70%)",
        }}
      />

      {/* Phone fan */}
      <div className="relative flex items-end justify-center px-3 pt-10">
        {RUSHLINE_SHOTS.map((s) => (
          <PhoneFrame key={s.src} shot={s} />
        ))}
      </div>

      <MetricRow chips={RUSHLINE_METRICS} />
    </figure>
  );
}
