import { eq, isNull } from "drizzle-orm";
import { db } from "../db/connection";
import { NewService, services } from "../db/schema";

export const createService = async (data: NewService) => {
    const result = await db.insert(services).values(data).returning();

    if (!result[0]) return null;

    return result[0];
};

export const listServices = async () => {
    const result = await db
        .select()
        .from(services)
        .where(isNull(services.deletedAt));

    if (!result) return null;

    return result;
};

export const getServiceById = async (id: string) => {
    const result = await db
        .select()
        .from(services)
        .where(eq(services.id, id))
        .limit(1);

    if (!result[0]) return null;

    return result[0];
};

export const updateService = async (id: string, data: Partial<NewService>) => {
    const updatedData = { ...data, updatedAt: new Date() };
    const result = await db
        .update(services)
        .set(updatedData)
        .where(eq(services.id, id))
        .returning();

    if (!result[0]) return null;

    return result[0];
};

export const deleteService = async (id: string) => {
    const result = await db
        .update(services)
        .set({ deletedAt: new Date() })
        .where(eq(services.id, id))
        .returning();

    if (!result[0]) return null;

    return result[0];
};
