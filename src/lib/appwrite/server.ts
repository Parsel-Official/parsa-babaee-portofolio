import { Client, Storage, TablesDB } from "node-appwrite";

const endpoint = process.env.APPWRITE_ENDPOINT;
const projectId = process.env.APPWRITE_PROJECT_ID;
const apiKey = process.env.APPWRITE_API_KEY;

if (!endpoint || !projectId || !apiKey) {
  throw new Error("Appwrite environment variables are missing.");
}

const client = new Client()
  .setEndpoint(endpoint)
  .setProject(projectId)
  .setKey(apiKey);

export const tablesDB = new TablesDB(client);
export const storage = new Storage(client);

export const DATABASE_ID = "parsa_babaee_cms";