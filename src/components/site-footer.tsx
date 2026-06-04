import Link from "next/link";
import { SocialLinks } from "@/components/social-links";
import {
  profile,
  work,
  sideProjects,
  caseStudies,
  type Project,
} from "@/data/portfolio";

function FooterColumn({ title, items }: { title: string; items: Project[] }) {
  return (
    <div>
      <p className="mb-3 text-xs uppercase tracking-[0.14em] text-ink/40">{title}</p>
      <ul className="space-y-2">
        {items.map((p) => (
          <li key={p.slug}>
            <Link
              href={p.external ?? (p.comingSoon ? "#" : `/${p.slug}`)}
              target={p.external ? "_blank" : undefined}
              rel={p.external ? "noopener noreferrer" : undefined}
              className="text-sm text-ink/60 transition-colors hover:text-ink"
            >
              {p.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-cream-deep">
      <div className="mx-auto max-w-[1280px] px-[6vw] py-16 md:px-8">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="text-xl font-medium tracking-tightish transition-opacity hover:opacity-70"
            >
              {profile.name}
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ink/55">
              {profile.role} — {profile.heroLead}
            </p>
            <SocialLinks socials={profile.socials} className="mt-5" />
          </div>

          {/* <div>
            <p className="mb-3 text-xs uppercase tracking-[0.14em] text-ink/40">
              Work with me
            </p>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-ink/60 transition-colors hover:text-ink"
                >
                  Contact me
                </Link>
              </li>
            </ul>
          </div> */}

          <FooterColumn title="Work" items={work} />
          <FooterColumn title="Projects" items={[...sideProjects, ...caseStudies]} />
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-ink/15 pt-6 text-xs text-ink/40 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <p>Designed &amp; built from scratch.</p>
        </div>
      </div>
    </footer>
  );
}
