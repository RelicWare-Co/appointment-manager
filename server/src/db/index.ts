import { drizzle } from 'drizzle-orm/bun-sqlite';
import * as authSchema from './auth.schema';

export const db = drizzle(process.env.DB_FILE_NAME!, { schema: { ...authSchema}});