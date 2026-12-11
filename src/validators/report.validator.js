
import { z } from "zod";

export const reportQuerySchema = z.object({
    month: z.coerce
        .number()
        .int("Bulan harus berupa bilangan bulat")
        .min(1, "Bulan minimal 1")
        .max(12, "Bulan maksimal 12")
        .optional(),

    year: z.coerce
        .number()
        .int("Tahun harus berupa bilangan bulat")
        .min(2000, "Tahun tidak valid")
        .max(9999, "Tahun tidak valid")
        .optional(),

    startDate: z.iso.date({
        error: "Format tanggal awal harus YYYY-MM-DD",
    }).optional(),

    endDate: z.iso.date({
        error: "Format tanggal akhir harus YYYY-MM-DD",
    }).optional(),
}).refine(
    (data) => {
        const hasCustomRange =
            data.startDate !== undefined ||
            data.endDate !== undefined;

        const hasMonthYear =
            data.month !== undefined ||
            data.year !== undefined;

        return !(hasCustomRange && hasMonthYear);
    },
    {
        message: "Gunakan filter bulan/tahun atau rentang tanggal, jangan keduanya sekaligus",
    }
).refine(
    (data) => {
        if (data.startDate && data.endDate) {
            return data.startDate <= data.endDate;
        }

        return true;
    },
    {
        message: "Tanggal awal tidak boleh melebihi tanggal akhir",
    }
);
