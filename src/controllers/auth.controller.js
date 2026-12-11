
import { registerUser, loginUser } from "../services/auth.service.js";

// Register Controller
export const register = async (req, res) => {
    try {
        const user = await registerUser(req.body);

        return res.status(201).json({
            message: "Registrasi berhasil",
            data: user,
        });
    } catch (error) {
        console.error("Register error:", error);

        return res.status(error.statusCode || 400).json({
            message: error.message || "Registrasi gagal",
        });
    }
};

// Login Controller
export const login = async (req, res) => {
    try {
        const result = await loginUser(req.body);

        return res.status(200).json({
            message: "Login berhasil",
            data: result,
        });
    } catch (error) {
        console.error("Login error:", error);

        return res.status(error.statusCode || 400).json({
            message: error.message || "Login gagal",
        });
    }
};
