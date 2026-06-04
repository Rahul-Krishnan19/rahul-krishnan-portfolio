"use client";

import { AnimatedGroup } from "@/components/ui/animated-group";

interface Props {
  name: string;
  role: string;
  heroLead: string;
  about: string;
}

export function HeroSection({ name, role, heroLead, about }: Props) {
  const firstName = name.split(" ")[0];

  return (
    <section
      id="about"
      className="relative overflow-hidden"
      style={{
        paddingTop: "clamp(60px, 8vw, 110px)",
        paddingBottom: "clamp(80px, 10vw, 140px)",
      }}
    >
      {/* Subtle radial glow — teal, centred at the top */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 50% -10%, hsl(176.9 28.2% 59.6% / 0.22) 0%, transparent 70%)",
        }}
      />

      <AnimatedGroup
        preset="blur-slide"
        variants={{
          container: {
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.18,
                delayChildren: 0.05,
              },
            },
          },
          item: {
            hidden: { opacity: 0, filter: "blur(12px)", y: 28 },
            visible: {
              opacity: 1,
              filter: "blur(0px)",
              y: 0,
              transition: { type: "spring", bounce: 0.3, duration: 1.5 },
            },
          },
        }}
        className="relative mx-auto max-w-[860px] px-[6vw] text-center md:px-8"
      >
        <h1 className="text-[2.6rem] font-medium leading-[1.1] tracking-tightish sm:text-5xl md:text-[3.8rem] lg:text-[4.5rem]">
          I&apos;m {firstName}, a{" "}
          <em className="font-normal italic underline decoration-1 underline-offset-[6px]">
            {role}
          </em>{" "}
          {heroLead}
        </h1>

        <div className="mt-10">
          <p className="mx-auto max-w-[600px] text-base leading-relaxed text-ink/65 sm:text-[1.05rem]">
            {about}
          </p>
        </div>
      </AnimatedGroup>
    </section>
  );
}
