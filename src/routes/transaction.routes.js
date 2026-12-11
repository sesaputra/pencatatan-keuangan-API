import express from "express";

import {
    getTransactions,
    createTransaction,
    updateTransaction,
    deleteTransaction,
} from "../controllers/transaction.controller.js";

import { authenticate } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.use(authenticate);

router.get("/", getTransactions);
router.post("/", createTransaction);
router.put("/:id", updateTransaction);
router.delete("/:id", deleteTransaction);

export default router;