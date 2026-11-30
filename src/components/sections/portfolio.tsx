import { getPublishedPortfolioProjects } from "@/lib/appwrite/portfolio";
import { PortfolioGrid } from "./portfolio-grid";

export async function Portfolio() {
  const projects = await getPublishedPortfolioProjects();

  const plainProjects = projects.map((project) => ({
    id: project.$id ?? project.slug,
    title_fa: project.title_fa,
    title_en: project.title_en ?? "",
    slug: project.slug,
    description_fa: project.description_fa ?? "",
    description_en: project.description_en ?? "",
    category: project.category,
    cover_image: project.cover_image ?? "",
    project_url: project.project_url ?? "",
    sort_order: project.sort_order,
    is_published: project.is_published,
  }));

  return (
    <section
      id="portfolio"
      className="section border-t border-border/60"
      aria-labelledby="portfolio-title"
    >
      <div className="container-site">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="mb-4 text-sm font-medium tracking-[0.2em] text-accent">
              SELECTED WORK
            </p>

            <h2 id="portfolio-title" className="text-heading-1">
              نمونه‌کارها
            </h2>
          </div>
        </div>

        <PortfolioGrid projects={plainProjects} />
      </div>
    </section>
  );
}