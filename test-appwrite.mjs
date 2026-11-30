import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

import { Client, TablesDB } from "node-appwrite";

const client = new Client()
  .setEndpoint(process.env.APPWRITE_ENDPOINT)
  .setProject(process.env.APPWRITE_PROJECT_ID)
  .setKey(process.env.APPWRITE_API_KEY);

const tablesDB = new TablesDB(client);

try {
  const result = await tablesDB.createTable({
    databaseId: "parsa_babaee_cms",
tableId: "auth_test",
    name: "Auth Test",
  });

  console.log("CREATE SUCCESS:", result.$id);

await tablesDB.deleteTable({
  databaseId: "parsa_babaee_cms",
  tableId: "auth_test",
});

  console.log("DELETE SUCCESS");
} catch (error) {
  console.log("ERROR CODE:", error.code);
  console.log("ERROR TYPE:", error.type);
  console.log("ERROR MESSAGE:", error.message);
}