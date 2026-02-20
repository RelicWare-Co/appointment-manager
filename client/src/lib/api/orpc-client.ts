import { createORPCClient, onError } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import type { RouterClient } from "@orpc/server";
import type { Router } from "server";

// Use Vite env var if provided, fall back to localhost server
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

const link = new RPCLink({
  url: `${API_BASE_URL}/rpc`,
  headers: () => ({
    // Add authorization headers here if needed
  }),
  fetch: (input, init) => fetch(input, { ...init, credentials: "include" }),
  interceptors: [
    onError((error) => {
      console.error("[oRPC Client Error]", error);
    }),
  ],
});

/**
 * Type-safe oRPC client for the server router
 * All procedures are available with full type inference
 */
export const orpc: RouterClient<Router> = createORPCClient(link);

// Re-export useful types
export type { Router };
