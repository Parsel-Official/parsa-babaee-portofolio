export function About() {
  return (
    <section
      id="about"
      className="section border-t border-border/60"
      aria-labelledby="about-title"
    >
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          {/* Section title */}
          <div>
            <p className="mb-4 text-sm font-medium tracking-[0.2em] text-accent">
              ABOUT ME
            </p>

            <h2
              id="about-title"
              className="text-heading-1 max-w-md text-balance"
            >
              درباره من
            </h2>
          </div>

          {/* Content */}
          <div className="max-w-3xl">
            <p className="text-xl leading-10 text-foreground">
              این بخش برای معرفی حرفه‌ای، مسیر کاری و زمینه‌های فعالیت پارسا
              بابایی در نظر گرفته شده است.
            </p>

            <p className="mt-6 text-base leading-8 text-muted-foreground">
              محتوای این قسمت بعداً از طریق سیستم مدیریت محتوا قابل ویرایش
              خواهد بود و به اطلاعات ثابت داخل کد وابسته نیست.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-3">
              <div className="rounded-[var(--radius-lg)] border border-border bg-surface/50 p-6">
                <span className="text-2xl font-bold text-accent">01</span>
                <p className="mt-3 text-sm text-muted-foreground">
                  مسیر حرفه‌ای
                </p>
              </div>

              <div className="rounded-[var(--radius-lg)] border border-border bg-surface/50 p-6">
                <span className="text-2xl font-bold text-accent">02</span>
                <p className="mt-3 text-sm text-muted-foreground">
                  تجربه و پروژه‌ها
                </p>
              </div>

              <div className="rounded-[var(--radius-lg)] border border-border bg-surface/50 p-6">
                <span className="text-2xl font-bold text-accent">03</span>
                <p className="mt-3 text-sm text-muted-foreground">
                  همکاری و خدمات
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}