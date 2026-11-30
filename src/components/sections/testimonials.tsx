const testimonials = [
  {
    name: "نام مشتری",
    role: "سمت / مجموعه",
    text: "متن نظر مشتری در این قسمت قرار می‌گیرد.",
  },
  {
    name: "نام مشتری",
    role: "سمت / مجموعه",
    text: "متن نظر مشتری در این قسمت قرار می‌گیرد.",
  },
  {
    name: "نام مشتری",
    role: "سمت / مجموعه",
    text: "متن نظر مشتری در این قسمت قرار می‌گیرد.",
  },
];

export function Testimonials() {
  return (
    <section
      className="section border-t border-border/60"
      aria-labelledby="testimonials-title"
    >
      <div className="container-site">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium tracking-[0.2em] text-accent">
            TESTIMONIALS
          </p>

          <h2 id="testimonials-title" className="text-heading-1">
            نظرات
          </h2>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="flex min-h-64 flex-col rounded-[var(--radius-lg)] border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
            >
              <span className="text-5xl leading-none text-accent/40">
                “
              </span>

              <p className="mt-4 flex-1 leading-8 text-muted-foreground">
                {testimonial.text}
              </p>

              <div className="mt-8 border-t border-border pt-5">
                <h3 className="font-semibold">{testimonial.name}</h3>

                <p className="mt-1 text-sm text-accent">
                  {testimonial.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}