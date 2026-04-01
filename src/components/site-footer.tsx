import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="bg-[var(--surface-container)] mt-auto">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="font-headline text-2xl font-bold tracking-tight text-foreground"
            >
              ELEVIUS
            </Link>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-muted-foreground">
              A premium creative studio crafting bespoke digital experiences
              through strategic design and cutting-edge development.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Navigation
            </p>
            <nav className="mt-6 flex flex-col gap-4">
              {[
                { href: "/", label: "Home" },
                { href: "/portfolio", label: "Portfolio" },
                { href: "/services", label: "Services" },
                { href: "/about", label: "About" },
                { href: "/contact", label: "Contact" },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-foreground/70 transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
              Get in Touch
            </p>
            <div className="mt-6 flex flex-col gap-4">
              <a
                href="mailto:hello@elevius.studio"
                className="text-sm text-foreground/70 transition-colors hover:text-primary"
              >
                hello@elevius.studio
              </a>
              <p className="text-sm text-foreground/70">
                London, United Kingdom
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 pt-10 md:flex-row md:items-center"
          style={{ borderTop: "1px solid rgba(68, 70, 84, 0.15)" }}
        >
          <p className="font-mono text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} Elevius. All rights reserved.
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            Designed &amp; built with precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
