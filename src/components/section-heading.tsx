import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  label?: string;
  title: string;
  className?: string;
}

export function SectionHeading({ label, title, className }: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", className)}>
      {label && (
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-6">
          {label}
        </p>
      )}
      <h2 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
        style={{ letterSpacing: "-0.04em" }}
      >
        {title}
      </h2>
    </div>
  );
}
