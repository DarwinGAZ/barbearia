import z, { uuid } from "zod";

export const createCategorySchema = z.object({
    name: z
        .string()
        .min(2, "A categoria deve ter no minimo 2 caracteres")
        .max(255),
});

export const listCategoriesSchema = z.object({
    includeProductCount: z.coerce.boolean().optional().default(false),
});

export const categoryIdSchema = z.object({
    id: uuid("Formato de id invalido"),
});

export const updateCategorySchema = z.object({
    name: z.string().min(2).max(255).optional(),
});
