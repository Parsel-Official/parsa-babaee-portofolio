const experiences = [
  {
    year: "2024 — اکنون",
    title: "عنوان موقعیت شغلی",
    company: "نام مجموعه",
    description: "توضیح کوتاه درباره مسئولیت‌ها و فعالیت‌های این دوره.",
  },
  {
    year: "2022 — 2024",
    title: "عنوان موقعیت شغلی",
    company: "نام مجموعه",
    description: "توضیح کوتاه درباره تجربه و فعالیت‌های این دوره.",
  },
  {
    year: "2020 — 2022",
    title: "عنوان موقعیت شغلی",
    company: "نام مجموعه",
    description: "توضیح کوتاه درباره این تجربه کاری.",
  },
];

export function Experiences() {
  return (
    <section
      id="experience"
      className="section border-t border-border/60"
      aria-labelledby="experience-title"
    >
      <div className="container-site">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium tracking-[0.2em] text-accent">
            EXPERIENCE
          </p>

          <h2 id="experience-title" className="text-heading-1">
            تجربه‌های کاری
          </h2>
        </div>

        <div className="relative mt-14">
          <div className="absolute start-[11px] top-2 bottom-2 w-px bg-border" />

          <div className="space-y-10">
            {experiences.map((experience) => (
              <article
                key={`${experience.year}-${experience.title}`}
                className="relative ps-10"
              >
                <span className="absolute start-0 top-2 size-[23px] rounded-full border-4 border-background bg-accent shadow-[0_0_20px_rgba(254,54,54,0.25)]" />

                <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6 transition-colors duration-300 hover:border-accent/40 md:p-8">
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-xl font-semibold">
                        {experience.title}
                      </h3>

                      <p className="mt-1 text-sm text-accent">
                        {experience.company}
                      </p>
                    </div>

                    <span className="text-sm text-muted-foreground">
                      {experience.year}
                    </span>
                  </div>

                  <p className="mt-5 max-w-3xl leading-8 text-muted-foreground">
                    {experience.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}