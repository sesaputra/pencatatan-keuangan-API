
import {
    getCategories as getCategoriesService,
    createCategory as createCategoryService,
    updateCategory as updateCategoryService,
    deleteCategory as deleteCategoryService,
} from "../services/category.service.js";

// Mengambil semua kategori
export const getCategories = async (req, res, next) => {
    try {
        const categories = await getCategoriesService(req.user.id);

        return res.status(200).json({
            message: "Kategori berhasil diambil",
            data: categories,
        });
    } catch (error) {
        next(error);
    }
};

// Membuat kategori
export const createCategory = async (req, res, next) => {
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
        next(error);
    }
};

// Mengubah kategori
export const updateCategory = async (req, res, next) => {
    try {
        const categoryId = Number(req.params.id);

        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            const error = new Error("ID kategori tidak valid");
            error.statusCode = 400;
            throw error;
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
        next(error);
    }
};

// Menghapus kategori
export const deleteCategory = async (req, res, next) => {
    try {
        const categoryId = Number(req.params.id);

        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            const error = new Error("ID kategori tidak valid");
            error.statusCode = 400;
            throw error;
        }

        const result = await deleteCategoryService(
            req.user.id,
            categoryId
        );

        return res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};
