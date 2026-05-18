import { and, eq, isNull } from "drizzle-orm";
import { db } from "../db/connection";
import { Book, books, NewUser, User, users } from "../db/schema";
import bcrypt from "bcrypt";
import { AppError } from "../utils/apperror";
import crypto from "crypto";

export const login = async (email: string, password: string) => {
    const user = await getUserByEmail(email);
    if (!user) return null;

    const isPasswordValid = await verifyPassword(password, user.password);
    if (!isPasswordValid) return null;

    const token = crypto.randomBytes(32).toString("hex");

    await db
        .update(users)
        .set({ token, updatedAt: new Date() })
        .where(eq(users.id, user.id));

    const userFormatted = formatUser(user);
    return { ...userFormatted, token };
};

export const logout = async (token: string) => {
    await db
        .update(users)
        .set({ token: null, updatedAt: new Date() })
        .where(eq(users.token, token));
};

export const createUser = async (data: NewUser) => {
    const existingUser = await getUserByEmail(data.email);

    if (existingUser) {
        throw new AppError("User with this email already exists", 400);
    }

    const hashedPassword = await hashPassword(data.password);

    const newUser: NewUser = {
        ...data,
        password: hashedPassword,
    };

    const result = await db.insert(users).values(newUser).returning();
    return formatUser(result[0]);
};

export const listUsers = async (offset: number = 0, limit: number = 10) => {
    const result = await db
        .select()
        .from(users)
        .where(isNull(users.deletedAt))
        .offset(offset)
        .limit(limit);

    return result.map(formatUser);
};

export const deleteUser = async (id: string) => {
    const result = await db
        .update(users)
        .set({ deletedAt: new Date() })
        .where(eq(users.id, id))
        .returning();

    return result[0] ?? null;
};

export const updateUser = async (id: string, data: Partial<NewUser>) => {
    const userToUpdate = await getUserById(id);
    if (!userToUpdate) throw new AppError("User not founded", 404);

    if (data.email && data.email !== userToUpdate.email) {
        const emailInUse = await getUserByEmail(data.email, true);
        if (emailInUse) throw new AppError("Email ja esta em uso", 400);
    }

    const updateData: Partial<NewUser> = { ...data, updatedAt: new Date() };

    if (data.password) {
        updateData.password = await hashPassword(data.password);
    }

    const result = await db
        .update(users)
        .set(updateData)
        .where(eq(users.id, id))
        .returning();

    if (!result[0]) return null;

    return formatUser(result[0]);
};

export const validateToken = async (token: string) => {
    const result = await db
        .select()
        .from(users)
        .where(eq(users.token, token))
        .limit(1);

    const user = result[0];

    if (!user || user.deletedAt) return null;
    return user;
};

export const getUserById = async (id: string) => {
    const result = await db
        .select()
        .from(users)
        .where(eq(users.id, id))
        .limit(1);

    const user = result[0];

    if (!user || user.deletedAt) return null;

    return user;
};

export const getUserByIdPublic = async (id: string) => {
    const user = await getUserById(id);
    if (!user) return null;
    return formatUser(user);
};

//Book functions

export const updateBookByUser = async (
    user: User,
    id: string,
    data: Partial<Book>,
) => {
    const existing = await db
        .select()
        .from(books)
        .where(and(eq(books.id, id), eq(books.userId, user.id)))
        .limit(1);

    if (!existing[0]) return null;

    if (existing[0].status !== "pending") {
        throw new AppError(
            "Apenas agendamentos pendentes podem ser alterados",
            400,
        );
    }

    const updatedData = { ...data, updatedAt: new Date() };

    const result = await db
        .update(books)
        .set(updatedData)
        .where(and(eq(books.id, id), eq(books.userId, user.id)))
        .returning();

    if (!result[0]) return null;

    return result[0];
};

export const cancelBook = async (
    id: string,
    userId: string,
    cancelReason?: string,
) => {
    const existing = await db
        .select()
        .from(books)
        .where(and(eq(books.id, id), eq(books.userId, userId)))
        .limit(1);

    if (!existing[0]) return null;

    if (
        existing[0].status === "cancelled" ||
        existing[0].status === "completed"
    ) {
        throw new AppError("Agendamento já finalizado", 400);
    }

    const result = await db
        .update(books)
        .set({
            status: "cancelled",
            cancelledAt: new Date(),
            cancelReason: cancelReason ?? null,
            updatedAt: new Date(),
        })
        .where(eq(books.id, id))
        .returning();

    if (!result[0]) return null;

    return result[0];
};

// Helper Functions

export const getUserByEmail = async (
    email: string,
    includeDeleted: boolean = false,
) => {
    const result = await db
        .select()
        .from(users)
        .where(eq(users.email, email))
        .limit(1);

    const user = result[0];

    if (!user) return null;
    if (user && user.deletedAt && includeDeleted === false) return null;
    return user;
};

export const hashPassword = async (password: string) => {
    const hashedPassword = await bcrypt.hash(password, 10);

    return hashedPassword;
};

export const formatUser = (user: User) => {
    const { password, ...userWithoutPassword } = user;

    return userWithoutPassword;
};

export const verifyPassword = async (
    password: string,
    hashedPassword: string,
) => {
    return bcrypt.compare(password, hashedPassword);
};
