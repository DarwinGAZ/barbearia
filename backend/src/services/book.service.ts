import { and, eq, isNull } from "drizzle-orm";
import { db } from "../db/connection";
import { books, NewBook } from "../db/schema";
import { AppError } from "../utils/apperror";

export const createBook = async (id: string, data: Omit<NewBook, "userId">) => {
    const existingBook = await db
        .select()
        .from(books)
        .where(
            and(eq(books.userId, id), eq(books.scheduledAt, data.scheduledAt)),
        )
        .limit(1);

    if (existingBook.length > 0) {
        throw new AppError("agendamento já existe com esses dados", 409);
    }

    const updatedData = { ...data, userId: id };
    const result = await db.insert(books).values(updatedData).returning();

    if (!result[0]) return null;

    return result[0];
};

export const getBookById = async (id: string) => {
    const result = await db
        .select()
        .from(books)
        .where(eq(books.id, id))
        .limit(1);

    if (!result[0]) return null;

    return result[0];
};

export const listBooks = async (includeCancelled: boolean = false) => {
    const result = await db
        .select()
        .from(books)
        .where(
            and(
                isNull(books.deletedAt),
                includeCancelled ? undefined : isNull(books.cancelledAt),
            ),
        );

    if (!result.length) return null;

    return result;
};

export const deleteBook = async (id: string) => {
    const result = await db
        .update(books)
        .set({ deletedAt: new Date() })
        .where(eq(books.id, id))
        .returning();

    if (!result) return null;

    return result[0];
};
