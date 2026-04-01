import { cn } from "@/lib/utils";

interface GlowEffectProps {
  variant?: "primary" | "tertiary";
  className?: string;
}

export function GlowEffect({ variant = "primary", className }: GlowEffectProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none absolute rounded-full blur-[150px]",
        variant === "primary"
          ? "bg-[var(--primary-container)]/15"
          : "bg-[var(--tertiary)]/15",
        className
      )}
    />
  );
}
