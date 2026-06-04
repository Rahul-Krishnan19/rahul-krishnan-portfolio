import { SocialIcon, socialLabel } from "@/components/icons";
import type { Social } from "@/data/portfolio";
import { cn } from "@/lib/cn";

type Props = {
  socials: Social[];
  surface?: "light" | "dark";
  className?: string;
  size?: "sm" | "md";
};

export function SocialLinks({ socials, surface = "light", className, size = "md" }: Props) {
  const color =
    surface === "dark"
      ? "text-cream/70 hover:text-cream"
      : "text-ink/70 hover:text-ink";
  const dim = size === "sm" ? "text-base" : "text-lg";

  return (
    <ul className={cn("flex items-center gap-4", className)}>
      {socials.map((s) => (
        <li key={s.kind}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={socialLabel(s.kind)}
            className={cn("inline-flex transition-colors duration-200", color, dim)}
          >
            <SocialIcon kind={s.kind} />
          </a>
        </li>
      ))}
    </ul>
  );
}
