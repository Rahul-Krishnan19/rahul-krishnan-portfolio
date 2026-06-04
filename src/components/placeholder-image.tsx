import { cn } from "@/lib/cn";

type Props = {
  label?: string;
  /** Base colour for the gradient (CSS colour string). */
  accent?: string;
  className?: string;
  /** Tailwind aspect ratio class, e.g. "aspect-[4/3]". */
  ratio?: string;
  rounded?: boolean;
};

/**
 * Local, dependency-free placeholder "image". Renders a soft gradient with a
 * subtle dot grid and an optional label. Swap these for real <Image> assets
 * once you have screenshots/photos.
 */
export function PlaceholderImage({
  label,
  accent = "hsl(176.9 28% 50%)",
  className,
  ratio = "aspect-[4/3]",
  rounded = true,
}: Props) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden",
        ratio,
        rounded && "rounded-[10px]",
        className,
      )}
      style={{
        background: `linear-gradient(135deg, ${accent} 0%, color-mix(in srgb, ${accent} 55%, #1b1b18) 100%)`,
      }}
    >
      {/* dot grid texture */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.7) 1px, transparent 0)",
          backgroundSize: "18px 18px",
        }}
      />
      {/* sheen */}
      <div className="absolute inset-0 bg-gradient-to-tr from-black/10 via-transparent to-white/10" />
      {label && (
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <span className="text-center text-lg font-medium tracking-tightish text-white/85">
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
