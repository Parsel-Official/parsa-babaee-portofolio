import Link from "next/link";
import { getCurrentAdmin } from "@/lib/appwrite/admin-session";
import { LogoutButton } from "@/components/admin/logout-button";
import { StatChart } from "@/components/admin/stat-chart";

const stats = [
  {
    title: "امتیاز SEO",
    value: "—",
    description: "داده هنوز متصل نشده",
  },
  {
    title: "میانگین جایگاه در جستجو",
    value: "—",
    description: "Google Search Console",
  },
  {
    title: "صفحات ایندکس‌شده",
    value: "—",
    description: "Google Search Console",
  },
  {
    title: "بازدید سایت",
    value: "—",
    description: "Google Analytics",
  },
  {
    title: "میانگین زمان حضور",
    value: "—",
    description: "Google Analytics",
  },
];

const musicStats = [
  {
    title: "موزیک‌های بیشتر شنیده‌شده",
    items: ["هنوز داده‌ای وجود ندارد"],
  },
  {
    title: "موزیک‌های بیشتر دانلودشده",
    items: ["هنوز داده‌ای وجود ندارد"],
  },
];

const sections = [
  { title: "پروفایل", href: "/admin/profile" },
  { title: "درباره من", href: "/admin/about" },
  { title: "گالری", href: "/admin/gallery" },
  { title: "نمونه‌کارها", href: "/admin/portfolio" },
  { title: "خدمات", href: "/admin/services" },
  { title: "تجربه‌ها", href: "/admin/experience" },
  { title: "نظرات", href: "/admin/testimonials" },
  { title: "وبلاگ", href: "/admin/blog" },
  { title: "موسیقی", href: "/admin/music" },
  { title: "رسانه‌ها", href: "/admin/media" },
  { title: "درخواست‌های خدمات", href: "/admin/service-requests" },
  { title: "پیام‌ها", href: "/admin/messages" },
  { title: "تنظیمات", href: "/admin/settings" },
];

export default async function AdminDashboardPage() {
  const user = await getCurrentAdmin();

  return (
    <main className="container-site py-8 lg:py-10">
      {/* Header */}
      <div className="flex items-start justify-between gap-6 border-b border-border pb-6">
  <div>
    <p className="text-sm font-medium tracking-[0.2em] text-accent">
      ADMIN PANEL
    </p>

    <h1 className="mt-3 text-3xl font-bold">
      داشبورد مدیریت
    </h1>

    <p className="mt-2 text-sm text-muted-foreground">
      {user?.email}
    </p>
  </div>

  <div className="flex items-center gap-3">
    <Link
      href="/admin/settings"
      className="inline-flex h-10 items-center justify-center rounded-[var(--radius-md)] border border-border px-5 text-sm font-medium transition hover:border-accent/50 hover:text-accent"
    >
      تنظیمات
    </Link>

    <LogoutButton />
  </div>
</div>

      {/* Website Statistics */}
      <section className="mt-8">
        <div className="mb-5">
          <h2 className="text-xl font-semibold">
            آمار سایت
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            وضعیت سئو، جستجو و رفتار کاربران
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {stats.map((stat) => (
            <article
              key={stat.title}
              className="rounded-[var(--radius-lg)] border border-border bg-surface p-5"
            >
              <p className="text-sm text-muted-foreground">
                {stat.title}
              </p>

              <p className="mt-4 text-3xl font-bold">
                {stat.value}
              </p>

              <p className="mt-2 text-xs text-muted-foreground">
                {stat.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Music Statistics */}
      <section className="mt-8">
        <div className="mb-5">
          <h2 className="text-xl font-semibold">
            آمار موسیقی
          </h2>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {musicStats.map((stat) => (
            <article
              key={stat.title}
              className="rounded-[var(--radius-lg)] border border-border bg-surface p-6"
            >
              <h3 className="text-lg font-semibold">
                {stat.title}
              </h3>

              <div className="mt-5 space-y-3">
                {stat.items.map((item, index) => (
                  <div
                    key={`${item}-${index}`}
                    className="flex items-center gap-3 rounded-[var(--radius-md)] border border-border-subtle bg-surface-muted px-4 py-3"
                  >
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent">
                      {index + 1}
                    </span>

                    <span className="text-sm text-muted-foreground">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Analytics Charts */}
      <section className="mt-8">
        <div className="mb-5">
          <h2 className="text-xl font-semibold">
            تحلیل آماری
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            روند عملکرد سایت و وضعیت جستجو
          </p>
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          <StatChart
            title="بازدید سایت"
            description="روند بازدید کاربران در طول زمان"
            unit="بازدید"
            data={[]}
          />

          <StatChart
            title="میانگین زمان حضور"
            description="روند تغییر مدت حضور کاربران"
            unit="زمان"
            data={[]}
          />

          <StatChart
            title="جایگاه در نتایج گوگل"
            description="روند تغییر میانگین موقعیت سایت"
            unit="Position"
            data={[]}
          />

          <StatChart
            title="صفحات ایندکس‌شده"
            description="روند تغییر صفحات ایندکس‌شده"
            unit="صفحه"
            data={[]}
          />
        </div>
      </section>

      {/* Music Charts */}
      <section className="mt-8">
        <div className="mb-5">
          <h2 className="text-xl font-semibold">
            تحلیل موسیقی
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            آمار پخش و دانلود آثار
          </p>
        </div>

        <div className="grid gap-4 xl:grid-cols-2">
          <StatChart
            title="موزیک‌های بیشتر شنیده‌شده"
            description="بر اساس تعداد پخش"
            unit="Play"
            data={[]}
          />

          <StatChart
            title="موزیک‌های بیشتر دانلودشده"
            description="بر اساس تعداد دانلود"
            unit="Download"
            data={[]}
          />
        </div>
      </section>

      {/* CMS Sections */}
      <section className="mt-8">
        <div className="mb-5">
          <h2 className="text-xl font-semibold">
            مدیریت محتوا
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {sections.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="rounded-[var(--radius-lg)] border border-border bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
            >
              <h3 className="text-lg font-semibold">
                {section.title}
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                مدیریت محتوای این بخش
              </p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}