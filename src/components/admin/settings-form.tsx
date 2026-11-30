"use client";

import { FormEvent, useEffect, useState } from "react";

type SettingsFormState = {
  site_name_fa: string;
  site_name_en: string;
  description_fa: string;
  description_en: string;
  logo_url: string;
  favicon_url: string;
  email: string;
  phone: string;
  instagram_url: string;
  telegram_url: string;
  linkedin_url: string;
  github_url: string;
  bale_url: string;
  is_active: boolean;
};

const initialState: SettingsFormState = {
  site_name_fa: "",
  site_name_en: "",
  description_fa: "",
  description_en: "",
  logo_url: "",
  favicon_url: "",
  email: "",
  phone: "",
  instagram_url: "",
  telegram_url: "",
  linkedin_url: "",
  github_url: "",
  bale_url: "",
  is_active: true,
};

export function SettingsForm() {
  const [form, setForm] = useState(initialState);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadSettings() {
      try {
        const response = await fetch("/api/admin/settings", {
          method: "GET",
          cache: "no-store",
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message);
        }

        if (data.settings) {
          setForm({
            site_name_fa: data.settings.site_name_fa ?? "",
            site_name_en: data.settings.site_name_en ?? "",
            description_fa: data.settings.description_fa ?? "",
            description_en: data.settings.description_en ?? "",
            logo_url: data.settings.logo_url ?? "",
            favicon_url: data.settings.favicon_url ?? "",
            email: data.settings.email ?? "",
            phone: data.settings.phone ?? "",
            instagram_url: data.settings.instagram_url ?? "",
            telegram_url: data.settings.telegram_url ?? "",
            linkedin_url: data.settings.linkedin_url ?? "",
            github_url: data.settings.github_url ?? "",
            bale_url: data.settings.bale_url ?? "",
            is_active: data.settings.is_active ?? true,
          });
        }
      } catch {
        setMessage("دریافت تنظیمات انجام نشد.");
      } finally {
        setLoading(false);
      }
    }

    loadSettings();
  }, []);

  function updateField(
    field: keyof SettingsFormState,
    value: string | boolean,
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSaving(true);
    setMessage("");

    try {
      const response = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.message ?? "ذخیره انجام نشد.");
        return;
      }

      setMessage("تنظیمات با موفقیت ذخیره شد.");
    } catch {
      setMessage("خطایی در ارتباط با سرور رخ داد.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) {
    return (
      <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-8 text-sm text-muted-foreground">
        در حال دریافت تنظیمات...
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <section className="rounded-[var(--radius-lg)] border border-border bg-surface p-6">
        <h2 className="text-lg font-semibold">اطلاعات اصلی</h2>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Field
            label="نام سایت فارسی"
            value={form.site_name_fa}
            onChange={(value) => updateField("site_name_fa", value)}
            required
          />

          <Field
            label="نام سایت انگلیسی"
            value={form.site_name_en}
            onChange={(value) => updateField("site_name_en", value)}
          />

          <TextareaField
            label="توضیحات فارسی"
            value={form.description_fa}
            onChange={(value) => updateField("description_fa", value)}
          />

          <TextareaField
            label="توضیحات انگلیسی"
            value={form.description_en}
            onChange={(value) => updateField("description_en", value)}
          />
        </div>
      </section>

      <section className="rounded-[var(--radius-lg)] border border-border bg-surface p-6">
        <h2 className="text-lg font-semibold">رسانه و هویت بصری</h2>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Field
            label="URL لوگو"
            value={form.logo_url}
            onChange={(value) => updateField("logo_url", value)}
            type="url"
          />

          <Field
            label="URL فاویکون"
            value={form.favicon_url}
            onChange={(value) => updateField("favicon_url", value)}
            type="url"
          />
        </div>
      </section>

      <section className="rounded-[var(--radius-lg)] border border-border bg-surface p-6">
        <h2 className="text-lg font-semibold">اطلاعات تماس</h2>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Field
            label="ایمیل"
            value={form.email}
            onChange={(value) => updateField("email", value)}
            type="email"
          />

          <Field
            label="شماره تلفن"
            value={form.phone}
            onChange={(value) => updateField("phone", value)}
          />
        </div>
      </section>

      <section className="rounded-[var(--radius-lg)] border border-border bg-surface p-6">
        <h2 className="text-lg font-semibold">شبکه‌های اجتماعی</h2>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <Field
            label="Instagram"
            value={form.instagram_url}
            onChange={(value) => updateField("instagram_url", value)}
            type="url"
          />

          <Field
            label="Telegram"
            value={form.telegram_url}
            onChange={(value) => updateField("telegram_url", value)}
            type="url"
          />

          <Field
            label="LinkedIn"
            value={form.linkedin_url}
            onChange={(value) => updateField("linkedin_url", value)}
            type="url"
          />

          <Field
            label="GitHub"
            value={form.github_url}
            onChange={(value) => updateField("github_url", value)}
            type="url"
          />

          <Field
            label="Bale"
            value={form.bale_url}
            onChange={(value) => updateField("bale_url", value)}
            type="url"
          />
        </div>
      </section>

      <section className="flex items-center justify-between gap-6 rounded-[var(--radius-lg)] border border-border bg-surface p-6">
        <div>
          <h2 className="font-semibold">فعال بودن تنظیمات</h2>

          <p className="mt-1 text-sm text-muted-foreground">
            در صورت غیرفعال بودن، این تنظیمات در سایت عمومی استفاده نمی‌شود.
          </p>
        </div>

        <input
          type="checkbox"
          checked={form.is_active}
          onChange={(event) =>
            updateField("is_active", event.target.checked)
          }
          className="size-5 accent-[var(--accent)]"
        />
      </section>

      <div className="flex items-center justify-between gap-4">
        <p
          className={
            message.includes("موفقیت")
              ? "text-sm text-green-400"
              : "text-sm text-muted-foreground"
          }
        >
          {message}
        </p>

        <button
          type="submit"
          disabled={saving}
          className="h-12 rounded-[var(--radius-md)] bg-accent px-7 text-sm font-semibold text-accent-foreground transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? "در حال ذخیره..." : "ذخیره تنظیمات"}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        required={required}
        className="h-12 w-full rounded-[var(--radius-md)] border border-border bg-background px-4 outline-none transition focus:border-accent"
      />
    </div>
  );
}

function TextareaField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium">
        {label}
      </label>

      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={4}
        className="w-full resize-y rounded-[var(--radius-md)] border border-border bg-background p-4 outline-none transition focus:border-accent"
      />
    </div>
  );
}