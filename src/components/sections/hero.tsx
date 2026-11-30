import Link from "next/link";

type HeroProps = {
  title: string;
};

export function Hero({ title }: HeroProps) {
  return (
    <section className="relative min-h-[calc(100svh-4rem)] overflow-hidden">
      {/* Grid Background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Red Glow */}
      <div
        className="pointer-events-none absolute -start-40 top-1/2 size-[34rem] -translate-y-1/2 rounded-full bg-accent/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="container-site relative flex min-h-[calc(100svh-4rem)] items-center">
        <div className="grid w-full items-center gap-16 py-20 lg:grid-cols-2">
          
          {/* Text */}
          <div className="relative z-10">
            <p className="mb-5 text-sm font-medium tracking-[0.25em] text-accent">
              PERSONAL PORTFOLIO
            </p>

            <h1 className="text-display max-w-4xl text-balance">
              {title}
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-9 text-muted-foreground">
              وب‌سایت شخصی و حرفه‌ای
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link
                href="#portfolio"
                className="inline-flex h-12 items-center justify-center rounded-[var(--radius-md)] bg-accent px-7 text-sm font-semibold text-accent-foreground transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(254,54,54,0.2)]"
              >
                مشاهده پروژه‌ها
              </Link>

              <Link
                href="#contact"
                className="inline-flex h-12 items-center justify-center rounded-[var(--radius-md)] border border-border bg-surface/50 px-7 text-sm font-semibold text-foreground backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/50"
              >
                ارتباط با من
              </Link>
            </div>
          </div>

          {/* Visual */}
          <div
            className="relative mx-auto flex aspect-square w-full max-w-[30rem] items-center justify-center"
            aria-hidden="true"
          >
            {/* Outer Ring */}
            <div className="absolute inset-[5%] rounded-full border border-border/60" />

            {/* Middle Ring */}
            <div className="absolute inset-[17%] rounded-full border border-accent/25" />

            {/* Inner Ring */}
            <div className="absolute inset-[30%] rounded-full border border-accent/50" />

            {/* Glow */}
            <div className="absolute inset-[31%] rounded-full bg-accent/10 blur-3xl" />

            {/* Center */}
            <div className="relative flex size-32 items-center justify-center rounded-full border border-accent/50 bg-surface/80 shadow-[0_0_80px_rgba(254,54,54,0.15)] backdrop-blur-md">
              <span className="text-3xl font-bold tracking-tight">
                PB
              </span>
            </div>

            {/* Crosshair */}
            <span className="absolute start-1/2 top-0 h-full w-px -translate-x-1/2 bg-border/40" />
            <span className="absolute start-0 top-1/2 h-px w-full -translate-y-1/2 bg-border/40" />

            {/* Accent Points */}
            <span className="absolute start-[7%] top-1/2 size-2 rounded-full bg-accent shadow-[0_0_20px_var(--accent)]" />
            <span className="absolute end-[7%] top-1/2 size-2 rounded-full bg-accent shadow-[0_0_20px_var(--accent)]" />
            <span className="absolute start-1/2 top-[7%] size-2 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_20px_var(--accent)]" />
            <span className="absolute bottom-[7%] start-1/2 size-2 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_20px_var(--accent)]" />
          </div>
        </div>
      </div>
    </section>
  );
}