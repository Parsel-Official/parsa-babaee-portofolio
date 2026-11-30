const galleryItems = [
  {
    title: "تصویر اول",
    size: "large",
  },
  {
    title: "تصویر دوم",
    size: "normal",
  },
  {
    title: "تصویر سوم",
    size: "normal",
  },
  {
    title: "تصویر چهارم",
    size: "normal",
  },
];

export function Gallery() {
  return (
    <section
      id="gallery"
      className="section border-t border-border/60"
      aria-labelledby="gallery-title"
    >
      <div className="container-site">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium tracking-[0.2em] text-accent">
            GALLERY
          </p>

          <h2 id="gallery-title" className="text-heading-1">
            گالری
          </h2>

          <p className="mt-5 leading-8 text-muted-foreground">
            مجموعه‌ای از تصاویر و لحظات منتخب.
          </p>
        </div>

        <div className="mt-14 grid auto-rows-[220px] gap-4 md:grid-cols-2 lg:grid-cols-4">
          {galleryItems.map((item, index) => (
            <div
              key={item.title}
              className={`group relative overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface-muted ${
                item.size === "large"
                  ? "md:col-span-2 md:row-span-2"
                  : ""
              }`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(254,54,54,0.14),transparent_65%)] transition-transform duration-500 group-hover:scale-110" />

              <div className="absolute inset-6 rounded-[var(--radius-md)] border border-border/50" />

              <span className="absolute bottom-5 start-5 text-4xl font-bold text-foreground/10">
                0{index + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}