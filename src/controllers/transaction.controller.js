
import {
    getTransactions as getTransactionsService,
    createTransaction as createTransactionService,
    updateTransaction as updateTransactionService,
    deleteTransaction as deleteTransactionService,
} from "../services/transaction.service.js";

// Mengambil daftar transaksi
export const getTransactions = async (req, res, next) => {
    try {
        const result = await getTransactionsService(
            req.user.id,
            req.query
        );

        return res.status(200).json({
            message: "Transaksi berhasil diambil",
            ...result,
        });
    } catch (error) {
        next(error);
    }
};

// Membuat transaksi
export const createTransaction = async (req, res, next) => {
    try {
        const transaction = await createTransactionService(
            req.user.id,
            req.body
        );

        return res.status(201).json({
            message: "Transaksi berhasil dibuat",
            data: transaction,
        });
    } catch (error) {
        next(error);
    }
};

// Mengubah transaksi
export const updateTransaction = async (req, res, next) => {
    try {
        const transaction = await updateTransactionService(
            req.user.id,
            req.params.id,
            req.body
        );

        return res.status(200).json({
            message: "Transaksi berhasil diperbarui",
            data: transaction,
        });
    } catch (error) {
        next(error);
    }
};

// Menghapus transaksi
export const deleteTransaction = async (req, res, next) => {
    try {
        const result = await deleteTransactionService(
            req.user.id,
            req.params.id
        );

        return res.status(200).json(result);
    } catch (error) {
        next(error);
    }
};
