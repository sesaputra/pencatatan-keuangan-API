
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import prisma from "../config/prisma.js";
import { registerSchema, loginSchema } from "../validators/auth.validator.js";

// Kategori default pengguna
const defaultCategories = [
    // Income
    { name: "Gaji", type: "INCOME" },
    { name: "Bonus", type: "INCOME" },
    { name: "Investasi", type: "INCOME" },
    { name: "Bisnis", type: "INCOME" },
    { name: "Lainnya", type: "INCOME" },

    // Expense
    { name: "Makanan", type: "EXPENSE" },
    { name: "Transportasi", type: "EXPENSE" },
    { name: "Tagihan", type: "EXPENSE" },
    { name: "Belanja", type: "EXPENSE" },
    { name: "Hiburan", type: "EXPENSE" },
    { name: "Kesehatan", type: "EXPENSE" },
    { name: "Pendidikan", type: "EXPENSE" },
    { name: "Lainnya", type: "EXPENSE" },
];

// Register
export const registerUser = async (input) => {
    const validatedData = registerSchema.parse(input);

    const existingUser = await prisma.user.findUnique({
        where: {
            email: validatedData.email,
        },
    });

    if (existingUser) {
        const error = new Error("Email sudah terdaftar");
        error.statusCode = 409;
        throw error;
    }

    const hashedPassword = await bcrypt.hash(validatedData.password, 10);

    const user = await prisma.$transaction(async (tx) => {
        return tx.user.create({
            data: {
                name: validatedData.name,
                email: validatedData.email,
                password: hashedPassword,

                categories: {
                    create: defaultCategories,
                },
            },
            select: {
                id: true,
                name: true,
                email: true,
                createdAt: true,
            },
        });
    });

    return user;
};

// Login
export const loginUser = async (input) => {
    const validatedData = loginSchema.parse(input);

    const user = await prisma.user.findUnique({
        where: {
            email: validatedData.email,
        },
    });

    if (!user) {
        const error = new Error("Email atau password salah");
        error.statusCode = 401;
        throw error;
    }

    const passwordMatch = await bcrypt.compare(
        validatedData.password,
        user.password
    );

    if (!passwordMatch) {
        const error = new Error("Email atau password salah");
        error.statusCode = 401;
        throw error;
    }

    const token = jwt.sign(
        {
            userId: user.id,
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "1d",
        }
    );

    return {
        user: {
            id: user.id,
            name: user.name,
            email: user.email,
        },
        token,
    };
};
