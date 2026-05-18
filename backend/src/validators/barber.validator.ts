import z from "zod";

export const createBarberSchema = z.object({
    userId: z.string().uuid(),
});

export const getBarbersSchema = z.object({
    offset: z.number().int(),
    limit: z.number().int(),
});

export const barberIdSchema = z.object({
    id: z.string().uuid(),
});

export const updateBarberSchema = z.object({
    userId: z.string().uuid().optional(),
});

export const updateBookByBarberSchema = z.object({
    status: z
        .enum(["pending", "confirmed", "cancelled", "completed"])
        .optional(),
    scheduledAt: z.coerce.date().optional(),
    cancelReason: z.string().max(500).optional(),
});
