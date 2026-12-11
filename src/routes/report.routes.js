import express from "express";
import { getReport } from "../controllers/report.controller.js";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Mengambil laporan keuangan
router.get("/", authenticate, getReport);

export default router;
