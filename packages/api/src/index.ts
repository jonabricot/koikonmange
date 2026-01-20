import { Hono } from 'hono'
import { processEnvFile } from './env.js'
import z from 'zod'
import { zValidator } from '@hono/zod-validator'
import { drizzle } from 'drizzle-orm/node-postgres'
import * as schema from './db/schema.js'
import { and, asc, eq, inArray, or } from 'drizzle-orm'
import { cors } from 'hono/cors'

processEnvFile()

const app = new Hono()
app.use('*', cors({origin: [process.env.FRONTEND_URL!]}))

const db = drizzle(process.env.POSTGRES_URL!, {schema});

const authSchema = {
  user: z.string(), 
  token: z.string(),
}

export const route = app
  .get("/auth/anonymous", async (c) => {
    const [user] = await db.insert(schema.users).values({}).returning()
    return c.json(user)
  })
  .post("/auth/anonymous", zValidator('json', z.object({id: z.string(), token: z.string()})), async c => {
    const {id, token} = await c.req.json()
    const user = await db.query.users.findFirst({where: and(eq(schema.users.id, id), eq(schema.users.token, token))})

    if (user) {
      return c.json(user)
    }

    return c.json({}, 403)
  })

export default app;


