import type { Metadata } from "next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { GlowEffect } from "@/components/glow-effect";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "About",
  description:
    "Elevius is a small studio with a clear mission: beautiful websites, delivered fast.",
};

const values = [
  {
    title: "Speed without shortcuts",
    description:
      "We believe momentum is a competitive advantage. By leveraging modern tech stacks and refined workflows, we deliver high-performance products in weeks, not months.",
  },
  {
    title: "Radical transparency",
    description:
      "No hidden fees, no opaque timelines. You have direct access to our designers and developers at all times, ensuring absolute alignment throughout the build.",
  },
  {
    title: "Less but better",
    description:
      "We reject clutter. Our designs are rooted in the editorial tradition\u2014where every element serves a specific purpose and white space is used as a powerful tool.",
  },
  {
    title: "Outcomes over outputs",
    description:
      "A website is a tool, not just a gallery piece. We focus on conversion, performance, and scalability to ensure your digital presence drives actual growth.",
  },
];

const processSteps = [
  {
    number: "1",
    title: "Book a call",
    description:
      "We start with a 30-minute discovery session to understand your goals, target audience, and project scope.",
  },
  {
    number: "2",
    title: "Proposal",
    description:
      "Within 48 hours, you\u2019ll receive a detailed roadmap with transparent pricing and a guaranteed launch date.",
  },
  {
    number: "3",
    title: "Start building",
    description:
      "Once we kick off, we move straight into high-fidelity design and development in parallel to maximize speed.",
  },
  {
    number: "4",
    title: "Progress updates",
    description:
      "Weekly asynchronous updates and Loom demos keep you informed without the need for endless meetings.",
  },
  {
    number: "5",
    title: "Launch",
    description:
      "After rigorous testing, we go live. We provide a full handover and training to ensure you\u2019re in complete control.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-28 lg:py-36">
        <GlowEffect
          variant="primary"
          className="absolute -right-40 top-10 h-[500px] w-[500px]"
        />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            About
          </p>
          <h1
            className="mt-6 max-w-3xl font-headline text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
            style={{ letterSpacing: "-0.04em" }}
          >
            We&rsquo;re Elevius.
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            A small studio with a clear mission: beautiful websites, delivered
            fast.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-28 lg:py-36 bg-[var(--surface-container-low)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-base leading-[1.8] text-foreground/80">
                Elevius was born out of a desire to strip away the unnecessary
                layers of traditional agency work. We realized that the most
                impactful digital experiences aren&rsquo;t built by massive
                committees, but by tight-knit teams who obsess over every pixel
                and line of code.
              </p>
              <p className="mt-8 text-base leading-[1.8] text-foreground/80">
                As a small, focused team, we don&rsquo;t just take on projects;
                we form partnerships. This intimacy allows us to move with a
                speed and precision that larger competitors simply can&rsquo;t
                match, delivering bespoke high-end aesthetics without the wait.
              </p>
            </div>
            <div className="flex items-end lg:col-span-5">
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                EST. 2024 / STUDIO_VIEW
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-28 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading title="What we stand for" />
          <div className="mt-16 grid gap-12 md:grid-cols-2 lg:mt-20 lg:gap-16">
            {values.map((value) => (
              <div key={value.title}>
                <h3 className="font-headline text-xl font-semibold tracking-tight text-foreground">
                  {value.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-28 lg:py-36 bg-[var(--surface-container-low)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading title="What working with us looks like" />
          <div className="mt-16 space-y-16 lg:mt-20 lg:space-y-20">
            {processSteps.map((step) => (
              <div
                key={step.number}
                className="grid items-start gap-6 md:grid-cols-12"
              >
                <div className="md:col-span-2">
                  <span className="font-headline text-6xl font-bold text-[var(--primary-container)]/20">
                    {step.number}
                  </span>
                </div>
                <div className="md:col-span-10">
                  <h3 className="font-headline text-xl font-semibold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                    {step.description}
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
          className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2"
        />
        <div className="relative mx-auto max-w-7xl px-6 text-center lg:px-10">
          <h2
            className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
            style={{ letterSpacing: "-0.04em" }}
          >
            Think we&rsquo;re a good fit?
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
