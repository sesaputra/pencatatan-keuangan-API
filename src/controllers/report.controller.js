
import { ZodError } from "zod";
import { getFinancialReport } from "../services/report.service.js";

export const getReport = async (req, res) => {
    try {
        const report = await getFinancialReport(
            req.user.id,
            req.query
        );

        return res.status(200).json({
            message: "Laporan keuangan berhasil diambil",
            data: report,
        });
    } catch (error) {
        console.error("Get report error:", error);

        // Menangani kesalahan validasi Zod
        if (error instanceof ZodError) {
            return res.status(400).json({
                message: "Validasi parameter laporan gagal",
                errors: error.issues.map((issue) => ({
                    field: issue.path.join("."),
                    message: issue.message,
                })),
            });
        }

        return res.status(error.statusCode || 500).json({
            message: error.message || "Gagal mengambil laporan keuangan",
        });
    }
};
