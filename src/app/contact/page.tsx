import type { Metadata } from "next";
import { ContactForm } from "./contact-form";
import { SocialLinks } from "@/components/social-links";
import { Reveal } from "@/components/reveal";
import { profile } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name}.`,
};

const SHELL = "mx-auto max-w-[1100px] px-[6vw] md:px-8";

export default function ContactPage() {
  return (
    <section className={`${SHELL} py-20`}>
      <div className="grid gap-12 md:grid-cols-[1fr_1.1fr] md:gap-20">
        <Reveal>
          <h1 className="text-4xl sm:text-5xl">Let&apos;s talk</h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-ink/75">
            Whether you&apos;re hiring, collaborating, or just want to trade
            notes on product and design — I&apos;d love to hear from you.
          </p>
          <p className="mt-6 text-sm text-ink/70">
            Prefer email?{" "}
            <a
              href={`mailto:${profile.email}`}
              className="font-medium underline decoration-1 underline-offset-4 hover:text-ink"
            >
              {profile.email}
            </a>
          </p>
          <SocialLinks socials={profile.socials} className="mt-6" />
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}
