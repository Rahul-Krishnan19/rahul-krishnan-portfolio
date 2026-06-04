"use client";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNavigation,
} from "@/components/ui/carousel";
import { ProjectCard } from "@/components/project-card";
import type { Project } from "@/data/portfolio";

export function WorkMarquee({ projects }: { projects: Project[] }) {
  return (
    <div className="relative mt-12">
      <Carousel>
        <CarouselContent>
          {projects.map((p) => (
            <CarouselItem key={p.slug} className="basis-[85%] sm:basis-1/2 lg:basis-1/3 px-3">
              <ProjectCard project={p} cta="View Work" />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselNavigation alwaysShow />
      </Carousel>
    </div>
  );
}
