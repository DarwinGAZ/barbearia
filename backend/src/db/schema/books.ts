import { pgTable, uuid, timestamp, text, pgEnum } from "drizzle-orm/pg-core";
import { users } from "./users";
import { services } from "./services";
import { barbers } from "./barbers";

export const bookStatusEnum = pgEnum("book_status", [
    "pending",
    "confirmed",
    "cancelled",
    "completed",
]);

export const books = pgTable("books", {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
        .notNull()
        .references(() => users.id),
    barberId: uuid("barber_id")
        .notNull()
        .references(() => barbers.id),
    serviceId: uuid("service_id")
        .notNull()
        .references(() => services.id),
    status: bookStatusEnum("status").notNull().default("pending"),
    scheduledAt: timestamp("scheduled_at").notNull(),
    notes: text("notes"),
    cancelledAt: timestamp("cancelled_at"),
    cancelReason: text("cancel_reason"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
    deletedAt: timestamp("deleted_at"),
});

export type Book = typeof books.$inferSelect;
export type NewBook = typeof books.$inferInsert;
