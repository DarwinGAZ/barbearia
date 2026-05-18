import { eq, isNull } from "drizzle-orm";
import { db } from "../db/connection";
import { NewProduct, products } from "../db/schema";

export const createProduct = async (data: NewProduct) => {
    const result = await db.insert(products).values(data).returning();

    if (!result[0]) return null;

    return result[0];
};

export const listProducts = async (offset: number = 0, limit: number = 10) => {
    const result = await db
        .select()
        .from(products)
        .where(isNull(products.deletedAt))
        .offset(offset)
        .limit(limit);

    if (!result[0]) return null;

    return result;
};

export const getProductById = async (id: string) => {
    const result = await db
        .select()
        .from(products)
        .where(eq(products.id, id))
        .limit(1);

    if (!result[0]) return null;

    return result[0];
};

export const updateProduct = async (id: string, data: Partial<NewProduct>) => {
    const updatedData = { ...data, updatedAt: new Date() };
    const result = await db
        .update(products)
        .set(updatedData)
        .where(eq(products.id, id))
        .returning();

    if (!result[0]) return null;

    return result[0];
};

export const deleteProduct = async (id: string) => {
    const result = await db
        .update(products)
        .set({ deletedAt: new Date() })
        .where(eq(products.id, id));

    if (!result[0]) return null;

    return result[0];
};
