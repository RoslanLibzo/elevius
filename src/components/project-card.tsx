import Link from "next/link";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  category: string;
  year: string;
  title: string;
  stat?: string;
  statLabel?: string;
  href?: string;
  className?: string;
}

export function ProjectCard({
  category,
  year,
  title,
  stat,
  statLabel,
  href = "#",
  className,
}: ProjectCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group relative block overflow-hidden rounded-2xl bg-[var(--surface-container)] transition-all duration-500 hover:bg-[var(--surface-container-high)]",
        className
      )}
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--surface-container-high)]">
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--surface-container)] to-transparent opacity-60" />
        <div className="absolute bottom-4 left-4">
          <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
            {category} / {year}
          </p>
        </div>
      </div>
      <div className="p-6 lg:p-8">
        <h3 className="font-headline text-xl font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors lg:text-2xl">
          {title}
        </h3>
        {stat && (
          <div className="mt-4 flex items-center gap-2">
            <span className="font-mono text-xs text-[var(--tertiary)]">
              {stat}
            </span>
            {statLabel && (
              <span className="font-mono text-xs text-muted-foreground">
                {statLabel}
              </span>
            )}
          </div>
        )}
      </div>
    </Link>
  );
}
