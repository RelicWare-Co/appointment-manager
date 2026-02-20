import { hello } from "./hello";

const router = {
    hello,
}

export type Router = typeof router;

export default router