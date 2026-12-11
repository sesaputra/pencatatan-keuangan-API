
import { getFinancialReport } from "../services/report.service.js";

export const getReport = async (req, res, next) => {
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
        next(error);
    }
};
