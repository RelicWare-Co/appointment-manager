import { os } from "@orpc/server";
import { type } from "arktype";
import { luckMiddleware } from "./test-middleware";

export const hello = os.use(luckMiddleware)
	.input(
		type({
			name: "'Gabriel' | 'Camilo' | 'Alice' | 'Bob'",
		}),
	)
	.handler(({ input: { name }, context}) => {
		return { message: `Hello, ${name}!`, number: context.number };
	});
