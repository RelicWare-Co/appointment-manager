import type { Auth } from "../auth";

/**
 * Utility to extract OpenAPI schema from Better Auth.
 * Since Better Auth is initialized dynamically, this function takes the auth instance.
 */
export const createBetterAuthOpenAPI = (auth: Auth) => {

	let _schema: any;
	const getSchema = async () => (_schema ??= await auth.api.generateOpenAPISchema());

	return {
		/**
		 * Returns the OpenAPI paths for Better Auth with an optional prefix.
		 */
		getPaths: async (prefix = "/api/auth") => {
			const { paths } = await getSchema();
			const reference: Record<string, any> = Object.create(null);

			for (const path of Object.keys(paths)) {
				const key = prefix + path;
				reference[key] = paths[path];

				for (const method of Object.keys(paths[path])) {
					const operation = (reference[key] as any)[method];
					if (operation) {
						operation.tags = ["Better Auth"];
					}
				}
			}

			return reference;
		},
		/**
		 * Returns the OpenAPI components (schemas, etc.) for Better Auth.
		 */
		getComponents: async () => {
			const { components } = await getSchema();
			return components;
		},
	} as const;
};
