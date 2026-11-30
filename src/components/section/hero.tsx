import Link from "next/link";

type HeroAction = {
  label: string;
  href: string;
};

type HeroProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
};

export function Hero({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
}: HeroProps) {
  return (
    <section
      className="relative isolate overflow-hidden"
      aria-labelledby="hero-title"
    >
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        aria-hidden="true"
      >
        <div
          className="absolute start-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full opacity-20 blur-3xl"
          style={{
            background:
              "radial-gradient(circle, var(--accent) 0%, transparent 70%)",
          }}
        />

        <div className="absolute inset-0 opacity-[0.03] [background-image:linear-gradient(var(--foreground)_1px,transparent_1px),linear-gradient(90deg,var(--foreground)_1px,transparent_1px)] [background-size:64px_64px]" />
      </div>

      <div className="container-site">
        <div className="grid min-h-[calc(100svh-4rem)] grid-cols-1 items-center gap-16 py-20 lg:grid-cols-2 lg:gap-20 lg:py-24">
          {/* Content */}
          <div className="order-2 max-w-3xl lg:order-1">
            {eyebrow && (
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-accent" />
                <p className="text-caption font-semibold uppercase tracking-[0.2em] text-accent">
                  {eyebrow}
                </p>
              </div>
            )}

            <h1
              id="hero-title"
              className="text-display max-w-3xl text-balance"
            >
              {title}
            </h1>

            {description && (
              <p className="mt-7 max-w-2xl text-body leading-8 text-muted-foreground">
                {description}
              </p>
            )}

            {(primaryAction || secondaryAction) && (
              <div className="mt-9 flex flex-wrap gap-3">
                {primaryAction && (
                  <Link
                    href={primaryAction.href}
                    className="inline-flex min-h-11 items-center justify-center rounded-md bg-accent px-6 text-sm font-semibold text-accent-foreground"
                  >
                    {primaryAction.label}
                  </Link>
                )}

                {secondaryAction && (
                  <Link
                    href={secondaryAction.href}
                    className="inline-flex min-h-11 items-center justify-center rounded-md border border-border px-6 text-sm font-semibold text-foreground"
                  >
                    {secondaryAction.label}
                  </Link>
                )}
              </div>
            )}
          </div>

          {/* Visual */}
<div className="order-1 flex min-h-[24rem] items-center justify-center lg:order-2">
  <div className="flex h-96 w-full items-center justify-center bg-red-500 text-4xl font-bold text-white">
    HERO VISUAL TEST
  </div>
</div>
        </div>
      </div>
    </section>
  );
}