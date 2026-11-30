export function Contact() {
  return (
    <section
      id="contact"
      className="section border-t border-border/60"
      aria-labelledby="contact-title"
    >
      <div className="container-site">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="mb-4 text-sm font-medium tracking-[0.2em] text-accent">
              CONTACT
            </p>

            <h2 id="contact-title" className="text-heading-1">
              در ارتباط باشیم
            </h2>

            <p className="mt-6 max-w-md leading-8 text-muted-foreground">
              برای همکاری، پروژه یا دریافت اطلاعات بیشتر می‌توانید با من در
              ارتباط باشید.
            </p>
          </div>

          <form className="rounded-[var(--radius-lg)] border border-border bg-surface p-7 md:p-9">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="text-sm text-muted-foreground"
                >
                  نام
                </label>

                <input
                  id="contact-name"
                  type="text"
                  className="mt-2 h-12 w-full rounded-[var(--radius-md)] border border-border bg-background px-4 text-sm outline-none transition-colors focus:border-accent"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="text-sm text-muted-foreground"
                >
                  ایمیل
                </label>

                <input
                  id="contact-email"
                  type="email"
                  className="mt-2 h-12 w-full rounded-[var(--radius-md)] border border-border bg-background px-4 text-sm outline-none transition-colors focus:border-accent"
                />
              </div>
            </div>

            <div className="mt-6">
              <label
                htmlFor="contact-subject"
                className="text-sm text-muted-foreground"
              >
                موضوع
              </label>

              <input
                id="contact-subject"
                type="text"
                className="mt-2 h-12 w-full rounded-[var(--radius-md)] border border-border bg-background px-4 text-sm outline-none transition-colors focus:border-accent"
              />
            </div>

            <div className="mt-6">
              <label
                htmlFor="contact-message"
                className="text-sm text-muted-foreground"
              >
                پیام
              </label>

              <textarea
                id="contact-message"
                rows={6}
                className="mt-2 w-full resize-none rounded-[var(--radius-md)] border border-border bg-background p-4 text-sm outline-none transition-colors focus:border-accent"
              />
            </div>

            <button
              type="submit"
              className="mt-6 h-12 w-full rounded-[var(--radius-md)] bg-accent px-6 text-sm font-semibold text-accent-foreground transition-transform duration-300 hover:-translate-y-0.5"
            >
              ارسال پیام
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}