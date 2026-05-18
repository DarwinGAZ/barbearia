import { RequestHandler } from "express";
import { userIdSchema } from "../validators/user.validator";
import {
    bookIdSchema,
    createBookSchema,
    listBookSchema,
} from "../validators/book.validator";
import * as bookServices from "../services/book.service";
import { AppError } from "../utils/apperror";

export const createBook: RequestHandler = async (req, res) => {
    const { id } = userIdSchema.parse(req.params);
    const data = createBookSchema.parse(req.body);

    const newBook = await bookServices.createBook(id, data);
    if (!newBook) throw new AppError("erro ao criar agendamento", 400);

    res.status(201).json({ error: null, data: newBook });
};

export const listBooks: RequestHandler = async (req, res) => {
    const { includeCancelled } = listBookSchema.parse(req.query);

    const books = await bookServices.listBooks(includeCancelled);

    if (!books) throw new AppError("Agendas não encontradas", 404);

    res.status(200).json({ error: null, data: books });
};

export const getBook: RequestHandler = async (req, res) => {
    const { id } = bookIdSchema.parse(req.params);

    const book = await bookServices.getBookById(id);
    if (!book) throw new AppError("Agenda não encontrada", 404);

    res.status(200).json({ error: null, data: book });
};

export const deleteBook: RequestHandler = async (req, res) => {
    const { id } = bookIdSchema.parse(req.params);

    const deletedBook = await bookServices.deleteBook(id);
    if (!deletedBook) throw new AppError("Erro ao deletar agendamento", 400);

    res.status(200).json({ error: null, data: deletedBook });
};
