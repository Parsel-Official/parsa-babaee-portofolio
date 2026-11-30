import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import { Client, TablesDB } from "node-appwrite";

const endpoint = process.env.APPWRITE_ENDPOINT;
const projectId = process.env.APPWRITE_PROJECT_ID;
const apiKey = process.env.APPWRITE_API_KEY;

if (!endpoint || !projectId || !apiKey) {
  throw new Error(
    "APPWRITE_ENDPOINT، APPWRITE_PROJECT_ID یا APPWRITE_API_KEY در .env.local پیدا نشد."
  );
}

const client = new Client()
  .setEndpoint(endpoint)
  .setProject(projectId)
  .setKey(apiKey);

const tablesDB = new TablesDB(client);

const DATABASE_ID = "parsa_babaee_cms";

const tables = [
  {
    id: "site_settings",
    name: "Site Settings",
    columns: [
      ["string", "site_name_fa", 255, true],
      ["string", "site_name_en", 255, false],
      ["string", "description_fa", 255, false],
      ["string", "description_en", 255, false],
      ["string", "logo_url", 1000, false],
      ["string", "favicon_url", 1000, false],
      ["string", "email", 255, false],
      ["string", "phone", 255, false],
      ["string", "instagram_url", 1000, false],
      ["string", "telegram_url", 1000, false],
      ["string", "linkedin_url", 1000, false],
      ["string", "github_url", 1000, false],
      ["string", "bale_url", 1000, false],
      ["boolean", "is_active", true],
    ],
  },

  {
    id: "portfolio_projects",
    name: "Portfolio Projects",
    columns: [
      ["string", "title_fa", 255, true],
      ["string", "title_en", 255, false],
      ["string", "slug", 255, true],
      ["string", "description_fa", 1000, false],
      ["string", "description_en", 1000, false],
      ["string", "category", 100, true],
      ["string", "cover_image", 1000, false],
      ["string", "project_url", 1000, false],
      ["integer", "sort_order", true],
      ["boolean", "is_published", true],
    ],
  },

  {
    id: "services",
    name: "Services",
    columns: [
      ["string", "title_fa", 255, true],
      ["string", "title_en", 255, false],
      ["string", "description_fa", 1000, false],
      ["string", "description_en", 1000, false],
      ["string", "image", 1000, false],
      ["integer", "sort_order", true],
      ["boolean", "is_active", true],
    ],
  },

  {
    id: "experiences",
    name: "Experiences",
    columns: [
      ["string", "title_fa", 255, true],
      ["string", "title_en", 255, false],
      ["string", "company_fa", 255, true],
      ["string", "company_en", 255, false],
      ["string", "description_fa", 1000, false],
      ["string", "description_en", 1000, false],
      ["datetime", "start_date", true],
      ["datetime", "end_date", false],
      ["boolean", "is_current", true],
      ["integer", "sort_order", true],
    ],
  },

  {
    id: "testimonials",
    name: "Testimonials",
    columns: [
      ["string", "name_fa", 255, true],
      ["string", "name_en", 255, false],
      ["string", "role_fa", 255, false],
      ["string", "role_en", 255, false],
      ["string", "text_fa", 2000, true],
      ["string", "text_en", 2000, false],
      ["string", "image", 1000, false],
      ["integer", "sort_order", true],
      ["boolean", "is_published", true],
    ],
  },

  {
    id: "gallery_items",
    name: "Gallery Items",
    columns: [
      ["string", "title_fa", 255, false],
      ["string", "title_en", 255, false],
      ["string", "image", 1000, true],
      ["string", "alt_fa", 255, false],
      ["string", "alt_en", 255, false],
      ["integer", "sort_order", true],
      ["boolean", "is_published", true],
    ],
  },

{
  id: "blog_posts",
  name: "Blog Posts",
  columns: [
    ["string", "slug", 255, true],
    ["boolean", "is_published", true],
    ["datetime", "published_at", false],
    ["string", "cover_image", 1000, false],
    ["string", "category", 100, false],
    ["integer", "sort_order", true],
  ],
},
{
  id: "blog_post_contents",
  name: "Blog Post Contents",
  columns: [
    ["string", "post_id", 255, true],
    ["string", "language", 10, true],
    ["string", "title", 255, true],
    ["string", "excerpt", 1000, false],
    ["string", "content", 10000, true],
  ],
},
  {
    id: "stats",
    name: "Stats",
    columns: [
      ["string", "label_fa", 255, true],
      ["string", "label_en", 255, false],
      ["string", "value", 100, true],
      ["integer", "sort_order", true],
      ["boolean", "is_active", true],
    ],
  },

  {
    id: "contact_settings",
    name: "Contact Settings",
    columns: [
      ["string", "title_fa", 255, false],
      ["string", "title_en", 255, false],
      ["string", "description_fa", 1000, false],
      ["string", "description_en", 1000, false],
      ["string", "email", 255, false],
      ["string", "phone", 255, false],
      ["string", "address_fa", 1000, false],
      ["string", "address_en", 1000, false],
      ["boolean", "is_active", true],
    ],
  },

  {
    id: "contact_requests",
    name: "Contact Requests",
    columns: [
      ["string", "name", 255, true],
      ["string", "email", 255, false],
      ["string", "phone", 255, false],
      ["string", "subject", 255, false],
      ["string", "message", 5000, true],
      ["string", "status", 50, true],
      ["datetime", "created_at", true],
    ],
  },

  {
    id: "media",
    name: "Media",
    columns: [
      ["string", "name", 255, true],
      ["string", "file_id", 255, true],
      ["string", "url", 1000, true],
      ["string", "type", 100, true],
      ["string", "alt_fa", 255, false],
      ["string", "alt_en", 255, false],
      ["integer", "sort_order", true],
    ],
  },
];

async function createTable(table) {
  console.log(`Creating table: ${table.id}`);

  try {
    const result = await tablesDB.createTable({
      databaseId: DATABASE_ID,
      tableId: table.id,
      name: table.name,
    });

    console.log(`   ✓ Table created: ${result.$id}`);
  } catch (error) {
    if (error?.code === 409) {
      console.log(`   ℹ️ Table already exists: ${table.id}`);
    } else {
      throw error;
    }
  }
}

async function createColumn(tableId, column) {
  const [type, key, ...args] = column;

  try {
    switch (type) {
      case "string": {
        const [size, required] = args;

        await tablesDB.createStringColumn({
          databaseId: DATABASE_ID,
          tableId,
          key,
          size,
          required,
        });

        break;
      }

      case "integer": {
        const [required] = args;

        await tablesDB.createIntegerColumn({
          databaseId: DATABASE_ID,
          tableId,
          key,
          required,
        });

        break;
      }

      case "boolean": {
        const [required] = args;

        await tablesDB.createBooleanColumn({
          databaseId: DATABASE_ID,
          tableId,
          key,
          required,
        });

        break;
      }

      case "datetime": {
        const [required] = args;

        await tablesDB.createDatetimeColumn({
          databaseId: DATABASE_ID,
          tableId,
          key,
          required,
        });

        break;
      }

      default:
        throw new Error(`Unknown column type: ${type}`);
    }

    console.log(`   ✓ Column created: ${key}`);
  } catch (error) {
    if (error?.code === 409) {
      console.log(`   ℹ️ Column already exists: ${key}`);
    } else {
      throw error;
    }
  }
}

async function main() {
  console.log("🚀 Starting Appwrite CMS setup...\n");

  for (const table of tables) {
    await createTable(table);

    for (const column of table.columns) {
      await createColumn(table.id, column);
    }

    console.log("");
  }

  console.log("🎉 Appwrite CMS setup completed.");
}

main().catch((error) => {
  console.error("\n❌ Setup failed:");
  console.error(error);
  process.exit(1);
});