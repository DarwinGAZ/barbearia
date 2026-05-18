import { RequestHandler } from "express";
import {
    createServiceSchema,
    getServicesSchema,
    serviceIdSchema,
    updateServiceSchema,
} from "../validators/services.validator";
import * as ServicesForServices from "../services/services.service";
import { AppError } from "../utils/apperror";

export const createService: RequestHandler = async (req, res) => {
    const data = createServiceSchema.parse(req.body);

    const newService = await ServicesForServices.createService(data);
    if (!newService) throw new AppError("Erro ao criar um serviço", 400);

    res.status(201).json({ error: null, data: newService });
};

export const listServices: RequestHandler = async (req, res) => {
    const services = await ServicesForServices.listServices();
    if (!services) throw new AppError("Serviços não encontrados", 404);

    res.status(200).json({ error: null, data: services });
};

export const getService: RequestHandler = async (req, res) => {
    const { id } = serviceIdSchema.parse(req.params);

    const service = await ServicesForServices.getServiceById(id);
    if (!service) throw new AppError("Serviço não encontrado", 404);

    res.status(200).json({ error: null, data: service });
};

export const updateService: RequestHandler = async (req, res) => {
    const { id } = serviceIdSchema.parse(req.params);
    const data = updateServiceSchema.parse(req.body);

    const updatedService = await ServicesForServices.updateService(id, data);
    if (!updatedService)
        throw new AppError("Erro ao tentar atualizar serviço", 400);

    res.status(201).json({ error: null, data: updatedService });
};

export const deleteService: RequestHandler = async (req, res) => {
    const { id } = serviceIdSchema.parse(req.params);

    const deletedService = await ServicesForServices.deleteService(id);
    if (!deletedService) throw new AppError("Erro ao deletar serviço", 400);

    res.status(201).json({ error: null, data: null });
};
