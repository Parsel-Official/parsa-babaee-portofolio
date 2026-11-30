import { NextResponse } from "next/server";
import { getCurrentAdmin } from "@/lib/appwrite/admin-session";
import { saveSiteSettings } from "@/lib/appwrite/site-settings";

function cleanString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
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
    const { getSiteSettings } = await import(
      "@/lib/appwrite/site-settings"
    );

    const settings = await getSiteSettings();

    return NextResponse.json({ settings });
  } catch {
    return NextResponse.json(
      { message: "دریافت تنظیمات انجام نشد." },
      { status: 500 },
    );
  }
}

export async function PUT(request: Request) {
  const admin = await getCurrentAdmin();

  if (!admin) {
    return NextResponse.json(
      { message: "دسترسی غیرمجاز است." },
      { status: 401 },
    );
  }

  try {
    const body = await request.json();

    const settings = {
      site_name_fa: cleanString(body.site_name_fa),
      site_name_en: cleanString(body.site_name_en),
      description_fa: cleanString(body.description_fa),
      description_en: cleanString(body.description_en),
      logo_url: cleanString(body.logo_url),
      favicon_url: cleanString(body.favicon_url),
      email: cleanString(body.email),
      phone: cleanString(body.phone),
      instagram_url: cleanString(body.instagram_url),
      telegram_url: cleanString(body.telegram_url),
      linkedin_url: cleanString(body.linkedin_url),
      github_url: cleanString(body.github_url),
      bale_url: cleanString(body.bale_url),
      is_active: body.is_active !== false,
    };

    if (!settings.site_name_fa) {
      return NextResponse.json(
        { message: "نام فارسی سایت الزامی است." },
        { status: 400 },
      );
    }

    const saved = await saveSiteSettings(settings);

    return NextResponse.json({
      ok: true,
      settings: saved,
    });
  } catch {
    return NextResponse.json(
      { message: "ذخیره تنظیمات انجام نشد." },
      { status: 500 },
    );
  }
}