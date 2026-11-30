import { Client, Account } from "node-appwrite";
import { cookies } from "next/headers";

export const ADMIN_SESSION_COOKIE = "pb_admin_session";

function createSessionClient(sessionSecret: string) {
  const endpoint = process.env.APPWRITE_ENDPOINT;
  const projectId = process.env.APPWRITE_PROJECT_ID;

  if (!endpoint || !projectId) {
    throw new Error("Appwrite environment variables are missing.");
  }

  const client = new Client()
    .setEndpoint(endpoint)
    .setProject(projectId)
    .setSession(sessionSecret);

  return new Account(client);
}

export async function getCurrentAdmin() {
  const cookieStore = await cookies();
  const sessionSecret = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;

  if (!sessionSecret) {
    return null;
  }

  try {
    const account = createSessionClient(sessionSecret);
    return await account.get();
  } catch {
    return null;
  }
}