import { pgTable, serial, text, jsonb, integer } from 'drizzle-orm/pg-core';

// mapping the table as describe in the task

export const users = pgTable('users', {
    id: serial('id').primaryKey(),
    name: text('name').notNull(),
    age: integer().notNull(),
    address : jsonb(),
    additional_info : jsonb()
});
