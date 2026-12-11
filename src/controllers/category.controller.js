
import {
    getCategories as getCategoriesService,
    createCategory as createCategoryService,
    updateCategory as updateCategoryService,
    deleteCategory as deleteCategoryService,
} from "../services/category.service.js";

// Mengambil semua kategori
export const getCategories = async (req, res) => {
    try {
        const categories = await getCategoriesService(req.user.id);

        return res.status(200).json({
            message: "Kategori berhasil diambil",
            data: categories,
        });
    } catch (error) {
        console.error("Get categories error:", error);

        return res.status(error.statusCode || 500).json({
            message: error.statusCode
                ? error.message
                : "Gagal mengambil kategori",
        });
    }
};

// Membuat kategori
export const createCategory = async (req, res) => {
    try {
        const category = await createCategoryService(
            req.user.id,
            req.body
        );

        return res.status(201).json({
            message: "Kategori berhasil dibuat",
            data: category,
        });
    } catch (error) {
        console.error("Create category error:", error);

        return res.status(error.statusCode || 400).json({
            message: error.statusCode
                ? error.message
                : "Gagal membuat kategori",
        });
    }
};

// Mengubah kategori
export const updateCategory = async (req, res) => {
    try {
        const categoryId = Number(req.params.id);

        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            return res.status(400).json({
                message: "ID kategori tidak valid",
            });
        }

        const category = await updateCategoryService(
            req.user.id,
            categoryId,
            req.body
        );

        return res.status(200).json({
            message: "Kategori berhasil diperbarui",
            data: category,
        });
    } catch (error) {
        console.error("Update category error:", error);

        return res.status(error.statusCode || 400).json({
            message: error.statusCode
                ? error.message
                : "Gagal memperbarui kategori",
        });
    }
};

// Menghapus kategori
export const deleteCategory = async (req, res) => {
    try {
        const categoryId = Number(req.params.id);

        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            return res.status(400).json({
                message: "ID kategori tidak valid",
            });
        }

        const result = await deleteCategoryService(
            req.user.id,
            categoryId
        );

        return res.status(200).json(result);
    } catch (error) {
        console.error("Delete category error:", error);

        return res.status(error.statusCode || 500).json({
            message: error.statusCode
                ? error.message
                : "Gagal menghapus kategori",
        });
    }
};
