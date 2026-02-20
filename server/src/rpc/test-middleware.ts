import { ORPCError, os } from '@orpc/server'

export const luckMiddleware = os.middleware(async ({ next }) => {
    const random = Math.random() * 10
    if (random < 5) {
        throw new ORPCError('Bad luck! Try again. LUCK_ERROR')
    }

  // Adds session and user to the context
  return next({
    context: {
        number: random,
    },
  })
})