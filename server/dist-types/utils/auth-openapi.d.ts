import type { Auth } from "../auth";
/**
 * Utility to extract OpenAPI schema from Better Auth.
 * Since Better Auth is initialized dynamically, this function takes the auth instance.
 */
export declare const createBetterAuthOpenAPI: (auth: Auth) => {
    /**
     * Returns the OpenAPI paths for Better Auth with an optional prefix.
     */
    readonly getPaths: (prefix?: string) => Promise<Record<string, any>>;
    /**
     * Returns the OpenAPI components (schemas, etc.) for Better Auth.
     */
    readonly getComponents: () => Promise<any>;
};
