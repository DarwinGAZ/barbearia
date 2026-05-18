import { RequestHandler } from "express";
import {
    categoryIdSchema,
    createCategorySchema,
    listCategoriesSchema,
    updateCategorySchema,
} from "../validators/category.validator";
import { AppError } from "../utils/apperror";
import * as categorieServices from "../services/category.service";

export const createCategory: RequestHandler = async (req, res) => {
    const data = createCategorySchema.parse(req.body);

    const newCategory = await categorieServices.createCategorie(data);
    if (!newCategory) throw new AppError("Erro ao criar categoria", 400);
    res.status(201).json({ error: null, data: newCategory });
};

export const listCategories: RequestHandler = async (req, res) => {
    const { includeProductCount } = listCategoriesSchema.parse(req.query);

    const categories =
        await categorieServices.listCategories(includeProductCount);
    if (!categories) throw new AppError("Categories not found", 404);

    res.status(200).json({ error: null, data: categories });
};

export const getCategory: RequestHandler = async (req, res) => {
    const { id } = categoryIdSchema.parse(req.params);

    const category = await categorieServices.getCategoryById(id);
    if (!category) throw new AppError("Category not found", 404);

    res.status(200).json({ error: null, data: category });
};

export const updateCategory: RequestHandler = async (req, res) => {
    const { id } = categoryIdSchema.parse(req.params);
    const data = updateCategorySchema.parse(req.body);

    const updatedCategory = await categorieServices.updateCategory(id, data);
    if (!updatedCategory) {
        throw new AppError("Erro ao atualizar categoria", 400);
    }

    res.status(201).json({ error: null, data: updatedCategory });
};

export const deleteCategory: RequestHandler = async (req, res) => {
    const { id } = categoryIdSchema.parse(req.params);

    const deletedCategory = await categorieServices.deleteCategory(id);
    if (!deletedCategory) {
        throw new AppError("Erro ao deletar categoria", 400);
    }
    res.status(201).json({ error: null, data: null });
};
