import { NextResponse } from "next/server";
import { Account, Client } from "node-appwrite";
import { ADMIN_SESSION_COOKIE } from "@/lib/appwrite/admin-session";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const email =
      typeof body.email === "string" ? body.email.trim() : "";
    const password =
      typeof body.password === "string" ? body.password : "";

    if (!email || !password) {
      return NextResponse.json(
        { message: "ایمیل و رمز عبور الزامی است." },
        { status: 400 },
      );
    }

    const endpoint = process.env.APPWRITE_ENDPOINT;
    const projectId = process.env.APPWRITE_PROJECT_ID;
    const apiKey = process.env.APPWRITE_API_KEY;

    if (!endpoint || !projectId || !apiKey) {
      return NextResponse.json(
        { message: "تنظیمات Appwrite ناقص است." },
        { status: 500 },
      );
    }

    const client = new Client()
      .setEndpoint(endpoint)
      .setProject(projectId)
      .setKey(apiKey);

    const account = new Account(client);

    const session = await account.createEmailPasswordSession({
      email,
      password,
    });

    if (!session.secret) {
      return NextResponse.json(
        { message: "Session secret دریافت نشد." },
        { status: 500 },
      );
    }

    const response = NextResponse.json({ ok: true });

    response.cookies.set({
      name: ADMIN_SESSION_COOKIE,
      value: session.secret,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      expires: new Date(session.expire),
    });

    return response;
  } catch {
    return NextResponse.json(
      { message: "ایمیل یا رمز عبور صحیح نیست." },
      { status: 401 },
    );
  }
}