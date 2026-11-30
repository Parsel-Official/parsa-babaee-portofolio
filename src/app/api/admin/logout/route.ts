import { NextResponse } from "next/server";
import { Account, Client } from "node-appwrite";
import { cookies } from "next/headers";
import { ADMIN_SESSION_COOKIE } from "@/lib/appwrite/admin-session";

export async function POST() {
  const cookieStore = await cookies();
  const sessionSecret = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

  if (sessionSecret) {
    try {
      const endpoint = process.env.APPWRITE_ENDPOINT;
      const projectId = process.env.APPWRITE_PROJECT_ID;

      if (endpoint && projectId) {
        const client = new Client()
          .setEndpoint(endpoint)
          .setProject(projectId)
          .setSession(sessionSecret);

        const account = new Account(client);

        await account.deleteSession({
          sessionId: "current",
        });
      }
    } catch {
      // Cookie will still be cleared locally.
    }
  }

  const response = NextResponse.json({ ok: true });

  response.cookies.set({
    name: ADMIN_SESSION_COOKIE,
    value: "",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  return response;
}