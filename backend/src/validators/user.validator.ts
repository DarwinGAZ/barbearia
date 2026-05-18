import z, { uuid } from "zod";

export const createUserSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Invalid email address"),
    password: z.string().min(6, "Password must be at least 6 characters"),
    phone: z
        .string()
        .transform((val) => val.replace(/\D/g, ""))
        .refine((val) => val.length === 10 || val.length === 11, {
            message: "Telefone inválido",
        }),
});

export const userIdSchema = z.object({
    id: uuid("Formado de id invalido"),
});

export const updateUserSchema = z.object({
    name: z.string().min(1, "Name is required").optional(),
    email: z.string().email("Invalid email address").optional(),
    password: z
        .string()
        .min(6, "Password must be at least 6 characters")
        .optional(),
    phone: z
        .string()
        .transform((val) => val.replace(/\D/g, ""))
        .refine((val) => val.length === 10 || val.length === 11, {
            message: "Telefone inválido",
        })
        .optional(),
});

export const updateBookByUserSchema = z.object({
    scheduledAt: z.coerce.date().optional(),
    serviceId: z.string().uuid().optional(),
    barberId: z.string().uuid().optional(),
    notes: z.string().max(500).optional(),
});
