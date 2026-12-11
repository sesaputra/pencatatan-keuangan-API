
import prisma from "../config/prisma.js";

import {
    createTransactionSchema,
    updateTransactionSchema,
} from "../validators/transaction.validator.js";

// Helper untuk membuat error dengan status HTTP
const createError = (message, statusCode) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

// Helper untuk memvalidasi ID transaksi
const validateTransactionId = (id) => {
    const transactionId = Number(id);

    if (!Number.isInteger(transactionId) || transactionId <= 0) {
        throw createError("ID transaksi tidak valid", 400);
    }

    return transactionId;
};

// Helper untuk mengubah tanggal menjadi Date
const toDatabaseDate = (date) => {
    return new Date(`${date}T00:00:00.000Z`);
};

// Mengambil daftar transaksi
export const getTransactions = async (userId, query) => {
    const page = Number(query.page) || 1;
    const limit = Number(query.limit) || 10;

    if (
        !Number.isInteger(page) ||
        page < 1 ||
        !Number.isInteger(limit) ||
        limit < 1 ||
        limit > 100
    ) {
        throw createError(
            "Pagination tidak valid. Page minimal 1 dan limit 1-100",
            400
        );
    }

    const where = {
        userId,
    };

    // Filter berdasarkan tipe kategori
    if (query.type) {
        if (!["INCOME", "EXPENSE"].includes(query.type)) {
            throw createError("Tipe transaksi tidak valid", 400);
        }

        where.category = {
            is: {
                type: query.type,
            },
        };
    }

    // Filter berdasarkan kategori
    if (query.categoryId) {
        const categoryId = Number(query.categoryId);

        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            throw createError("ID kategori tidak valid", 400);
        }

        where.categoryId = categoryId;
    }

    // Filter berdasarkan rentang tanggal
    if (query.startDate || query.endDate) {
        const dateFilter = {};

        if (query.startDate) {
            if (!/^\d{4}-\d{2}-\d{2}$/.test(query.startDate)) {
                throw createError("Format tanggal awal tidak valid", 400);
            }

            const startDate = new Date(
                `${query.startDate}T00:00:00.000Z`
            );

            if (
                Number.isNaN(startDate.getTime()) ||
                startDate.toISOString().slice(0, 10) !== query.startDate
            ) {
                throw createError("Tanggal awal tidak valid", 400);
            }

            dateFilter.gte = startDate;
        }

        if (query.endDate) {
            if (!/^\d{4}-\d{2}-\d{2}$/.test(query.endDate)) {
                throw createError("Format tanggal akhir tidak valid", 400);
            }

            const endDate = new Date(
                `${query.endDate}T00:00:00.000Z`
            );

            if (
                Number.isNaN(endDate.getTime()) ||
                endDate.toISOString().slice(0, 10) !== query.endDate
            ) {
                throw createError("Tanggal akhir tidak valid", 400);
            }

            dateFilter.lte = endDate;
        }

        if (
            dateFilter.gte &&
            dateFilter.lte &&
            dateFilter.gte > dateFilter.lte
        ) {
            throw createError(
                "Tanggal awal tidak boleh melebihi tanggal akhir",
                400
            );
        }

        where.transactionDate = dateFilter;
    }

    // Pencarian berdasarkan deskripsi
    if (query.search) {
        where.description = {
            contains: query.search,
            mode: "insensitive",
        };
    }

    const skip = (page - 1) * limit;

    const [transactions, totalData] = await prisma.$transaction([
        prisma.transaction.findMany({
            where,
            include: {
                category: true,
            },
            orderBy: [
                { transactionDate: "desc" },
                { createdAt: "desc" },
            ],
            skip,
            take: limit,
        }),

        prisma.transaction.count({
            where,
        }),
    ]);

    return {
        data: transactions,
        pagination: {
            currentPage: page,
            limit,
            totalData,
            totalPages: Math.ceil(totalData / limit),
        },
    };
};

// Membuat transaksi
export const createTransaction = async (userId, input) => {
    const validatedData = createTransactionSchema.parse(input);

    // Memastikan kategori dimiliki oleh user
    const category = await prisma.category.findFirst({
        where: {
            id: validatedData.categoryId,
            userId,
        },
    });

    if (!category) {
        throw createError(
            "Kategori tidak ditemukan",
            404
        );
    }

    return prisma.transaction.create({
        data: {
            userId,
            categoryId: validatedData.categoryId,
            amount: validatedData.amount,
            transactionDate: toDatabaseDate(
                validatedData.transactionDate
            ),
            description: validatedData.description,
        },
        include: {
            category: true,
        },
    });
};

// Mengubah transaksi
export const updateTransaction = async (
    userId,
    id,
    input
) => {
    const transactionId = validateTransactionId(id);

    const validatedData = updateTransactionSchema.parse(input);

    // Memastikan transaksi milik user
    const transaction = await prisma.transaction.findFirst({
        where: {
            id: transactionId,
            userId,
        },
    });

    if (!transaction) {
        throw createError("Transaksi tidak ditemukan", 404);
    }

    // Jika kategori diubah, pastikan kategori milik user
    if (validatedData.categoryId !== undefined) {
        const category = await prisma.category.findFirst({
            where: {
                id: validatedData.categoryId,
                userId,
            },
        });

        if (!category) {
            throw createError("Kategori tidak ditemukan", 404);
        }
    }

    const updateData = {
        ...validatedData,
    };

    if (validatedData.transactionDate) {
        updateData.transactionDate = toDatabaseDate(
            validatedData.transactionDate
        );
    }

    return prisma.transaction.update({
        where: {
            id: transactionId,
        },
        data: updateData,
        include: {
            category: true,
        },
    });
};

// Menghapus transaksi
export const deleteTransaction = async (userId, id) => {
    const transactionId = validateTransactionId(id);

    const transaction = await prisma.transaction.findFirst({
        where: {
            id: transactionId,
            userId,
        },
    });

    if (!transaction) {
        throw createError("Transaksi tidak ditemukan", 404);
    }

    await prisma.transaction.delete({
        where: {
            id: transactionId,
        },
    });

    return {
        message: "Transaksi berhasil dihapus",
    };
};
