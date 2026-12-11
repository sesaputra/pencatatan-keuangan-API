
import { registerUser, loginUser } from "../services/auth.service.js";

// Register Controller
export const register = async (req, res, next) => {
    try {
        const user = await registerUser(req.body);

        return res.status(201).json({
            message: "Registrasi berhasil",
            data: user,
        });
    } catch (error) {
        next(error);
    }
};

// Login Controller
export const login = async (req, res, next) => {
    try {
        const result = await loginUser(req.body);

        return res.status(200).json({
            message: "Login berhasil",
            data: result,
        });
    } catch (error) {
        next(error);
    }
};
