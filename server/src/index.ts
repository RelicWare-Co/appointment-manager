import { migrate } from 'drizzle-orm/bun-sqlite/migrator';
import { Hono } from 'hono'
import { cors } from 'hono/cors'
import { RPCHandler } from '@orpc/server/fetch'
import { db } from './db';
import { auth } from './lib/auth';
import { router } from './rpc/router'

migrate(db, { migrationsFolder: "./drizzle" })

const app = new Hono<{
  Variables: {
    user: typeof auth.$Infer.Session.user | null;
    session: typeof auth.$Infer.Session.session | null;
  }
}>()

const rpcHandler = new RPCHandler(router)

app.use(
  '/api/auth/*',
  cors({
    origin: 'http://localhost:5173',
    allowHeaders: ['Content-Type', 'Authorization'],
    allowMethods: ['POST', 'GET', 'OPTIONS'],
    exposeHeaders: ['Content-Length'],
    maxAge: 600,
    credentials: true,
  }),
)

app.use(
  '/rpc/*',
  cors({
    origin: 'http://localhost:5173',
    allowHeaders: ['Content-Type', 'Authorization'],
    allowMethods: ['POST', 'GET', 'OPTIONS'],
    exposeHeaders: ['Content-Length'],
    maxAge: 600,
    credentials: true,
  }),
)

app.use('*', async (c, next) => {
  const session = await auth.api.getSession({ headers: c.req.raw.headers })

  if (!session) {
    c.set('user', null)
    c.set('session', null)
    await next()
    return
  }

  c.set('user', session.user)
  c.set('session', session.session)
  await next()
})

app.on(['POST', 'GET'], '/api/auth/*', (c) => {
  return auth.handler(c.req.raw)
})

app.use('/rpc/*', async (c, next) => {
  const { matched, response } = await rpcHandler.handle(c.req.raw, {
    prefix: '/rpc',
    context: {
      user: c.get('user'),
      session: c.get('session'),
    },
  })

  if (matched) {
    return c.newResponse(response.body, response)
  }

  await next()
})

app.get('/', (c) => {
  return c.text('Hello Hono!')
})

app.get('/session', (c) => {
  const session = c.get('session')
  const user = c.get('user')

  if (!user) return c.body(null, 401)

  return c.json({
    session,
    user,
  })
})

export type AppType = typeof app

export default app
