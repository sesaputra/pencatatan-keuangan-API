
import { z } from "zod";

// Validasi pembuatan transaksi
export const createTransactionSchema = z.object({
    categoryId: z.coerce
        .number()
        .int("ID kategori harus berupa bilangan bulat")
        .positive("ID kategori harus lebih dari 0"),

    amount: z.coerce
        .number()
        .finite("Nominal harus berupa angka yang valid")
        .positive("Nominal harus lebih dari 0"),

    transactionDate: z.iso.date({
        error: "Format tanggal harus YYYY-MM-DD",
    }),

    description: z.string()
        .trim()
        .max(500, "Deskripsi maksimal 500 karakter")
        .optional()
        .nullable(),
});

// Validasi perubahan transaksi
export const updateTransactionSchema = z.object({
    categoryId: z.coerce
        .number()
        .int("ID kategori harus berupa bilangan bulat")
        .positive("ID kategori harus lebih dari 0")
        .optional(),

    amount: z.coerce
        .number()
        .finite("Nominal harus berupa angka yang valid")
        .positive("Nominal harus lebih dari 0")
        .optional(),

    transactionDate: z.iso.date({
        error: "Format tanggal harus YYYY-MM-DD",
    }).optional(),

    description: z.string()
        .trim()
        .max(500, "Deskripsi maksimal 500 karakter")
        .nullable()
        .optional(),
}).refine(
    (data) => Object.keys(data).length > 0,
    {
        message: "Minimal satu data harus diubah",
    }
);
