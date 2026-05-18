import { and, eq, isNull } from "drizzle-orm";
import { db } from "../db/connection";
import {
    Barber,
    Book,
    NewBarber,
    User,
    barbers,
    books,
    users,
} from "../db/schema";
import { AppError } from "../utils/apperror";

export const createBarber = async (data: NewBarber) => {
    await db
        .update(users)
        .set({ isAdmin: true, updatedAt: new Date() })
        .where(eq(users.id, data.userId));

    const result = await db.insert(barbers).values(data).returning();

    if (!result[0]) return null;

    return result[0];
};

export const listBarbers = async () => {
    const result = await db
        .select()
        .from(barbers)
        .where(isNull(barbers.deletedAt));

    if (!result.length) return null;

    return result;
};

export const getBarberById = async (id: string) => {
    const result = await db
        .select()
        .from(barbers)
        .where(eq(barbers.id, id))
        .limit(1);

    if (!result[0]) return null;

    return result[0];
};

export const updateBarber = async (id: string, data: Partial<NewBarber>) => {
    const updatedData = { ...data, updatedAt: new Date() };
    const result = await db
        .update(barbers)
        .set(updatedData)
        .where(eq(barbers.id, id))
        .returning();

    if (!result[0]) return null;

    return result[0];
};

export const deleteBarber = async (id: string) => {
    const existing = await db
        .select()
        .from(barbers)
        .where(eq(barbers.id, id))
        .limit(1);

    if (!existing[0]) return null;

    // remove isAdmin do usuário vinculado
    await db
        .update(users)
        .set({ isAdmin: false, updatedAt: new Date() })
        .where(eq(users.id, existing[0].userId));

    const result = await db
        .update(barbers)
        .set({ deletedAt: new Date(), updatedAt: new Date() })
        .where(eq(barbers.id, id))
        .returning();

    if (!result[0]) return null;

    return result[0];
};

export const updateBookByBarber = async (
    barber: User,
    bookId: string,
    data: Partial<Book>,
) => {
    const existing = await db
        .select()
        .from(books)
        .where(and(eq(books.id, bookId), eq(books.barberId, barber.id)))
        .limit(1);

    if (!existing[0]) return null;

    if (
        existing[0].status === "cancelled" ||
        existing[0].status === "completed"
    ) {
        throw new AppError(
            "Agendamento já finalizado não pode ser alterado",
            400,
        );
    }

    const result = await db
        .update(books)
        .set({ ...data, updatedAt: new Date() })
        .where(and(eq(books.id, bookId), eq(books.barberId, barber.id)))
        .returning();

    if (!result[0]) return null;

    return result[0];
};
