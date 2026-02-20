import { betterAuth } from "better-auth";
import { drizzleAdapter } from "@better-auth/drizzle-adapter";
import { admin, openAPI } from "better-auth/plugins";
import type { AppDb } from "./db/index";

export const createAuth = (db: AppDb) =>
	betterAuth({
		trustedOrigins: [`${Bun.env.BETTER_AUTH_CORS || "http://localhost:3000"}`],
		// experimental: { joins: true },
		database: drizzleAdapter(db, {
			provider: "sqlite",
		}),
		emailAndPassword: {
			enabled: true,
		},
		plugins: [admin(), openAPI()],
		advanced: {
			defaultCookieAttributes: {
				sameSite: "none",
				secure: true,
			},
		},
	});

export type Auth = ReturnType<typeof createAuth>;
export default createAuth;
