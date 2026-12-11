
import { ZodError } from "zod";

export const errorHandler = (error, req, res, next) => {
    console.error(error);

    // Error validasi Zod
    if (error instanceof ZodError) {
        return res.status(400).json({
            message: "Validasi data gagal",
            errors: error.issues.map((issue) => ({
                field: issue.path.join("."),
                message: issue.message,
            })),
        });
    }

    // Error lainnya
    const statusCode = error.statusCode || 500;

    return res.status(statusCode).json({
        message: statusCode === 500
            ? "Terjadi kesalahan pada server"
            : error.message,
    });
};
