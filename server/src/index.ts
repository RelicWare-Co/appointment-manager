import { migrate } from "drizzle-orm/bun-sqlite/migrator";
import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { db } from "../db";
import { createAuth } from "../auth";
import openapi from "@elysiajs/openapi";
import { createBetterAuthOpenAPI } from "../utils/auth-openapi";
import serverTiming from "@elysiajs/server-timing";
import { RPCHandler } from '@orpc/server/fetch'
import { onError } from '@orpc/server'
import router from "./rpc";

migrate(db, { migrationsFolder: "./drizzle" });

const auth = createAuth(db);
const authOpenAPI = createBetterAuthOpenAPI(auth);

const handler = new RPCHandler(router, {
  interceptors: [
    onError((error: Error) => {
      console.error(error)
    }),
  ],
})


const app = new Elysia()
  .use(serverTiming())
	.use(
		openapi({
			documentation: {
				paths: await authOpenAPI.getPaths(),
				components: await authOpenAPI.getComponents(),
			},
		}),
	)
	.use(
		cors({
			origin: Bun.env.BETTER_AUTH_CORS || "http://localhost:3000",
			methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
			credentials: true,
			allowedHeaders: ["Content-Type", "Authorization"],
		}),
	)
    .all('/rpc*', async ({ request }: { request: Request }) => {
    const { response } = await handler.handle(request, {
      prefix: '/rpc',
    })

    return response ?? new Response('Not Found', { status: 404 })
  }, {
    parse: 'none' // Disable Elysia body parser to prevent "body already used" error
  })
	.mount(auth.handler)
	.get("/", () => "Hello Elysia")
	.listen(Bun.env.PORT || 4000);


console.log(
	`🦊 Elysia is running at http://${app.server?.hostname}:${app.server?.port}`,
);
