// barbers.ts
import { pgTable, uuid, timestamp, text } from "drizzle-orm/pg-core";
import { users } from "./users";

export const barbers = pgTable("barbers", {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
        .notNull()
        .references(() => users.id),
    deletedAt: timestamp("deleted_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type Barber = typeof barbers.$inferSelect;
export type NewBarber = typeof barbers.$inferInsert;
