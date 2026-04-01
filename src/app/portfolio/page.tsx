import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlowEffect } from "@/components/glow-effect";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Browse the Elevius portfolio — bespoke websites and digital experiences for ambitious brands.",
};

const categories = [
  "All",
  "E-Commerce",
  "Service Business",
  "Hospitality",
  "Startup",
  "Creative",
];

const projects = [
  {
    title: "L'Essence",
    category: "Hospitality",
    year: "2024",
    slug: "lessence",
    aspect: "aspect-[4/5]",
  },
  {
    title: "Nexus SaaS",
    category: "Startup",
    year: "2023",
    slug: "nexus-saas",
    aspect: "aspect-[4/3]",
  },
  {
    title: "Orizon Store",
    category: "E-Commerce",
    year: "2024",
    slug: "orizon-store",
    aspect: "aspect-[3/4]",
  },
  {
    title: "Vivid Agency",
    category: "Creative",
    year: "2023",
    slug: "vivid-agency",
    aspect: "aspect-[4/3]",
  },
  {
    title: "Capstan Partners",
    category: "Service Business",
    year: "2024",
    slug: "capstan-partners",
    aspect: "aspect-[4/5]",
  },
  {
    title: "Ethos Finance",
    category: "Fintech",
    year: "2024",
    slug: "ethos-finance",
    aspect: "aspect-[4/3]",
  },
];

export default function PortfolioPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-28 lg:py-36">
        <GlowEffect
          variant="primary"
          className="absolute -right-32 top-10 h-[400px] w-[400px]"
        />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Portfolio
          </p>
          <h1
            className="mt-6 max-w-3xl font-headline text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
            style={{ letterSpacing: "-0.04em" }}
          >
            Selected Work
          </h1>
        </div>
      </section>

      {/* Filters */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-wrap gap-3">
          {categories.map((cat, i) => (
            <button
              key={cat}
              className={`rounded-full px-5 py-2 font-mono text-xs uppercase tracking-widest transition-colors ${
                i === 0
                  ? "bg-primary text-primary-foreground"
                  : "bg-[var(--surface-container)] text-muted-foreground hover:bg-[var(--surface-container-high)] hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="columns-1 gap-8 sm:columns-2 lg:columns-3">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/work/cedar-and-stone`}
                className="group mb-8 block break-inside-avoid overflow-hidden rounded-2xl bg-[var(--surface-container)] transition-all duration-500 hover:bg-[var(--surface-container-high)]"
              >
                <div
                  className={`relative w-full overflow-hidden bg-[var(--surface-container-high)] ${project.aspect}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface-container)]/80 to-transparent" />
                  <div className="absolute bottom-4 right-4 flex items-center gap-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-primary">
                      View Project
                    </span>
                    <ArrowRight className="h-3 w-3 text-primary" />
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-headline text-lg font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <div className="mt-2 flex items-center gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {project.category}
                    </span>
                    <span className="h-1 w-1 rounded-full bg-[var(--outline-variant)]" />
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {project.year}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-28 lg:py-36 bg-[var(--surface-container-low)]">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-10">
          <h2
            className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
            style={{ letterSpacing: "-0.04em" }}
          >
            Want to be next?
          </h2>
          <div className="mt-10">
            <Button asChild size="lg" className="font-mono text-xs uppercase tracking-wider">
              <Link href="/contact">Book a free call</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
