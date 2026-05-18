import z, { uuid } from "zod";

export const createProductSchema = z.object({
    name: z.string().min(2).max(255),
    categoryId: z.uuid(),
    unitPrice: z.int(),
    unitType: z.enum(["kg", "g", "l", "ml", "un"]).default("un"),
    quantity: z.string().default("0"),
});

export const getProductsSchema = z.object({
    offset: z.number().int().optional().default(0),
    limit: z.number().int().optional().default(10),
});

export const productIdSchema = z.object({
    id: z.uuid(),
});

export const updateProductSchema = z.object({
    name: z.string().min(2).max(255).optional(),
    categoryId: z.uuid().optional(),
    unitPrice: z.int().optional(),
    unitType: z.enum(["kg", "g", "l", "ml", "un"]).default("un").optional(),
    quantity: z.string().default("0").optional(),
});
