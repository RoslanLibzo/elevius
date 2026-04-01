"use client";

import { useActionState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { submitContactForm, type ContactFormState } from "./actions";

const projectTypes = [
  "Landing Page",
  "Full Website",
  "E-Commerce",
  "Redesign",
  "Not Sure Yet",
];

export function ContactForm() {
  const [state, formAction, isPending] = useActionState<ContactFormState, FormData>(
    submitContactForm,
    { success: false }
  );

  if (state.success) {
    return (
      <div className="rounded-2xl bg-[var(--surface-container)] p-8 lg:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--tertiary)]/10">
          <span className="text-[var(--tertiary)] text-xl">&#10003;</span>
        </div>
        <h3 className="mt-6 font-headline text-xl font-semibold text-foreground">
          Message sent
        </h3>
        <p className="mt-3 text-sm text-muted-foreground">
          We respond within one business day.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      {state.error && (
        <div className="rounded-xl bg-destructive/10 p-4 text-sm text-destructive">
          {state.error}
        </div>
      )}

      <div className="space-y-2">
        <Label htmlFor="name" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Your name
        </Label>
        <Input
          id="name"
          name="name"
          required
          placeholder="Jane Doe"
          className="bg-[var(--surface-container-lowest)] border-[var(--outline-variant)]/15 focus:border-primary/60 placeholder:text-muted-foreground/40"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Email address
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          required
          placeholder="jane@company.com"
          className="bg-[var(--surface-container-lowest)] border-[var(--outline-variant)]/15 focus:border-primary/60 placeholder:text-muted-foreground/40"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="company" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Company name (Optional)
        </Label>
        <Input
          id="company"
          name="company"
          placeholder="Acme Inc."
          className="bg-[var(--surface-container-lowest)] border-[var(--outline-variant)]/15 focus:border-primary/60 placeholder:text-muted-foreground/40"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="projectType" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Project type
        </Label>
        <select
          id="projectType"
          name="projectType"
          className="flex h-10 w-full rounded-full border border-[var(--outline-variant)]/15 bg-[var(--surface-container-lowest)] px-4 py-2 text-sm text-foreground focus:border-primary/60 focus:outline-none focus:ring-2 focus:ring-ring/20"
        >
          {projectTypes.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="message" className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          Tell us about your project
        </Label>
        <Textarea
          id="message"
          name="message"
          required
          rows={5}
          placeholder="Describe your project, goals, and timeline..."
          className="bg-[var(--surface-container-lowest)] border-[var(--outline-variant)]/15 focus:border-primary/60 placeholder:text-muted-foreground/40 rounded-2xl"
        />
      </div>

      <Button
        type="submit"
        disabled={isPending}
        size="lg"
        className="w-full font-mono text-xs uppercase tracking-wider"
      >
        {isPending ? "Sending..." : "Send Message"}
      </Button>

      <p className="text-center font-mono text-xs text-muted-foreground">
        We respond within one business day.
      </p>
    </form>
  );
}
