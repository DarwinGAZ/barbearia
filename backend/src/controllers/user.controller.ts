import { RequestHandler } from "express";
import {
    createUserSchema,
    updateBookByUserSchema,
    updateUserSchema,
    userIdSchema,
} from "../validators/user.validator";
import * as userService from "../services/user.service";
import { AppError } from "../utils/apperror";
import { bookIdSchema, cancelBookSchema } from "../validators/book.validator";

export const createUser: RequestHandler = async (req, res) => {
    const data = createUserSchema.parse(req.body);

    const newUser = await userService.createUser(data);

    return res.status(201).json({ error: null, data: newUser });
};

export const listUsers: RequestHandler = async (req, res) => {
    const { offset, limit } = req.query;

    const users = await userService.listUsers(Number(offset), Number(limit));
    if (!users) throw new AppError("No users found", 404);

    return res.json({ error: null, data: users });
};

export const getUser: RequestHandler = async (req, res) => {
    const { id } = userIdSchema.parse(req.params);

    const user = await userService.getUserByIdPublic(id);
    if (!user) throw new AppError("usuario não encotrado", 404);

    res.status(200).json({ error: null, data: user });
};

export const deleteUser: RequestHandler = async (req, res) => {
    const { id } = userIdSchema.parse(req.params);

    const userDeleted = await userService.deleteUser(id);
    if (!userDeleted) throw new AppError("usuario não encotrado", 404);

    res.status(200).json({ error: null, data: null });
};

export const updateUser: RequestHandler = async (req, res) => {
    const { id } = userIdSchema.parse(req.params);
    const data = updateUserSchema.parse(req.body);

    const updatedUser = await userService.updateUser(id, data);
    if (!updatedUser) throw new AppError("User not founded", 404);

    res.status(200).json({ error: null, data: updatedUser });
};

export const updateBook: RequestHandler = async (req, res) => {
    const { id } = bookIdSchema.parse(req.params);
    const data = updateBookByUserSchema.parse(req.body);
    const user = req.user;

    if (!user) throw new AppError("Não autorizado", 401);

    const updatedBook = await userService.updateBookByUser(user, id, data);

    if (!updatedBook) throw new AppError("Erro ao atualizar agenda", 400);

    res.status(200).json({ error: null, data: updatedBook });
};

export const cancelBook: RequestHandler = async (req, res) => {
    const { id } = bookIdSchema.parse(req.params);
    const data = cancelBookSchema.parse(req.body);

    if (!req.user) throw new AppError("Não autorizado", 500);

    const canceledBook = await userService.cancelBook(
        id,
        req.user.id,
        data.cancelReason,
    );

    if (!canceledBook) throw new AppError("Erro ao cancelar agendamento", 400);

    res.status(200).json({ error: null, data: canceledBook });
};
