import { LoginForm } from "@/components/admin/login-form";

export default function AdminLoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <p className="text-sm font-medium tracking-[0.2em] text-accent">
            ADMIN PANEL
          </p>

          <h1 className="mt-4 text-3xl font-bold">
            ورود به پنل مدیریت
          </h1>

          <p className="mt-3 text-sm text-muted-foreground">
            مدیریت محتوای وب‌سایت پارسا بابایی
          </p>
        </div>

        <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-7 shadow-2xl">
          <LoginForm />
        </div>
      </div>
    </main>
  );
}