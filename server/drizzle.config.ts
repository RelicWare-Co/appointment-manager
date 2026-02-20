import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: [
    "./db/*.schema.ts",
    "./db/tables/*.schema.ts",
    "./db/relations.ts",
  ],
  out: "./drizzle",
  dialect: "sqlite",
  dbCredentials: {
    url: Bun.env.DATABASE_URL || "sqlite.db",
  },
});
