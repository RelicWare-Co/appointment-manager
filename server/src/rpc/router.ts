import { ORPCError, os } from '@orpc/server'
import { type } from 'arktype'
import type { RPCContext } from './context'

const rpc = os.$context<RPCContext>()

const PingInput = type({
  'name?': 'string > 0',
})

const PingOutput = type({
  message: 'string',
  timestamp: 'number.integer',
})

const protectedRpc = rpc.use(({ context, next }) => {
  if (!context.user || !context.session) {
    throw new ORPCError('UNAUTHORIZED')
  }

  return next()
})

export const ping = rpc
  .input(PingInput)
  .output(PingOutput)
  .handler(({ input }) => {
    const name = input.name ?? 'world'

    return {
      message: `hello ${name}`,
      timestamp: Date.now(),
    }
  })

export const sessionGet = protectedRpc.handler(({ context }) => {
  if (!context.user || !context.session) {
    throw new ORPCError('UNAUTHORIZED')
  }

  return {
    user: context.user,
    session: context.session,
  }
})

export const router = {
  health: {
    ping,
  },
  session: {
    get: sessionGet,
  },
}

export type AppRouter = typeof router
