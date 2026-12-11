
import jwt from "jsonwebtoken";

export const authenticate = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        // Memeriksa keberadaan token
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Token autentikasi tidak ditemukan",
            });
        }

        // Mengambil token dari Authorization Header
        const token = authHeader.split(" ")[1];

        // Memverifikasi token JWT
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Menyimpan identitas pengguna ke request
        req.user = {
            id: decoded.userId,
        };

        next();
    } catch (error) {
        return res.status(401).json({
            message: "Token tidak valid atau sudah kedaluwarsa",
        });
    }
};
