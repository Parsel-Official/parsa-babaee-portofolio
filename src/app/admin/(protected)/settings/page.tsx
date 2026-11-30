import { SettingsForm } from "@/components/admin/settings-form";

export default function AdminSettingsPage() {
  return (
    <main className="container-site py-8 lg:py-10">
      <div className="mb-8 border-b border-border pb-6">
        <p className="text-sm font-medium tracking-[0.2em] text-accent">
          SETTINGS
        </p>

        <h1 className="mt-3 text-3xl font-bold">
          تنظیمات سایت
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          مدیریت اطلاعات عمومی وب‌سایت
        </p>
      </div>

      <SettingsForm />
    </main>
  );
}