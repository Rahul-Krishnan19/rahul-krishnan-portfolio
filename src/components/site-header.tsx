"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "@/components/icons";
import { SocialLinks } from "@/components/social-links";
import {
  profile,
  work,
  sideProjects,
  caseStudies,
  type Project,
} from "@/data/portfolio";
import { cn } from "@/lib/cn";

type Folder = { label: string; items: Project[] };

const FOLDERS: Folder[] = [
  { label: "Work", items: work },
  { label: "Side Projects", items: sideProjects },
  { label: "Other Works", items: caseStudies },
];

function itemHref(p: Project) {
  return p.external ?? (p.comingSoon ? "#" : `/${p.slug}`);
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 bg-cream/85 backdrop-blur-md transition-shadow duration-300",
        scrolled ? "shadow-[0_1px_0_0_rgba(0,0,0,0.08)]" : "",
      )}
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-[6vw] py-5 md:px-8">
        <Link
          href="/"
          className="text-lg font-medium tracking-tightish text-ink transition-opacity hover:opacity-70"
        >
          {profile.name}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {FOLDERS.map((folder) => (
            <div key={folder.label} className="group relative">
              <button
                type="button"
                className="inline-flex items-center gap-1 py-2 text-sm text-ink/80 transition-colors hover:text-ink"
              >
                {folder.label}
                <ChevronDown className="h-3.5 w-3.5 transition-transform duration-200 group-hover:rotate-180" />
              </button>
              <div className="invisible absolute left-1/2 top-full -translate-x-1/2 translate-y-1 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                <div className="min-w-[200px] rounded-[10px] border border-ink/10 bg-cream p-2 shadow-lg">
                  {folder.items.map((item) => (
                    <Link
                      key={item.slug}
                      href={itemHref(item)}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="block rounded-[6px] px-3 py-2 text-sm text-ink/75 transition-colors hover:bg-ink/[0.06] hover:text-ink"
                    >
                      {item.name}
                      {item.comingSoon && (
                        <span className="ml-2 text-xs text-muted">soon</span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          ))}
          <Link
            href="https://drive.google.com/file/d/1UIyJAYcTMUyCIHtodZg-qfQbuNjFy7Jn/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="py-2 text-sm text-ink/80 transition-colors hover:text-ink"
          >
            Resume
          </Link>
          {/* <Link
            href="/contact"
            className="py-2 text-sm text-ink/80 transition-colors hover:text-ink"
          >
            Contact
          </Link> */}
          <SocialLinks socials={profile.socials} size="sm" className="ml-2" />
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="relative h-6 w-7 lg:hidden"
        >
          <span
            className={cn(
              "absolute left-0 block h-0.5 w-7 bg-ink transition-all duration-300",
              open ? "top-3 rotate-45" : "top-1",
            )}
          />
          <span
            className={cn(
              "absolute left-0 top-3 block h-0.5 w-7 bg-ink transition-all duration-200",
              open ? "opacity-0" : "opacity-100",
            )}
          />
          <span
            className={cn(
              "absolute left-0 block h-0.5 w-7 bg-ink transition-all duration-300",
              open ? "top-3 -rotate-45" : "top-5",
            )}
          />
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "overflow-hidden border-t border-ink/10 bg-cream lg:hidden",
          "transition-[max-height,opacity] duration-300 ease-out",
          open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0",
        )}
      >
        <div
          className="space-y-6 px-[6vw] py-6"
          onClick={(e) => {
            // Close the drawer when any nav link inside is tapped.
            if ((e.target as HTMLElement).closest("a")) setOpen(false);
          }}
        >
          {FOLDERS.map((folder) => (
            <div key={folder.label}>
              <p className="mb-2 text-xs uppercase tracking-[0.14em] text-muted">
                {folder.label}
              </p>
              <ul className="space-y-1">
                {folder.items.map((item) => (
                  <li key={item.slug}>
                    <Link
                      href={itemHref(item)}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noopener noreferrer" : undefined}
                      className="block py-1.5 text-base text-ink/85"
                    >
                      {item.name}
                      {item.comingSoon && (
                        <span className="ml-2 text-xs text-muted">soon</span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <Link
            href="https://drive.google.com/file/d/1UIyJAYcTMUyCIHtodZg-qfQbuNjFy7Jn/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
            className="block py-1.5 text-base font-medium text-ink"
          >
            Resume
          </Link>
          {/* <Link href="/contact" className="block py-1.5 text-base font-medium text-ink">
            Contact
          </Link> */}
          <SocialLinks socials={profile.socials} className="pt-2" />
        </div>
      </div>
    </header>
  );
}
