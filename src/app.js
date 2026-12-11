import express from "express";
import prisma from "./config/prisma.js";

import authRoutes from "./routes/auth.routes.js";
import categoryRoutes from "./routes/category.routes.js";
import reportRoutes from "./routes/report.routes.js";
import transactionRoutes from "./routes/transaction.routes.js";
import { authenticate } from "./middlewares/auth.middleware.js";
import { errorHandler } from "./middlewares/error.middleware.js";

const app = express();

app.use(express.json());

app.get ("/", (req, res) => {
    res.status(200).json({
        message: "API pencatatan keuangan berhasil dijalankan"
    });
});

app.get("/test-db", async (req, res) => {
    try {
        await prisma.$connect();

        res.status(200).json({
            message: "Koneksi ke database berhasil"
        });
    } catch (error) {
        console.error("database connection error:", error);
        res.status(500).json({
            message: "Koneksi ke database gagal",
        });
    }
});

app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/reports", reportRoutes);
app.use("/api/transactions", transactionRoutes);

// Endpoint pengujian autentikasi
app.get("/api/test-auth", authenticate, (req, res) => {
    res.status(200).json({
        message: "Autentikasi berhasil",
        user: req.user,
    });
});

app.use(errorHandler);

export default app;