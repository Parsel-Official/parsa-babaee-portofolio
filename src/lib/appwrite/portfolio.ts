import { Query } from "node-appwrite";
import { DATABASE_ID, tablesDB } from "./server";

export const PORTFOLIO_TABLE_ID = "portfolio_projects";

export type PortfolioProject = {
  $id?: string;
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

export async function getPortfolioProjects() {
  const result = await tablesDB.listRows<PortfolioProject>({
    databaseId: DATABASE_ID,
    tableId: PORTFOLIO_TABLE_ID,
    queries: [
      Query.orderAsc("sort_order"),
      Query.limit(100),
    ],
  });

  return result.rows;
}

export async function getPublishedPortfolioProjects() {
  const result = await tablesDB.listRows<PortfolioProject>({
    databaseId: DATABASE_ID,
    tableId: PORTFOLIO_TABLE_ID,
    queries: [
      Query.equal("is_published", true),
      Query.orderAsc("sort_order"),
      Query.limit(100),
    ],
  });

  return result.rows;
}

export async function getPublishedPortfolioProjectBySlug(
  slug: string,
) {
  const result = await tablesDB.listRows<PortfolioProject>({
    databaseId: DATABASE_ID,
    tableId: PORTFOLIO_TABLE_ID,
    queries: [
      Query.equal("slug", slug),
      Query.equal("is_published", true),
      Query.limit(1),
    ],
  });

  return result.rows[0] ?? null;
}