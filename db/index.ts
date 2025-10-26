import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';

const client = postgres(process.env.DATABASE_URL!, { // here i use the local postgresql in my machine 
  ssl: { rejectUnauthorized: false },
});

export const db = drizzle(client);
