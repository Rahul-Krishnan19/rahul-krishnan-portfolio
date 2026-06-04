import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { ArrowUpRight } from "@/components/icons";
import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/cn";

type Props = {
  project: Project;
  surface?: "light" | "dark";
  /** Button label, e.g. "View Project" / "View Case Study". */
  cta: string;
};

export function ProjectCard({ project, surface = "light", cta }: Props) {
  const href = project.external ?? `/${project.slug}`;
  const subText = surface === "dark" ? "text-cream/65" : "text-ink/65";
  const titleText = surface === "dark" ? "text-cream" : "text-ink";

  return (
    <div className="flex h-full flex-col">
      {/* Brand tile — real image if available, otherwise solid accent */}
      <div
        className="relative mb-5 aspect-[16/9] overflow-hidden rounded-[8px]"
        style={
          project.heroImage
            ? undefined
            : { backgroundColor: project.accent, color: project.accentText ?? "#fff" }
        }
      >
        {project.heroImage ? (
          <>
            <Image
              src={project.heroImage}
              alt={project.name}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 320px"
            />
            {/* subtle vignette so name text reads clearly */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          </>
        ) : (
          <div className="flex h-full items-center justify-center px-6">
            <span className="text-center text-xl font-semibold tracking-tightish">
              {project.name}
            </span>
          </div>
        )}
      </div>

      <h3 className={cn("text-lg font-medium", titleText)}>{project.name}</h3>
      <p className={cn("mt-2 flex-1 text-sm leading-relaxed", subText)}>
        {project.cardDescription}
      </p>

      <div className="mt-5">
        {project.comingSoon ? (
          <ButtonLink href="#" surface={surface} disabled>
            Coming soon
          </ButtonLink>
        ) : (
          <ButtonLink href={href} surface={surface} external={Boolean(project.external)}>
            {cta}
            {project.external && <ArrowUpRight className="h-4 w-4" />}
          </ButtonLink>
        )}
      </div>
    </div>
  );
}
