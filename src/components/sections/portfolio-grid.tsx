"use client";

import { useMemo, useState } from "react";
import Image from "next/image";

type PortfolioProject = {
  id: string;
  title_fa: string;
  title_en: string;
  slug: string;
  description_fa: string;
  description_en: string;
  category: string;
  cover_image: string;
  project_url: string;
  sort_order: number;
  is_published: boolean;
};

type PortfolioGridProps = {
  projects: PortfolioProject[];
};
export function PortfolioGrid({
  projects,
}: PortfolioGridProps) {
  const [activeCategory, setActiveCategory] = useState("همه");

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(
        projects
          .map((project) => project.category)
          .filter(Boolean),
      ),
    );

    return ["همه", ...uniqueCategories];
  }, [projects]);

  const filteredProjects =
    activeCategory === "همه"
      ? projects
      : projects.filter(
          (project) => project.category === activeCategory,
        );

  if (projects.length === 0) {
    return (
      <div className="mt-14 rounded-[var(--radius-lg)] border border-dashed border-border bg-surface p-10 text-center">
        <p className="text-sm text-muted-foreground">
          هنوز نمونه‌کاری برای نمایش ثبت نشده است.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mt-8 flex flex-wrap gap-2">
        {categories.map((category) => {
          const isActive = activeCategory === category;

          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={
                isActive
                  ? "rounded-full bg-accent px-5 py-2 text-sm font-medium text-accent-foreground"
                  : "rounded-full border border-border px-5 py-2 text-sm text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
              }
            >
              {category}
            </button>
          );
        })}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="mt-14 rounded-[var(--radius-lg)] border border-dashed border-border bg-surface p-10 text-center">
          <p className="text-sm text-muted-foreground">
            در این دسته‌بندی پروژه‌ای وجود ندارد.
          </p>
        </div>
      ) : (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <article
key={project.id}
              className="group overflow-hidden rounded-[var(--radius-lg)] border border-border bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-surface-muted">
                {project.cover_image ? (
                  <Image
                    src={project.cover_image}
                    alt={project.title_fa}
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(254,54,54,0.16),transparent_60%)]" />

                    <div className="absolute inset-6 rounded-[var(--radius-md)] border border-border/60" />
                  </>
                )}

                <span className="absolute bottom-5 start-5 text-4xl font-bold text-foreground/10">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>

              <div className="p-6">
                <span className="text-xs font-medium text-accent">
                  {project.category}
                </span>

                <h3 className="mt-3 text-xl font-semibold">
                  {project.title_fa}
                </h3>

                {project.description_fa && (
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {project.description_fa}
                  </p>
                )}

                {project.project_url && (
                  <a
                    href={project.project_url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex text-sm font-medium text-accent transition-colors hover:text-foreground"
                  >
                    مشاهده پروژه
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}