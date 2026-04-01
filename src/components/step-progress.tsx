interface Step {
  number: string;
  label: string;
  title: string;
  description: string;
}

interface StepProgressProps {
  steps: Step[];
}

export function StepProgress({ steps }: StepProgressProps) {
  return (
    <div className="grid gap-20 md:gap-28 lg:gap-36">
      {steps.map((step) => (
        <div key={step.number} className="grid items-start gap-8 md:grid-cols-12">
          <div className="md:col-span-3">
            <span className="font-headline text-7xl font-bold text-[var(--primary-container)]/20 lg:text-8xl">
              {step.number}
            </span>
          </div>
          <div className="md:col-span-9">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              {step.label}
            </p>
            <h3 className="mt-4 font-headline text-2xl font-semibold tracking-tight text-foreground lg:text-3xl">
              {step.title}
            </h3>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
              {step.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
