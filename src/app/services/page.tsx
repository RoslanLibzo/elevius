import type { Metadata } from "next";
import Link from "next/link";
import {
  Monitor,
  Sparkles,
  Layers,
  Target,
  Zap,
  Plug,
  Check,
  ArrowRight,
  Plus,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { GlowEffect } from "@/components/glow-effect";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";
import { FaqSection } from "./faq-section";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Web architecture, brand systems, product design, and creative strategy — explore Elevius service tiers and transparent pricing.",
};

const services = [
  {
    icon: Monitor,
    title: "Web Architecture",
    description:
      "Custom, high-performance web applications built with modern frameworks for ultimate speed and scalability.",
  },
  {
    icon: Sparkles,
    title: "Brand Systems",
    description:
      "Defining visual identities that command authority. More than logos, we build living design languages.",
  },
  {
    icon: Layers,
    title: "Product Design",
    description:
      "User-centric interfaces that bridge the gap between complex utility and aesthetic delight.",
  },
  {
    icon: Target,
    title: "Creative Strategy",
    description:
      "Editorial-led direction to ensure your digital presence aligns perfectly with your brand\u2019s north star.",
  },
  {
    icon: Zap,
    title: "Performance",
    description:
      "Meticulous optimization and technical SEO that ensures your brand is seen and experienced instantly.",
  },
  {
    icon: Plug,
    title: "API Integration",
    description:
      "Seamlessly connecting your ecosystem through robust, secure, and future-proof integrations.",
  },
];

const tiers = [
  {
    name: "Landing",
    description: "High-conversion editorial single pages.",
    price: "$4,500",
    features: ["Custom Design System", "5 Content Sections", "Mobile Responsive"],
    cta: "Select Tier",
    popular: false,
  },
  {
    name: "Essentials",
    description: "Complete digital presence for startups.",
    price: "$8,000",
    features: [
      "Full 5-Page Website",
      "Basic CMS Integration",
      "SEO Foundation",
      "1 Year Hosting",
    ],
    cta: "Start Project",
    popular: true,
  },
  {
    name: "Bespoke",
    description: "Custom tools and complex ecosystems.",
    price: "$15,000",
    features: [
      "Custom Functionality",
      "Advanced Animations",
      "Full CMS Ownership",
    ],
    cta: "Inquire",
    popular: false,
  },
];

const retainers = [
  {
    name: "The Care Plan",
    description:
      "Peace of mind for your digital infrastructure. We handle updates, security, and minor tweaks every month.",
    hours: "10 HOURS / MONTH",
  },
  {
    name: "The Growth Plan",
    description:
      "For brands that never stop evolving. Includes strategic consulting, A/B testing, and new feature rollouts.",
    hours: "30 HOURS / MONTH",
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-28 lg:py-36">
        <GlowEffect
          variant="primary"
          className="absolute -left-32 top-20 h-[400px] w-[400px]"
        />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Services &amp; Pricing
          </p>
          <h1
            className="mt-6 max-w-3xl font-headline text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
            style={{ letterSpacing: "-0.04em" }}
          >
            What we do
          </h1>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Tiers */}
      <section className="py-28 lg:py-36 bg-[var(--surface-container-low)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            label="01 / PROJECT TIERS"
            title="Predictable project pricing."
          />

          <div className="mt-16 grid gap-8 md:grid-cols-3 lg:mt-20">
            {tiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl p-8 transition-all duration-300 lg:p-10 ${
                  tier.popular
                    ? "bg-[var(--surface-container-high)] ring-1 ring-[var(--primary-container)]/30"
                    : "bg-[var(--surface-container)]"
                }`}
              >
                {tier.popular && (
                  <span className="absolute -top-3 right-8 rounded-full bg-[var(--primary-container)] px-4 py-1 font-mono text-[10px] uppercase tracking-widest text-[var(--on-primary-container)]">
                    Most Popular
                  </span>
                )}
                <h3 className="font-headline text-xl font-semibold tracking-tight text-foreground">
                  {tier.name}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {tier.description}
                </p>
                <p className="mt-6">
                  <span className="font-headline text-4xl font-bold text-foreground">
                    {tier.price}
                  </span>
                  <span className="ml-1 font-mono text-xs text-muted-foreground">
                    USD
                  </span>
                </p>
                <ul className="mt-8 space-y-4">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center gap-3 text-sm text-foreground/80"
                    >
                      <Check className="h-4 w-4 shrink-0 text-[var(--tertiary)]" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button
                    asChild
                    variant={tier.popular ? "default" : "outline"}
                    className="w-full font-mono text-xs uppercase tracking-wider border-[var(--outline-variant)]/15"
                  >
                    <Link href="/contact">{tier.cta}</Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Retainers */}
      <section className="py-28 lg:py-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading
            label="02 / CONTINUOUS SUPPORT"
            title="Maintenance & Growth Retainers."
          />

          <div className="mt-16 grid gap-8 md:grid-cols-2 lg:mt-20">
            {retainers.map((retainer) => (
              <div
                key={retainer.name}
                className="rounded-2xl bg-[var(--surface-container)] p-8 lg:p-10"
              >
                <h3 className="font-headline text-xl font-semibold tracking-tight text-foreground">
                  {retainer.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {retainer.description}
                </p>
                <p className="mt-6 font-mono text-xs uppercase tracking-widest text-[var(--tertiary)]">
                  {retainer.hours}
                </p>
                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground transition-colors hover:text-primary"
                >
                  Learn more <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-28 lg:py-36 bg-[var(--surface-container-low)]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeading title="Frequently Asked Questions" />
          <div className="mt-16 lg:mt-20">
            <FaqSection />
          </div>
        </div>
      </section>
    </>
  );
}
