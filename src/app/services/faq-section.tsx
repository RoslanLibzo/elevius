"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    question: "What is the typical project timeline?",
    answer:
      "Most projects take between 2-6 weeks depending on complexity. A landing page can be delivered in as little as 5 business days, while a full website with CMS integration typically takes 3-4 weeks.",
  },
  {
    question: "Do you offer hosting and maintenance?",
    answer:
      "Yes. Our Essentials tier includes 1 year of hosting. We also offer ongoing Care Plans and Growth Plans for continuous support, updates, and strategic consulting.",
  },
  {
    question: "How do you handle revisions?",
    answer:
      "We work iteratively with weekly check-ins and async updates. Each tier includes a set of revision rounds, and we ensure alignment at every stage so there are no surprises.",
  },
  {
    question: "What technology stack do you use?",
    answer:
      "We build with Next.js, React, Tailwind CSS, and headless CMS platforms like Sanity or Contentful. Our tech choices are driven by performance, scalability, and your specific needs.",
  },
  {
    question: "Can we start with a smaller project?",
    answer:
      "Absolutely. Our Landing tier is designed exactly for this — a high-conversion single page that can be expanded later as your business grows.",
  },
  {
    question: "How does the payment structure work?",
    answer:
      "We typically work with a 50% upfront deposit and 50% on completion. For larger Bespoke projects, we can arrange milestone-based payments.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="max-w-3xl space-y-2">
      {faqs.map((faq, i) => (
        <div
          key={faq.question}
          className="rounded-2xl bg-[var(--surface-container)] transition-colors"
        >
          <button
            onClick={() => setOpenIndex(openIndex === i ? null : i)}
            className="flex w-full items-center justify-between p-6 text-left lg:p-8"
          >
            <span className="pr-4 text-base font-semibold text-foreground">
              {faq.question}
            </span>
            {openIndex === i ? (
              <Minus className="h-5 w-5 shrink-0 text-primary" />
            ) : (
              <Plus className="h-5 w-5 shrink-0 text-muted-foreground" />
            )}
          </button>
          <div
            className={`overflow-hidden transition-all duration-300 ${
              openIndex === i ? "max-h-96 pb-6 lg:pb-8" : "max-h-0"
            }`}
          >
            <p className="px-6 text-sm leading-relaxed text-muted-foreground lg:px-8">
              {faq.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
