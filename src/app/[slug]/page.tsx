import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ButtonLink } from "@/components/button-link";
import { PlaceholderImage } from "@/components/placeholder-image";
import { DreamPlayShowcase, RushlineShowcase } from "@/components/showcases/AppShowcase";
import {
  FmcgDistributionVisual,
  FmcgMarketComparisonVisual,
  FmcgPricingVisual,
} from "@/components/showcases/fmcg-gtm-logistics-showcase";
import {
  FitnessNeedGapVisual,
  FitnessAiFeatureVisual,
  FitnessGtmOutcomesVisual,
} from "@/components/showcases/ai-fitness-gtm-showcase";
import { Reveal } from "@/components/reveal";
import { AnimatedGroup } from "@/components/ui/animated-group";
import { getProject, detailSlugs, type ShowcaseKind } from "@/data/portfolio";
import { cn } from "@/lib/cn";

const SHELL = "mx-auto max-w-[1100px] px-[6vw] md:px-8";

const SHOWCASES: Record<ShowcaseKind, React.ComponentType<{ className?: string }>> = {
  dreamplay: DreamPlayShowcase,
  rushline:  RushlineShowcase,
};

const CASE_STUDY_SHOWCASES: Record<string, React.ComponentType<{ className?: string }>> = {
  "fmcg-distribution":     FmcgDistributionVisual,
  "fmcg-market-comparison": FmcgMarketComparisonVisual,
  "fmcg-pricing":          FmcgPricingVisual,
  "fitness-need-gap":      FitnessNeedGapVisual,
  "fitness-ai-feature":    FitnessAiFeatureVisual,
  "fitness-gtm-outcomes":  FitnessGtmOutcomesVisual,
};

function SectionVisual({
  showcase,
  accent,
  label,
}: {
  showcase?: ShowcaseKind;
  accent: string;
  label: string;
}) {
  if (showcase && SHOWCASES[showcase]) {
    const Cmp = SHOWCASES[showcase];
    return <Cmp />;
  }
  return <PlaceholderImage label={label} accent={accent} ratio="aspect-[4/3]" />;
}

export function generateStaticParams() {
  return detailSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.name,
    description: project.heroSubtitle ?? project.cardDescription,
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project || project.external || project.comingSoon) {
    notFound();
  }

  const hasSections = Array.isArray(project.sections) && project.sections.length > 0;

  return (
    <article>
      {/* ── Hero ── */}
      <header className="relative min-h-[220px] max-h-[320px] h-[38vh] overflow-hidden">
        {(project.detailHeroImage ?? project.heroImage) ? (
          <Image
            src={(project.detailHeroImage ?? project.heroImage)!}
            alt={project.name}
            fill
            className="object-cover"
            priority
          />
        ) : (
          <PlaceholderImage
            accent={project.accent}
            ratio="aspect-[16/7]"
            rounded={false}
            className="absolute inset-0 h-full"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/20 to-transparent" />
        <div className={`absolute inset-0 ${SHELL} flex flex-col justify-end pb-10`}>
          <AnimatedGroup
            preset="blur-slide"
            variants={{
              container: { hidden: {}, visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } } },
              item: {
                hidden: { opacity: 0, filter: "blur(8px)", y: 16 },
                visible: { opacity: 1, filter: "blur(0px)", y: 0, transition: { type: "spring", bounce: 0.3, duration: 1.2 } },
              },
            }}
            className="flex flex-col items-start gap-0"
          >
            {project.period && (
              <p className="mb-2 text-sm text-cream/80">{project.period}</p>
            )}
            <h1 className="text-4xl text-cream sm:text-5xl">{project.name}</h1>
            {project.heroSubtitle && (
              <p className="mt-3 max-w-md text-sm text-cream/85">{project.heroSubtitle}</p>
            )}
          </AnimatedGroup>
        </div>
      </header>

      {/* ── Overview ── */}
      {project.overview && (
        <section className={`${SHELL} py-16`}>
          <Reveal>
            <p className="max-w-2xl text-lg leading-relaxed text-ink/80">{project.overview}</p>
          </Reveal>
        </section>
      )}

      {/* ── Company sections layout (work pages) ── */}
      {hasSections &&
        project.sections!.map((section, i) => (
          <section key={section.heading} className={i % 2 === 1 ? "bg-cream-deep" : undefined}>
            <div className={`${SHELL} py-16`}>
              <div
                className={`grid items-start gap-10 md:grid-cols-2 md:gap-16 ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <Reveal>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-3">
                      <h2 className="text-2xl sm:text-3xl">{section.heading}</h2>
                      {section.label && (
                        <span className="rounded-full border border-ink/20 px-3 py-0.5 text-xs text-muted">
                          {section.label}
                        </span>
                      )}
                    </div>
                    {section.period && (
                      <p className="mt-1 text-sm text-muted">{section.period}</p>
                    )}
                    <ul className="mt-5 space-y-3">
                      {section.bullets.map((bullet, bi) => (
                        <li
                          key={bi}
                          className="flex gap-3 text-base leading-relaxed text-ink/80"
                        >
                          <span className="mt-[0.38em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal delay={0.1}>
                  <SectionVisual
                    showcase={section.showcase}
                    accent={project.accent}
                    label={`${project.name} — ${section.heading}`}
                  />
                </Reveal>
              </div>
            </div>
          </section>
        ))}

      {/* ── Project features layout (side projects) ── */}
      {!hasSections &&
        project.features?.map((f, i) => (
          <section key={f.title} className={i % 2 === 1 ? "bg-cream-deep" : undefined}>
            <div className={`${SHELL} py-16`}>
              <div
                className={`grid items-center gap-10 md:grid-cols-2 md:gap-16 ${
                  i % 2 === 1 ? "md:[&>*:first-child]:order-2" : ""
                }`}
              >
                <Reveal>
                  <div>
                    <h2 className="text-2xl sm:text-3xl">{f.title}</h2>
                    <p className="mt-4 text-base leading-relaxed text-ink/75">{f.body}</p>
                  </div>
                </Reveal>
                <Reveal delay={0.1}>
                  <PlaceholderImage
                    label={`${project.name} — ${f.title}`}
                    accent={project.accent}
                    ratio="aspect-[4/3]"
                  />
                </Reveal>
              </div>
            </div>
          </section>
        ))}

      {/* ── Case study narrative layout ── */}
      {!hasSections && !project.features?.length && project.caseStudySections && (
        <div className={`${SHELL} space-y-0`}>
          {project.caseStudySections.map((section, i) => (
            <Reveal key={i}>
              <div className="mx-auto max-w-2xl py-14">
                {section.heading && (
                  <h2 className="mb-5 text-2xl sm:text-3xl">{section.heading}</h2>
                )}
                {section.body && (
                  <p className="text-base leading-relaxed text-ink/80">{section.body}</p>
                )}
                {section.bullets && (
                  <ul className="mt-4 space-y-3">
                    {section.bullets.map((b, bi) => (
                      <li key={bi} className="flex gap-3 text-base leading-relaxed text-ink/80">
                        <span className="mt-[0.38em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {b}
                      </li>
                    ))}
                  </ul>
                )}
                {section.image && (() => {
                  const ShowcaseCmp = section.showcase ? CASE_STUDY_SHOWCASES[section.showcase] : undefined;
                  if (ShowcaseCmp) return <ShowcaseCmp className="mt-10" />;
                  return (
                    <div
                      className={cn(
                        "mt-10",
                        section.image.size === "half" ? "mx-auto w-[55%]" : "w-full",
                      )}
                    >
                      {section.image.src ? (
                        <Image
                          src={section.image.src}
                          alt={section.image.alt}
                          width={1200}
                          height={675}
                          className="rounded-[10px] w-full object-cover"
                        />
                      ) : (
                        <PlaceholderImage
                          label={section.image.alt}
                          accent={project.accent}
                          ratio={section.image.size === "half" ? "aspect-[3/4]" : "aspect-[16/9]"}
                        />
                      )}
                      {section.image.caption && (
                        <p className="mt-2 text-center text-xs text-muted">{section.image.caption}</p>
                      )}
                    </div>
                  );
                })()}
                {section.imagePair && (() => {
                  const ShowcaseCmp = section.showcase ? CASE_STUDY_SHOWCASES[section.showcase] : undefined;
                  if (ShowcaseCmp) return <ShowcaseCmp className="mt-10" />;
                  return (
                    <div className="mt-10 grid grid-cols-2 gap-5">
                      {section.imagePair.map((img, ii) => (
                        <div key={ii}>
                          {img.src ? (
                            <Image
                              src={img.src}
                              alt={img.alt}
                              width={600}
                              height={450}
                              className="rounded-[10px] w-full object-cover"
                            />
                          ) : (
                            <PlaceholderImage
                              label={img.alt}
                              accent={project.accent}
                              ratio="aspect-[4/3]"
                            />
                          )}
                          {img.caption && (
                            <p className="mt-2 text-center text-xs text-muted">{img.caption}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
              {i < project.caseStudySections!.length - 1 && (
                <div className="mx-auto max-w-2xl border-t border-ink/10" />
              )}
            </Reveal>
          ))}
        </div>
      )}

      {/* ── Footer nav ── */}
      <section className={`${SHELL} py-16`}>
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/15 pt-8">
          <Link
            href="/"
            className="text-sm text-ink/70 underline decoration-ink/30 underline-offset-4 transition-colors hover:text-ink"
          >
            ← Back to all work
          </Link>
          <ButtonLink href="/contact">Get in touch</ButtonLink>
        </div>
      </section>
    </article>
  );
}
