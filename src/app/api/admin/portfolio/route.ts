import { NextResponse } from "next/server";
import { ID } from "node-appwrite";
import { getCurrentAdmin } from "@/lib/appwrite/admin-session";
import {
  getPortfolioProjects,
  PORTFOLIO_TABLE_ID,
} from "@/lib/appwrite/portfolio";
import { DATABASE_ID, tablesDB } from "@/lib/appwrite/server";

function stringValue(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function numberValue(value: unknown, fallback = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? number : fallback;
}

export async function GET() {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return NextResponse.json(
      { message: "دسترسی غیرمجاز است." },
      { status: 401 },
    );
  }

  try {
    const projects = await getPortfolioProjects();

    return NextResponse.json({ projects });
  } catch {
    return NextResponse.json(
      { message: "دریافت پروژه‌ها انجام نشد." },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return NextResponse.json(
      { message: "دسترسی غیرمجاز است." },
      { status: 401 },
    );
  }

  try {
    const body = await request.json();

    const titleFa = stringValue(body.title_fa);
    const slug = stringValue(body.slug);
    const category = stringValue(body.category);

    if (!titleFa || !slug || !category) {
      return NextResponse.json(
        {
          message:
            "عنوان فارسی، slug و دسته‌بندی الزامی هستند.",
        },
        { status: 400 },
      );
    }

    const project = await tablesDB.createRow({
      databaseId: DATABASE_ID,
      tableId: PORTFOLIO_TABLE_ID,
      rowId: ID.unique(),
      data: {
        title_fa: titleFa,
        title_en: stringValue(body.title_en),
        slug,
        description_fa: stringValue(body.description_fa),
        description_en: stringValue(body.description_en),
        category,
        cover_image: stringValue(body.cover_image),
        project_url: stringValue(body.project_url),
        sort_order: numberValue(body.sort_order),
        is_published: body.is_published === true,
      },
    });

    return NextResponse.json(
      { ok: true, project },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { message: "ایجاد پروژه انجام نشد." },
      { status: 500 },
    );
  }
}