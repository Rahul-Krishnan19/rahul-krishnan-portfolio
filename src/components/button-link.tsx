import Link from "next/link";
import { cn } from "@/lib/cn";

type Surface = "light" | "dark";

type Props = {
  href: string;
  children: React.ReactNode;
  /** Which background the button sits on, to pick the right invert colours. */
  surface?: Surface;
  external?: boolean;
  disabled?: boolean;
  className?: string;
};

/**
 * Outline button that inverts its fill on hover — the core button interaction
 * from the reference design.
 */
export function ButtonLink({
  href,
  children,
  surface = "light",
  external,
  disabled,
  className,
}: Props) {
  const baseCls =
    "group inline-flex items-center justify-center gap-2 rounded-[6px] border px-6 py-3 text-sm font-medium tracking-tightish transition-colors duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

  const surfaceCls =
    surface === "dark"
      ? "border-cream/60 text-cream hover:bg-cream hover:text-ink"
      : "border-ink/70 text-ink hover:bg-ink hover:text-cream";

  if (disabled) {
    return (
      <span
        aria-disabled
        className={cn(
          baseCls,
          "cursor-not-allowed border-dashed opacity-55",
          surface === "dark" ? "border-cream/40 text-cream/60" : "border-ink/40 text-ink/50",
          className,
        )}
      >
        {children}
      </span>
    );
  }

  const linkProps = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};

  return (
    <Link href={href} className={cn(baseCls, surfaceCls, className)} {...linkProps}>
      {children}
    </Link>
  );
}
