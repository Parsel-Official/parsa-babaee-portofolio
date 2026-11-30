"use client";

import { useState } from "react";
import { Container } from "./container";
import { useTheme } from "@/components/theme/theme-provider";
import Link from "next/link";

const navigationItems = [
  { label: "خانه", href: "/" },
  { label: "درباره من", href: "#about" },
  { label: "نمونه‌کارها", href: "#portfolio" },
  { label: "خدمات", href: "#services" },
  { label: "تجربه‌ها", href: "#experience" },
  { label: "تماس", href: "#contact" },
  { label: "گالری", href: "#gallery" },
];

export function SiteHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <Container>
        <div className="flex min-h-16 items-center justify-between gap-6">
         <Link
  href="/"
  className="shrink-0 text-lg font-bold tracking-tight text-foreground"
  aria-label="پارسا بابایی - صفحه اصلی"
>
  Parsa Babaee
</Link>

          <nav
            className="hidden items-center gap-6 lg:flex"
            aria-label="ناوبری اصلی"
          >
            {navigationItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors duration-fast hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex size-10 items-center justify-center rounded-md border border-border text-sm text-foreground transition-colors duration-fast hover:bg-surface-muted"
              aria-label={
                theme === "dark"
                  ? "تغییر به حالت روشن"
                  : "تغییر به حالت تاریک"
              }
            >
              {theme === "dark" ? "☀" : "☾"}
            </button>

            <button
              type="button"
              className="inline-flex size-10 items-center justify-center rounded-md border border-border text-sm text-foreground lg:hidden"
              onClick={() => setIsMenuOpen((current) => !current)}
              aria-expanded={isMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={isMenuOpen ? "بستن منو" : "باز کردن منو"}
            >
              <span aria-hidden="true">{isMenuOpen ? "×" : "☰"}</span>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <nav
            id="mobile-navigation"
            className="border-t border-border/60 py-4 lg:hidden"
            aria-label="ناوبری موبایل"
          >
            <div className="flex flex-col gap-1">
              {navigationItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors duration-fast hover:bg-surface-muted hover:text-foreground"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </Container>
    </header>
  );
}