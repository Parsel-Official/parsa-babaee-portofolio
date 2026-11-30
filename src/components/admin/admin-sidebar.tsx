import Link from "next/link";

const navigation = [
  { label: "داشبورد", href: "/admin" },
  { label: "پروفایل", href: "/admin/profile" },
  { label: "درباره من", href: "/admin/about" },
  { label: "گالری", href: "/admin/gallery" },
  { label: "نمونه‌کارها", href: "/admin/portfolio" },
  { label: "خدمات", href: "/admin/services" },
  { label: "تجربه‌ها", href: "/admin/experience" },
  { label: "نظرات", href: "/admin/testimonials" },
  { label: "وبلاگ", href: "/admin/blog" },
  { label: "موسیقی", href: "/admin/music" },
  { label: "رسانه‌ها", href: "/admin/media" },
  { label: "درخواست‌های خدمات", href: "/admin/service-requests" },
  { label: "پیام‌ها", href: "/admin/messages" },
  { label: "تنظیمات", href: "/admin/settings" },
];

export function AdminSidebar() {
  return (
    <aside className="hidden min-h-screen w-64 shrink-0 border-s border-border bg-surface lg:block">
      <div className="sticky top-0 flex min-h-screen flex-col p-5">
        <div className="border-b border-border pb-5">
          <p className="text-sm font-medium tracking-[0.2em] text-accent">
            ADMIN PANEL
          </p>

          <h2 className="mt-2 text-xl font-bold">
            Parsa Babaee
          </h2>
        </div>

        <nav className="mt-6 flex-1 space-y-1">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-[var(--radius-md)] px-4 py-3 text-sm text-muted-foreground transition hover:bg-surface-muted hover:text-foreground"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </aside>
  );
}