
import prisma from "../config/prisma.js";
import { reportQuerySchema } from "../validators/report.validator.js";

// Membuat error dengan status HTTP
const createError = (message, statusCode = 400) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

// Mengubah tanggal menjadi awal hari UTC
const getStartOfDay = (date) => {
    return new Date(`${date}T00:00:00.000Z`);
};

// Mengubah tanggal menjadi awal hari berikutnya
const getDayAfter = (date) => {
    const result = getStartOfDay(date);
    result.setUTCDate(result.getUTCDate() + 1);
    return result;
};

// Menentukan periode laporan
const getReportPeriod = (query) => {
    const validatedData = reportQuerySchema.parse(query);

    // Filter berdasarkan rentang tanggal
    if (validatedData.startDate || validatedData.endDate) {
        if (!validatedData.startDate || !validatedData.endDate) {
            throw createError(
                "Tanggal awal dan tanggal akhir wajib diisi"
            );
        }

        return {
            gte: getStartOfDay(validatedData.startDate),
            lt: getDayAfter(validatedData.endDate),
        };
    }

    // Filter berdasarkan bulan dan tahun
    const now = new Date();

    const year = validatedData.year ?? now.getUTCFullYear();
    const month = validatedData.month ?? now.getUTCMonth() + 1;

    const startDate = new Date(Date.UTC(year, month - 1, 1));
    const endDate = new Date(Date.UTC(year, month, 1));

    return {
        gte: startDate,
        lt: endDate,
    };
};

// Mengambil laporan keuangan
export const getFinancialReport = async (userId, query) => {
    const dateFilter = getReportPeriod(query);

    const where = {
        userId,
        transactionDate: dateFilter,
    };

    // Mengambil ringkasan transaksi
    const [income, expense, totalTransactions, categorySummary] =
        await prisma.$transaction([
            // Total pemasukan
            prisma.transaction.aggregate({
                where: {
                    ...where,
                    category: {
                        type: "INCOME",
                    },
                },
                _sum: {
                    amount: true,
                },
            }),

            // Total pengeluaran
            prisma.transaction.aggregate({
                where: {
                    ...where,
                    category: {
                        type: "EXPENSE",
                    },
                },
                _sum: {
                    amount: true,
                },
            }),

            // Jumlah seluruh transaksi
            prisma.transaction.count({
                where,
            }),

            // Pengelompokan transaksi berdasarkan kategori
            prisma.transaction.groupBy({
                by: ["categoryId"],
                where,
                _sum: {
                    amount: true,
                },
                _count: {
                    id: true,
                },
            }),
        ]);

    const totalIncome = Number(income._sum.amount ?? 0);
    const totalExpense = Number(expense._sum.amount ?? 0);

    const netBalance = totalIncome - totalExpense;

    // Mengambil informasi kategori
    const categoryIds = categorySummary.map(
        (item) => item.categoryId
    );

    const categories = await prisma.category.findMany({
        where: {
            id: {
                in: categoryIds,
            },
            userId,
        },
        select: {
            id: true,
            name: true,
            type: true,
        },
    });

    const categoryMap = new Map(
        categories.map((category) => [
            category.id,
            category,
        ])
    );

    const categoryBreakdown = categorySummary.map((item) => {
        const category = categoryMap.get(item.categoryId);

        return {
            categoryId: item.categoryId,
            categoryName: category?.name,
            type: category?.type,
            totalAmount: Number(item._sum.amount ?? 0),
            transactionCount: item._count.id,
        };
    });

    return {
        period: {
            startDate: dateFilter.gte.toISOString().slice(0, 10),
            endDate: new Date(
                dateFilter.lt.getTime() - 86400000
            ).toISOString().slice(0, 10),
        },
        summary: {
            totalIncome,
            totalExpense,
            netBalance,
            totalTransactions,
        },
        categoryBreakdown,
    };
};
