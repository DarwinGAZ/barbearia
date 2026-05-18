import z from "zod";

export const createServiceSchema = z.object({
    name: z.string().min(2).max(255),
    description: z.string(),
    price: z.number(),
    isActive: z.boolean().default(true),
});

export const getServicesSchema = z.object({
    offset: z.number().int(),
    limit: z.number().int(),
});

export const serviceIdSchema = z.object({
    id: z.string().uuid(),
});

export const updateServiceSchema = z.object({
    name: z.string().min(2).max(255).optional(),
    description: z.string().optional(),
    price: z.number().optional(),
    isActive: z.boolean().optional(),
});
