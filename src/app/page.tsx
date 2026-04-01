import Link from "next/link";
import { ArrowRight, Zap, PenTool, TrendingUp, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlowEffect } from "@/components/glow-effect";
import { SectionHeading } from "@/components/section-heading";
import { StepProgress } from "@/components/step-progress";
import { ProjectCard } from "@/components/project-card";

const stats = [
  { value: "12", label: "Projects Delivered" },
  { value: "100%", label: "On Time" },
  { value: "5★", label: "Rated" },
];

const features = [
  {
    icon: Zap,
    title: "Fast Delivery",
    description:
      "Websites built in 5 to 21 days without cutting corners on quality.",
  },
  {
    icon: PenTool,
    title: "Bespoke Design",
    description:
      "No templates. Every pixel is purpose-built to match your brand identity.",
  },
  {
    icon: TrendingUp,
    title: "Built to Convert",
    description:
      "Mobile-first, SEO-ready, clean code designed to turn visitors into customers.",
  },
];

const steps = [
  {
    number: "01",
    label: "01 / CONCEPT",
    title: "Discovery Call",
    description:
      "We learn your goals, audience, and technical needs to create a strategic roadmap.",
  },
  {
    number: "02",
    label: "02 / EXECUTION",
    title: "Design & Build",
    description:
      "We work fast with iterative feedback to turn the strategy into a high-performance site.",
  },
  {
    number: "03",
    label: "03 / PERFORMANCE",
    title: "Launch & Hand-Off",
    description:
      "We go live, optimize for speed, and give you the keys with a clear training session.",
  },
];

const testimonials = [
  {
    quote:
      "The speed of delivery was matched only by the precision of the design. We went live two weeks ahead of schedule.",
    name: "Marcus Chen",
    role: "CTO, Zenith Group",
  },
  {
    quote:
      "Elevius understood our brand perfectly. The bespoke approach really set us apart from our template-using competitors.",
    name: "Sarah Jenkins",
    role: "Founder, Bloom Agency",
  },
  {
    quote:
      "Highly professional, incredible communication, and a final product that truly performs. Our conversions are up significantly.",
    name: "David Ross",
    role: "CEO, InnovateX",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-32 lg:py-44">
        <GlowEffect
          variant="primary"
          className="absolute -right-40 top-20 h-[500px] w-[500px]"
        />
        <GlowEffect
          variant="tertiary"
          className="absolute -left-32 bottom-0 h-[400px] w-[400px]"
        />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Trusted by
          </p>

          <h1
            className="mt-8 max-w-4xl font-headline text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-8xl"
            style={{ letterSpacing: "-0.04em" }}
          >
            Elevius{" "}
            <span className="text-primary">|</span>{" "}
            Web Studio
          </h1>

          <div className="mt-12 flex flex-wrap gap-10">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-headline text-2xl font-bold text-foreground lg:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-xs text-muted-foreground">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <Button asChild size="lg" className="font-mono text-xs uppercase tracking-wider">
              <Link href="/contact">Start a Project</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="font-mono text-xs uppercase tracking-wider border-[var(--outline-variant)]/15 hover:border-transparent"
            >
              <Link href="/portfolio">
                View Work <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-28 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading title="Everything you need. Nothing you don't." />

          <div className="mt-16 grid gap-8 md:grid-cols-3 lg:mt-20">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl bg-[var(--surface-container)] p-8 transition-all duration-300 hover:bg-[var(--surface-container-high)] lg:p-10"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--primary-container)]/10">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mt-6 font-headline text-lg font-semibold tracking-tight text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-28 lg:py-36 bg-[var(--surface-container-low)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading title="How it works" />
          <div className="mt-20 lg:mt-28">
            <StepProgress steps={steps} />
          </div>
        </div>
      </section>

      {/* Recent Work */}
      <section className="relative py-28 lg:py-36">
        <GlowEffect
          variant="primary"
          className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2"
        />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex items-end justify-between">
            <SectionHeading title="Recent work" />
            <Link
              href="/portfolio"
              className="hidden font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary md:inline-flex md:items-center md:gap-2"
            >
              See all work <ArrowRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:mt-20">
            <ProjectCard
              category="Fintech"
              year="2024"
              title="VantEdge Capital"
              stat="↑ 40%"
              statLabel="more enquiries"
              href="/portfolio"
            />
            <ProjectCard
              category="SaaS"
              year="2023"
              title="Nexus Flow"
              stat="98"
              statLabel="Lighthouse Score"
              href="/portfolio"
            />
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
            >
              See all work <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-28 lg:py-36 bg-[var(--surface-container-low)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading title="What clients say" />

          <div className="mt-16 grid gap-8 md:grid-cols-3 lg:mt-20">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl bg-[var(--surface-container)] p-8 lg:p-10"
              >
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-[var(--tertiary)] text-[var(--tertiary)]"
                    />
                  ))}
                </div>
                <blockquote className="mt-6 text-sm leading-relaxed text-foreground/80">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>
                <div className="mt-6">
                  <p className="text-sm font-semibold text-foreground">
                    {t.name}
                  </p>
                  <p className="mt-1 font-mono text-xs text-muted-foreground">
                    {t.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-28 lg:py-36">
        <GlowEffect
          variant="tertiary"
          className="absolute right-0 top-0 h-[400px] w-[400px]"
        />
        <div className="relative mx-auto max-w-7xl px-6 text-center lg:px-10">
          <h2
            className="mx-auto max-w-2xl font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
            style={{ letterSpacing: "-0.04em" }}
          >
            Ready to build something exceptional?
          </h2>
          <div className="mt-10">
            <Button asChild size="lg" className="font-mono text-xs uppercase tracking-wider">
              <Link href="/contact">Book a Call</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
