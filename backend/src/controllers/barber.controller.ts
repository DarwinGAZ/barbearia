import { RequestHandler } from "express";
import {
    createBarberSchema,
    getBarbersSchema,
    barberIdSchema,
    updateBarberSchema,
    updateBookByBarberSchema,
} from "../validators/barber.validator";
import * as barberService from "../services/barber.service";
import { AppError } from "../utils/apperror";
import { bookIdSchema } from "../validators/book.validator";

export const createBarber: RequestHandler = async (req, res) => {
    const data = createBarberSchema.parse(req.body);

    const newBarber = await barberService.createBarber(data);
    if (!newBarber) throw new AppError("Erro ao criar barbeiro", 400);

    res.status(201).json({ error: null, data: newBarber });
};

export const listBarbers: RequestHandler = async (req, res) => {
    const barbers = await barberService.listBarbers();
    if (!barbers) throw new AppError("Barbeiros não encontrados", 404);

    res.status(200).json({ error: null, data: barbers });
};

export const getBarber: RequestHandler = async (req, res) => {
    const { id } = barberIdSchema.parse(req.params);

    const barber = await barberService.getBarberById(id);
    if (!barber) throw new AppError("Barbeiro não encontrado", 404);

    res.status(200).json({ error: null, data: barber });
};

export const updateBarber: RequestHandler = async (req, res) => {
    const { id } = barberIdSchema.parse(req.params);
    const data = updateBarberSchema.parse(req.body);

    const updatedBarber = await barberService.updateBarber(id, data);
    if (!updatedBarber)
        throw new AppError("Erro ao tentar atualizar barbeiro", 400);

    res.status(201).json({ error: null, data: updatedBarber });
};

export const deleteBarber: RequestHandler = async (req, res) => {
    const { id } = barberIdSchema.parse(req.params);

    const deletedBarber = await barberService.deleteBarber(id);
    if (!deletedBarber) throw new AppError("Erro ao deletar barbeiro", 400);

    res.status(201).json({ error: null, data: null });
};

// barber.controller.ts
export const updateBook: RequestHandler = async (req, res) => {
    const { id } = bookIdSchema.parse(req.params);
    const data = updateBookByBarberSchema.parse(req.body);
    const user = req.user;
    if (!user) throw new AppError("Não autorizado", 401);

    const updatedBook = await barberService.updateBookByBarber(user, id, data);

    if (!updatedBook) throw new AppError("Erro ao atualizar agenda", 400);

    res.status(200).json({ error: null, data: updatedBook });
};
