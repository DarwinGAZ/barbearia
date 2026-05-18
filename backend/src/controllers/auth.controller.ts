import { RequestHandler } from "express";
import { authLoginSchema } from "../validators/auth.validator";
import * as userService from "../services/user.service";
import { AppError } from "../utils/apperror";

export const login: RequestHandler = async (req, res) => {
    const data = authLoginSchema.parse(req.body);

    const result = await userService.login(data.email, data.password);
    if (!result) {
        throw new AppError("Credenciais inválidas", 401);
    }
    res.status(201).json({ error: null, data: result });
};

export const logout: RequestHandler = async (req, res) => {
    const authHeader = req.headers.authorization;

    if (authHeader) {
        const token = authHeader.split(" ")[1];
        if (token) {
            await userService.logout(token);
        }
    }

    res.json({ error: null, data: "Logout successful" });
};

export const getMe: RequestHandler = async (req, res) => {
    if (!req.user) return null;

    const user = await userService.getUserByIdPublic(req.user.id);
    if (!user) {
        throw new AppError("User not found", 404);
    }

    return res.status(200).json({ error: null, data: user });
};
