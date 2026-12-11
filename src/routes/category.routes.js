
import express from "express";
import {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory,
} from "../controllers/category.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Semua endpoint kategori wajib menggunakan autentikasi
router.use(authenticate);

// Mengambil semua kategori
router.get("/", getCategories);

// Membuat kategori baru
router.post("/", createCategory);

// Mengubah kategori berdasarkan ID
router.put("/:id", updateCategory);

// Menghapus kategori berdasarkan ID
router.delete("/:id", deleteCategory);

export default router;
