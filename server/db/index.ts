import { Database } from "bun:sqlite";
import { drizzle } from "drizzle-orm/bun-sqlite";
import * as authSchema from "./auth.schema";
const url = process.env.DATABASE_URL || "sqlite.db";

export const sqlite = new Database(url, { create: true });

sqlite.run("PRAGMA foreign_keys = ON;");
sqlite.run("PRAGMA journal_mode = WAL;");
sqlite.run("PRAGMA busy_timeout = 5000;");
sqlite.run("PRAGMA synchronous = NORMAL;");

export const db = drizzle({
	client: sqlite,
	schema: { ...authSchema },

});

export type AppDb = typeof db;