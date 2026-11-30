import { Query } from "node-appwrite";
import { DATABASE_ID, tablesDB } from "./server";

export const SITE_SETTINGS_TABLE_ID = "site_settings";
export const SITE_SETTINGS_ROW_ID = "site_settings_singleton";

export type SiteSettings = {
  $id?: string;
  site_name_fa: string;
  site_name_en?: string;
  description_fa?: string;
  description_en?: string;
  logo_url?: string;
  favicon_url?: string;
  email?: string;
  phone?: string;
  instagram_url?: string;
  telegram_url?: string;
  linkedin_url?: string;
  github_url?: string;
  bale_url?: string;
  is_active: boolean;
};

export async function getSiteSettings() {
  try {
    return await tablesDB.getRow<SiteSettings>({
      databaseId: DATABASE_ID,
      tableId: SITE_SETTINGS_TABLE_ID,
      rowId: SITE_SETTINGS_ROW_ID,
    });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error) {
      if (error.code === 404) {
        return null;
      }
    }

    throw error;
  }
}

export async function getActiveSiteSettings() {
  const result = await tablesDB.listRows<SiteSettings>({
    databaseId: DATABASE_ID,
    tableId: SITE_SETTINGS_TABLE_ID,
    queries: [Query.equal("is_active", true), Query.limit(1)],
  });

  return result.rows[0] ?? null;
}

export async function saveSiteSettings(
  data: Omit<SiteSettings, "$id">,
) {
  try {
    return await tablesDB.updateRow({
      databaseId: DATABASE_ID,
      tableId: SITE_SETTINGS_TABLE_ID,
      rowId: SITE_SETTINGS_ROW_ID,
      data,
    });
  } catch (error) {
    if (error && typeof error === "object" && "code" in error) {
      if (error.code === 404) {
        return await tablesDB.createRow({
          databaseId: DATABASE_ID,
          tableId: SITE_SETTINGS_TABLE_ID,
          rowId: SITE_SETTINGS_ROW_ID,
          data,
        });
      }
    }

    throw error;
  }
}