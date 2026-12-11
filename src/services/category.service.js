
import prisma from "../config/prisma.js";
import {
    createCategorySchema,
    updateCategorySchema,
} from "../validators/category.validator.js";

// Mengambil semua kategori milik user
export const getCategories = async (userId) => {
    return prisma.category.findMany({
        where: { userId },
        orderBy: [
            { type: "asc" },
            { name: "asc" },
        ],
    });
};

// Membuat kategori baru
export const createCategory = async (userId, input) => {
    const validatedData = createCategorySchema.parse(input);

    const existingCategory = await prisma.category.findFirst({
        where: {
            userId,
            name: validatedData.name,
            type: validatedData.type,
        },
    });

    if (existingCategory) {
        const error = new Error(
            "Kategori dengan nama dan tipe tersebut sudah ada"
        );
        error.statusCode = 409;
        throw error;
    }

    return prisma.category.create({
        data: {
            userId,
            name: validatedData.name,
            type: validatedData.type,
        },
    });
};

// Mengubah nama kategori
export const updateCategory = async (userId, categoryId, input) => {
    const validatedData = updateCategorySchema.parse(input);

    const category = await prisma.category.findFirst({
        where: {
            id: categoryId,
            userId,
        },
    });

    if (!category) {
        const error = new Error("Kategori tidak ditemukan");
        error.statusCode = 404;
        throw error;
    }

    const duplicate = await prisma.category.findFirst({
        where: {
            userId,
            name: validatedData.name,
            type: category.type,
            NOT: { id: categoryId },
        },
    });

    if (duplicate) {
        const error = new Error(
            "Kategori dengan nama tersebut sudah ada pada tipe yang sama"
        );
        error.statusCode = 409;
        throw error;
    }

    return prisma.category.update({
        where: { id: categoryId },
        data: {
            name: validatedData.name,
        },
    });
};

// Menghapus kategori
export const deleteCategory = async (userId, categoryId) => {
    const category = await prisma.category.findFirst({
        where: {
            id: categoryId,
            userId,
        },
    });

    if (!category) {
        const error = new Error("Kategori tidak ditemukan");
        error.statusCode = 404;
        throw error;
    }

    try {
        await prisma.category.delete({
            where: { id: categoryId },
        });
    } catch (error) {
        // P2003: Foreign key constraint failed
        if (error.code === "P2003") {
            const conflict = new Error(
                "Kategori tidak dapat dihapus karena sudah digunakan pada transaksi"
            );
            conflict.statusCode = 409;
            throw conflict;
        }

        throw error;
    }

    return {
        message: "Kategori berhasil dihapus",
    };
};
