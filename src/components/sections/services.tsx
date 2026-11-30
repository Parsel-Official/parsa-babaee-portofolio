"use client";

import { useState } from "react";

const services = [
  {
    title: "طراحی و توسعه وب",
    description: "طراحی و توسعه وب‌سایت‌های مدرن و اختصاصی.",
  },
  {
    title: "توسعه نرم‌افزار",
    description: "پیاده‌سازی نرم‌افزار و سیستم‌های اختصاصی متناسب با نیاز پروژه.",
  },
  {
    title: "مشاوره فنی",
    description: "بررسی نیازمندی‌ها و ارائه راهکار برای اجرای بهتر پروژه.",
  },
];

export function Services() {
  const [activeService, setActiveService] = useState<string | null>(null);
  const [phone, setPhone] = useState("");

  return (
    <section
      id="services"
      className="section border-t border-border/60"
      aria-labelledby="services-title"
    >
      <div className="container-site">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium tracking-[0.2em] text-accent">
            SERVICES
          </p>

          <h2 id="services-title" className="text-heading-1">
            خدمات
          </h2>

          <p className="mt-5 leading-8 text-muted-foreground">
            خدمات قابل ارائه برای پروژه‌ها و همکاری‌های حرفه‌ای.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const isActive = activeService === service.title;

            return (
<article
  key={service.title}
  className="group flex flex-col rounded-[var(--radius-lg)] border border-border bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
>
  <div className="flex aspect-[16/9] items-center justify-center rounded-[var(--radius-md)] bg-surface-muted">
    <span className="text-5xl font-bold text-accent/20">
      +
    </span>
  </div>

  <div className="flex flex-1 flex-col items-center text-center">
    <h3 className="mt-7 text-xl font-semibold">
      {service.title}
    </h3>

    <p className="mt-4 max-w-sm text-sm leading-7 text-muted-foreground">
      {service.description}
    </p>

    <button
      type="button"
      onClick={() =>
        setActiveService(isActive ? null : service.title)
      }
      className="mt-auto inline-flex h-11 w-full items-center justify-center rounded-[var(--radius-md)] bg-accent px-5 text-sm font-semibold text-accent-foreground transition-transform duration-300 hover:-translate-y-0.5"
    >
      {isActive ? "بستن فرم" : "درخواست این خدمت"}
    </button>

    {isActive && (
      <div className="mt-5 w-full border-t border-border pt-5 text-start">
        <label
          htmlFor={`phone-${service.title}`}
          className="text-sm text-muted-foreground"
        >
          شماره تماس
        </label>

        <input
          id={`phone-${service.title}`}
          type="tel"
          value={phone}
          onChange={(event) => setPhone(event.target.value)}
          placeholder="09xxxxxxxxx"
          className="mt-2 h-11 w-full rounded-[var(--radius-md)] border border-border bg-background px-4 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-accent"
        />

        <button
          type="button"
          className="mt-3 h-11 w-full rounded-[var(--radius-md)] border border-accent/40 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-accent-foreground"
        >
          ارسال درخواست
        </button>
      </div>
    )}
  </div>
</article>
            );
          })}
        </div>
      </div>
    </section>
  );
}