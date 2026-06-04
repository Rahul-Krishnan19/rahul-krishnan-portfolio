import type { ExperienceItem } from "@/data/portfolio";
import { cn } from "@/lib/cn";

type Props = {
  item: ExperienceItem;
  surface?: "light" | "dark";
};

export function ExperienceCard({ item, surface = "light" }: Props) {
  const subText = surface === "dark" ? "text-cream/60" : "text-ink/60";
  const titleText = surface === "dark" ? "text-cream" : "text-ink";
  const bulletText = surface === "dark" ? "text-cream/70" : "text-ink/70";
  const borderColor = surface === "dark" ? "border-cream/10" : "border-ink/10";

  return (
    <div className={cn("flex h-full flex-col rounded-[12px] border p-6", borderColor)}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className={cn("text-base font-semibold", titleText)}>{item.company}</h3>
          <p className={cn("mt-0.5 text-sm", subText)}>{item.role}</p>
        </div>
        <span className={cn("shrink-0 text-xs tabular-nums", subText)}>{item.period}</span>
      </div>

      {item.bullets && item.bullets.length > 0 && (
        <ul className="mt-4 space-y-2">
          {item.bullets.map((b, i) => (
            <li key={i} className={cn("flex gap-2 text-sm leading-relaxed", bulletText)}>
              <span className="mt-[6px] h-1 w-1 shrink-0 rounded-full bg-current opacity-50" />
              {b}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
