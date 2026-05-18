import z from "zod";

export const createBookSchema = z.object({
    barberId: z.uuid("Formato de id invalido"),
    serviceId: z.uuid("Formato de id invalido"),
    scheduledAt: z.coerce.date().refine((date) => date > new Date(), {
        message: "O agendamento deve ser em uma data futura",
    }),
    notes: z.string().max(500).optional(),
});

export const bookIdSchema = z.object({
    id: z.uuid("Formato de id invalido"),
});

export const cancelBookSchema = z.object({
    cancelReason: z.string().max(500),
});

export const listBookSchema = z.object({
    includeCancelled: z.coerce.boolean().default(false),
});
