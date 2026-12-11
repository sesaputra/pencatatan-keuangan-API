import { z } from "zod";

export const registerSchema = z.object({
    name: z .string().trim().min(2, "Nama minimal 2 karakter"),
    email: z.string().trim().email("Format email tidak valid").transform((value) => value.toLowerCase()),
    password: z.string().trim().min(8, "Password minimal 8 karakter"),
});

export const loginSchema = z.object({
    email: z.string().trim().email("Format email tidak valid").transform((value) => value.toLowerCase()),
    password: z.string().trim().min(1, "Password wajib diisi"),
});
