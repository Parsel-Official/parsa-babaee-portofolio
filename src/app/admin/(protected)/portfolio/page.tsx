import { PortfolioManager } from "@/components/admin/portfolio-manager";
import { getPortfolioProjects } from "@/lib/appwrite/portfolio";

export default async function AdminPortfolioPage() {
  const projects = await getPortfolioProjects();

  const plainProjects = projects.map((project) => ({
    $id: project.$id ?? project.slug,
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
    <main className="container-site py-8 lg:py-10">
      <div className="mb-8 border-b border-border pb-6">
        <p className="text-sm font-medium tracking-[0.2em] text-accent">
          PORTFOLIO
        </p>

        <h1 className="mt-3 text-3xl font-bold">
          مدیریت نمونه‌کارها
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          افزودن، ویرایش، حذف و مدیریت انتشار پروژه‌ها
        </p>
      </div>

      <PortfolioManager initialProjects={plainProjects} />
    </main>
  );
}