"use client";

import { FormEvent, useState } from "react";

type Project = {
  $id: string;
  title_fa: string;
  title_en?: string;
  slug: string;
  description_fa?: string;
  description_en?: string;
  category: string;
  cover_image?: string;
  project_url?: string;
  sort_order: number;
  is_published: boolean;
};

type FormState = {
  title_fa: string;
  title_en: string;
  slug: string;
  description_fa: string;
  description_en: string;
  category: string;
  cover_image: string;
  project_url: string;
  sort_order: string;
  is_published: boolean;
};

const initialForm: FormState = {
  title_fa: "",
  title_en: "",
  slug: "",
  description_fa: "",
  description_en: "",
  category: "",
  cover_image: "",
  project_url: "",
  sort_order: "0",
  is_published: false,
};

type PortfolioManagerProps = {
  initialProjects: Project[];
};

export function PortfolioManager({
  initialProjects,
}: PortfolioManagerProps) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [form, setForm] = useState<FormState>(initialForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  function updateField(
    field: keyof FormState,
    value: string | boolean,
  ) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  function startEdit(project: Project) {
    setEditingId(project.$id);

    setForm({
      title_fa: project.title_fa ?? "",
      title_en: project.title_en ?? "",
      slug: project.slug ?? "",
      description_fa: project.description_fa ?? "",
      description_en: project.description_en ?? "",
      category: project.category ?? "",
      cover_image: project.cover_image ?? "",
      project_url: project.project_url ?? "",
      sort_order: String(project.sort_order ?? 0),
      is_published: project.is_published ?? false,
    });

    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  function resetForm() {
    setEditingId(null);
    setForm(initialForm);
  }

  async function loadProjects() {
    try {
      const response = await fetch("/api/admin/portfolio", {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setProjects(data.projects ?? []);
    } catch {
      setMessage("به‌روزرسانی پروژه‌ها انجام نشد.");
    }
  }

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    setSaving(true);
    setMessage("");

    try {
      const response = await fetch(
        editingId
          ? `/api/admin/portfolio/${editingId}`
          : "/api/admin/portfolio",
        {
          method: editingId ? "PUT" : "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...form,
            sort_order: Number(form.sort_order),
          }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(
          data.message ?? "ذخیره پروژه انجام نشد.",
        );
        return;
      }

      const successMessage = editingId
        ? "پروژه با موفقیت ویرایش شد."
        : "پروژه با موفقیت اضافه شد.";

      resetForm();
      await loadProjects();

      setMessage(successMessage);
    } catch {
      setMessage("خطایی در ارتباط با سرور رخ داد.");
    } finally {
      setSaving(false);
    }
  }

  async function deleteProject(id: string) {
    const confirmed = window.confirm(
      "آیا از حذف این پروژه مطمئن هستید؟",
    );

    if (!confirmed) {
      return;
    }

    setMessage("");

    try {
      const response = await fetch(
        `/api/admin/portfolio/${id}`,
        {
          method: "DELETE",
        },
      );

      const data = await response.json();

      if (!response.ok) {
        setMessage(
          data.message ?? "حذف پروژه انجام نشد.",
        );
        return;
      }

      if (editingId === id) {
        resetForm();
      }

      await loadProjects();

      setMessage("پروژه با موفقیت حذف شد.");
    } catch {
      setMessage("خطایی در ارتباط با سرور رخ داد.");
    }
  }

  return (
    <div className="space-y-8">
      {/* Form */}
      <section className="rounded-[var(--radius-lg)] border border-border bg-surface p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold">
              {editingId ? "ویرایش پروژه" : "افزودن پروژه"}
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              اطلاعات پروژه را وارد کنید.
            </p>
          </div>

          {editingId && (
            <button
              type="button"
              onClick={() => {
                resetForm();
                setMessage("");
              }}
              className="rounded-[var(--radius-md)] border border-border px-4 py-2 text-sm transition hover:border-accent/50"
            >
              لغو ویرایش
            </button>
          )}
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-6 space-y-6"
        >
          <div className="grid gap-5 md:grid-cols-2">
            <Field
              label="عنوان فارسی"
              value={form.title_fa}
              onChange={(value) =>
                updateField("title_fa", value)
              }
              required
            />

            <Field
              label="عنوان انگلیسی"
              value={form.title_en}
              onChange={(value) =>
                updateField("title_en", value)
              }
            />

            <Field
              label="Slug"
              value={form.slug}
              onChange={(value) =>
                updateField("slug", value)
              }
              required
              placeholder="my-project"
            />

            <Field
              label="دسته‌بندی"
              value={form.category}
              onChange={(value) =>
                updateField("category", value)
              }
              required
              placeholder="مثلاً طراحی وب"
            />

            <Field
              label="تصویر کاور"
              value={form.cover_image}
              onChange={(value) =>
                updateField("cover_image", value)
              }
              type="url"
              placeholder="https://..."
            />

            <Field
              label="لینک پروژه"
              value={form.project_url}
              onChange={(value) =>
                updateField("project_url", value)
              }
              type="url"
              placeholder="https://..."
            />

            <Field
              label="ترتیب نمایش"
              value={form.sort_order}
              onChange={(value) =>
                updateField("sort_order", value)
              }
              type="number"
              placeholder="0"
            />
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <TextareaField
              label="توضیحات فارسی"
              value={form.description_fa}
              onChange={(value) =>
                updateField("description_fa", value)
              }
            />

            <TextareaField
              label="توضیحات انگلیسی"
              value={form.description_en}
              onChange={(value) =>
                updateField("description_en", value)
              }
            />
          </div>

          <label className="flex items-center gap-3">
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(event) =>
                updateField(
                  "is_published",
                  event.target.checked,
                )
              }
              className="size-5 accent-[var(--accent)]"
            />

            <span className="text-sm">
              انتشار پروژه در سایت
            </span>
          </label>

          <div className="flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p
              className={
                message.includes("موفق")
                  ? "text-sm text-green-400"
                  : "text-sm text-muted-foreground"
              }
            >
              {message}
            </p>

            <button
              type="submit"
              disabled={saving}
              className="h-11 rounded-[var(--radius-md)] bg-accent px-6 text-sm font-semibold text-accent-foreground transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving
                ? "در حال ذخیره..."
                : editingId
                  ? "ذخیره تغییرات"
                  : "افزودن پروژه"}
            </button>
          </div>
        </form>
      </section>

      {/* Projects */}
      <section>
        <div className="mb-5">
          <h2 className="text-xl font-semibold">
            پروژه‌ها
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            {projects.length} پروژه ثبت شده
          </p>
        </div>

        {projects.length === 0 ? (
          <div className="rounded-[var(--radius-lg)] border border-dashed border-border bg-surface p-10 text-center">
            <p className="text-sm text-muted-foreground">
              هنوز هیچ پروژه‌ای ثبت نشده است.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {projects.map((project) => (
              <article
                key={project.$id}
                className="rounded-[var(--radius-lg)] border border-border bg-surface p-6"
              >
                <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-lg font-semibold">
                        {project.title_fa}
                      </h3>

                      <span
                        className={
                          project.is_published
                            ? "rounded-full bg-green-500/10 px-3 py-1 text-xs text-green-400"
                            : "rounded-full bg-surface-muted px-3 py-1 text-xs text-muted-foreground"
                        }
                      >
                        {project.is_published
                          ? "منتشر شده"
                          : "پیش‌نویس"}
                      </span>
                    </div>

                    <p className="mt-2 break-words text-sm text-muted-foreground">
                      {project.category} · /{project.slug}
                    </p>
                  </div>

                  <div className="flex shrink-0 gap-3">
                    <button
                      type="button"
                      onClick={() => startEdit(project)}
                      className="rounded-[var(--radius-md)] border border-border px-4 py-2 text-sm transition hover:border-accent/50 hover:text-accent"
                    >
                      ویرایش
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        deleteProject(project.$id)
                      }
                      className="rounded-[var(--radius-md)] border border-red-500/20 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
                    >
                      حذف
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  required = false,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  required?: boolean;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium">
        {label}
      </label>

      <input
        type={type}
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
        required={required}
        placeholder={placeholder}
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
        onChange={(event) =>
          onChange(event.target.value)
        }
        rows={5}
        className="w-full resize-y rounded-[var(--radius-md)] border border-border bg-background p-4 outline-none transition focus:border-accent"
      />
    </div>
  );
}