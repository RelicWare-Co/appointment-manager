import { createORPCClient, onError } from '@orpc/client'
import { RPCLink } from '@orpc/client/fetch'
import type { RouterClient } from '@orpc/server'
import type { AppRouter } from '@server/rpc/router'

const link = new RPCLink({
  url: 'http://localhost:3000/rpc',
  fetch: (request, init) => fetch(request, { ...init, credentials: 'include' }),
  interceptors: [
    onError((error) => {
      console.error(error)
    }),
  ],
})

export const orpc: RouterClient<AppRouter> = createORPCClient(link)
