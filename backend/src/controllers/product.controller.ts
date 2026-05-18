import { RequestHandler } from "express";
import {
    createProductSchema,
    getProductsSchema,
    productIdSchema,
    updateProductSchema,
} from "../validators/product.validator";
import * as productServices from "../services/product.service";
import { AppError } from "../utils/apperror";

export const createProduct: RequestHandler = async (req, res) => {
    const data = createProductSchema.parse(req.body);

    const newProduct = await productServices.createProduct(data);
    if (!newProduct) throw new AppError("Erro ao criar produto", 400);

    res.status(201).json({ error: null, data });
};

export const listProducts: RequestHandler = async (req, res) => {
    const { offset, limit } = getProductsSchema.parse(req.query);

    const products = await productServices.listProducts(
        Number(offset),
        Number(limit),
    );
    if (!products) throw new AppError("Produtos não encontrados", 404);

    res.status(200).json({ error: null, data: products });
};

export const getProduct: RequestHandler = async (req, res) => {
    const { id } = productIdSchema.parse(req.params);

    const product = await productServices.getProductById(id);
    if (!product) throw new AppError("Produto não encontrado", 404);

    res.status(200).json({ error: null, data: product });
};

export const updateProduct: RequestHandler = async (req, res) => {
    const { id } = productIdSchema.parse(req.params);
    const data = updateProductSchema.parse(req.body);

    const updatedProduct = await productServices.updateProduct(id, data);
    if (!updatedProduct)
        throw new AppError("Erro ao tentar atualizar produto", 400);

    res.status(201).json({ error: null, data: updatedProduct });
};

export const deleteProduct: RequestHandler = async (req, res) => {
    const { id } = productIdSchema.parse(req.params);

    const deletedProduct = await productServices.deleteProduct(id);

    if (!deletedProduct)
        throw new AppError("Erro ao tentar deletar produto", 400);

    res.status(200).json({ error: null, data: null });
};
