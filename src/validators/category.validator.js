
import { z } from "zod";

// Validasi pembuatan kategori
export const createCategorySchema = z.object({
    name: z.string()
        .trim()
        .min(2, "Nama kategori minimal 2 karakter")
        .max(50, "Nama kategori maksimal 50 karakter"),

    type: z.enum(["INCOME", "EXPENSE"], {
        error: "Tipe kategori harus INCOME atau EXPENSE",
    }),
});

// Validasi perubahan kategori
export const updateCategorySchema = z.object({
    name: z.string()
        .trim()
        .min(2, "Nama kategori minimal 2 karakter")
        .max(50, "Nama kategori maksimal 50 karakter"),
});
