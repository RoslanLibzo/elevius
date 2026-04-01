import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlowEffect } from "@/components/glow-effect";

export const metadata: Metadata = {
  title: "Case Study: Cedar & Stone",
  description:
    "How Elevius helped Cedar & Stone achieve 184% organic traffic growth through editorial-first design and headless CMS architecture.",
};

const stats = [
  { value: "184%", label: "Organic Traffic Growth" },
  { value: "2.4s", label: "Avg. Page Load Time" },
  { value: "32k", label: "Unique Monthly Visits" },
];

const services = [
  "Custom Design System",
  "CMS Integration",
  "SEO Foundation",
  "Performance Optimisation",
  "Copywriting Support",
];

export default function CaseStudyPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-28 lg:py-36">
        <GlowEffect
          variant="primary"
          className="absolute -right-40 top-10 h-[500px] w-[500px]"
        />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-3 w-3" /> Back to Portfolio
          </Link>

          <p className="mt-10 font-mono text-xs uppercase tracking-widest text-[var(--tertiary)]">
            Case Study
          </p>
          <h1
            className="mt-4 max-w-3xl font-headline text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
            style={{ letterSpacing: "-0.04em" }}
          >
            Cedar &amp; Stone
          </h1>
        </div>
      </section>

      {/* Cover Image Placeholder */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative aspect-[21/9] w-full overflow-hidden rounded-2xl bg-[var(--surface-container)]">
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary-container)]/5 to-[var(--tertiary-container)]/5" />
          <div className="absolute bottom-6 left-6">
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Hospitality / 2024
            </p>
          </div>
        </div>
      </section>

      {/* Challenge & Approach */}
      <section className="py-28 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-20 lg:grid-cols-2 lg:gap-28">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                01 / The Challenge
              </p>
              <div className="mt-8 space-y-6 text-base leading-[1.8] text-foreground/80">
                <p>
                  Cedar &amp; Stone came to us with a fragmented visual identity
                  that failed to communicate their premium market position. Their
                  existing digital presence was sluggish, difficult to navigate,
                  and lacked the architectural soul of their physical property.
                </p>
                <p>
                  The goal was to build a system that converted casual browsers
                  into high-intent guests while maintaining the studio&rsquo;s
                  philosophy of &ldquo;minimalism with character.&rdquo; We
                  needed to solve for speed without sacrificing the rich,
                  high-resolution imagery essential for luxury hospitality.
                </p>
              </div>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                02 / Our Approach
              </p>
              <div className="mt-8 space-y-6 text-base leading-[1.8] text-foreground/80">
                <p>
                  We utilized an editorial-first design language, treating every
                  screen as a double-page spread. By implementing a headless CMS
                  architecture, we ensured that the back-end performance matched
                  the sophisticated front-end aesthetic.
                </p>
                <p>
                  Our strategy focused on &ldquo;micro-moments of
                  luxury&rdquo;\u2014intentional white space, smooth scroll
                  interactions, and a typography-driven hierarchy that allows the
                  property&rsquo;s photography to command the narrative. The
                  result is a seamless digital extension of the guest experience.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Delivered */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Services delivered
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            {services.map((service) => (
              <span
                key={service}
                className="rounded-full bg-[var(--surface-container)] px-5 py-2 font-mono text-xs text-muted-foreground"
              >
                {service}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Second Image Placeholder */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[var(--surface-container-high)]">
          <div className="absolute inset-0 bg-gradient-to-br from-[var(--tertiary)]/5 to-transparent" />
        </div>
      </section>

      {/* Results */}
      <section className="py-28 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-10 sm:grid-cols-3">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="font-headline text-5xl font-bold text-foreground lg:text-6xl">
                  {stat.value}
                </p>
                <p className="mt-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-20 lg:py-28 bg-[var(--surface-container-low)]">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <blockquote
            className="font-headline text-xl leading-relaxed text-foreground sm:text-2xl lg:text-3xl"
            style={{ letterSpacing: "-0.02em" }}
          >
            &ldquo;The team at Elevius didn&rsquo;t just build a website; they
            captured the invisible feeling of our hotel. The transition from
            physical to digital is now seamless, and the results in bookings
            speak for themselves.&rdquo;
          </blockquote>
          <p className="mt-8 text-sm font-semibold text-foreground">
            Arthur Stone
          </p>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            Managing Director, Cedar &amp; Stone
          </p>
        </div>
      </section>

      {/* Navigation */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex items-center justify-between">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-3 w-3" /> Previous Project
            </Link>
            <Button asChild size="sm" className="font-mono text-xs uppercase tracking-wider">
              <Link href="/contact">Start Your Project</Link>
            </Button>
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
            >
              Next Project <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
