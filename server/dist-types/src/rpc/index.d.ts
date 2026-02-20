declare const router: {
    hello: import("@orpc/server").DecoratedProcedure<import("@orpc/server").MergedInitialContext<Record<never, never>, Record<never, never>, Record<never, never>>, import("@orpc/server").MergedCurrentContext<Record<never, never>, {
        number: number;
    }>, import("arktype/internal/variants/object.ts").ObjectType<{
        name: "Gabriel" | "Camila" | "Alice" | "Bob";
    }, {}>, import("@orpc/server").Schema<{
        message: string;
        number: number;
    }, {
        message: string;
        number: number;
    }>, Record<never, never>, Record<never, never>>;
};
export type Router = typeof router;
export default router;
