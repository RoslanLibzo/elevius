import type { Metadata } from "next";
import { Clock, Calendar, Zap } from "lucide-react";
import { GlowEffect } from "@/components/glow-effect";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free 30-minute discovery call or send us a message. Elevius responds within one business day.",
};

const faqs = [
  {
    icon: Calendar,
    question: "What happens on the call?",
    answer:
      "We listen to your project needs, share ideas, and give you a no-pressure overview of what we\u2019d build.",
  },
  {
    icon: Zap,
    question: "Is the call really free?",
    answer:
      "Always. No credit card. No obligation. Just a conversation to see if we\u2019re a good fit.",
  },
  {
    icon: Clock,
    question: "How soon can we start?",
    answer:
      "We take on a limited number of projects per month. If there\u2019s a slot, we can kick off within days.",
  },
];

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative py-28 lg:py-36">
        <GlowEffect
          variant="tertiary"
          className="absolute -left-40 top-20 h-[400px] w-[400px]"
        />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            Contact
          </p>
          <h1
            className="mt-6 max-w-2xl font-headline text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-6xl lg:text-7xl"
            style={{ letterSpacing: "-0.04em" }}
          >
            Book your free call
          </h1>
          <div className="mt-6 flex items-center gap-3">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              30 MINS
            </span>
          </div>
        </div>
      </section>

      {/* Form + Sidebar */}
      <section className="pb-28 lg:pb-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-12">
            {/* Calendar placeholder + Form */}
            <div className="lg:col-span-7">
              <div className="mb-12 rounded-2xl bg-[var(--surface-container)] p-8 lg:p-10">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                    Interactive Booking System
                  </span>
                </div>
                <p className="mt-4 text-sm text-muted-foreground">
                  Embed your preferred scheduling tool (Cal.com, Calendly, etc.)
                  to allow visitors to book directly.
                </p>
              </div>

              <div className="rounded-2xl bg-[var(--surface-container)] p-8 lg:p-10">
                <h2 className="font-headline text-xl font-semibold tracking-tight text-foreground">
                  Prefer to write first?
                </h2>
                <div className="mt-8">
                  <ContactForm />
                </div>
              </div>
            </div>

            {/* FAQ Sidebar */}
            <div className="space-y-8 lg:col-span-5">
              {faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl bg-[var(--surface-container)] p-8"
                >
                  <h3 className="font-headline text-base font-semibold text-foreground">
                    {faq.question}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
