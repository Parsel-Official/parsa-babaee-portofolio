import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/appwrite/admin-session";
import {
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

type RouteContext = {
  params: Promise<{
    id: string;
  }>;
};

export async function PUT(
  request: Request,
  context: RouteContext,
) {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return NextResponse.json(
      { message: "دسترسی غیرمجاز است." },
      { status: 401 },
    );
  }

  try {
    const { id } = await context.params;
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

    const project = await tablesDB.updateRow({
      databaseId: DATABASE_ID,
      tableId: PORTFOLIO_TABLE_ID,
      rowId: id,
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

    return NextResponse.json({
      ok: true,
      project,
    });
  } catch {
    return NextResponse.json(
      { message: "ویرایش پروژه انجام نشد." },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: Request,
  context: RouteContext,
) {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return NextResponse.json(
      { message: "دسترسی غیرمجاز است." },
      { status: 401 },
    );
  }

  try {
    const { id } = await context.params;

    await tablesDB.deleteRow({
      databaseId: DATABASE_ID,
      tableId: PORTFOLIO_TABLE_ID,
      rowId: id,
    });

    return NextResponse.json({
      ok: true,
    });
  } catch {
    return NextResponse.json(
      { message: "حذف پروژه انجام نشد." },
      { status: 500 },
    );
  }
}