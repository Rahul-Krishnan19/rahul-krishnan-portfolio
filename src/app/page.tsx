import { ProjectCard } from "@/components/project-card";
import { WorkMarquee } from "@/components/work-marquee";
import { Reveal } from "@/components/reveal";
import { ProjectAccordion } from "@/components/ui/interactive-image-accordion";
import { HeroSection } from "@/components/hero-section";
import {
  profile,
  work,
  sideProjects,
  caseStudies,
} from "@/data/portfolio";

const SHELL = "mx-auto max-w-[1280px] px-[6vw] md:px-8";

export default function Home() {

  return (
    <>
      <HeroSection
        name={profile.name}
        role={profile.role}
        heroLead={profile.heroLead}
        about={profile.about}
      />

      {/* ─────────────────────── My Work ──────────────────────── */}
      <section id="work" className="bg-cream-deep">
        <div className={`${SHELL} py-12`}>
          <Reveal>
            <h2 className="text-3xl sm:text-4xl">My Work</h2>
          </Reveal>
          <WorkMarquee projects={work} />
        </div>
      </section>

      {/* ────────────────────── Side Projects ─────────────────── */}
      <section id="side-projects" className={`${SHELL} py-12`}>
        <Reveal>
          <h2 className="text-3xl sm:text-4xl">Side Projects</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/60">
            Things I build on nights and weekends — shipped experiments, tools I use myself, and ideas worth testing.
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mt-10">
            <ProjectAccordion projects={sideProjects} defaultActive={0} />
          </div>
        </Reveal>
      </section>

      {/* ────────────────────── Other Works ──────────────────── */}
      <section id="case-studies" className="bg-cream-deep">
        <div className={`${SHELL} py-12`}>
          <Reveal>
            <h2 className="text-3xl sm:text-4xl">Other Works</h2>
          </Reveal>
          <div className="mt-12 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {caseStudies.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.06}>
                <ProjectCard project={p} cta="View Work" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
