import { Router } from "express";
import * as servicesController from "../controllers/services.controller";
import { adminMiddleware } from "../middlewares/admin.middleware";

const router = Router();

// POST /api/services - Create a new service
router.post("/", adminMiddleware, servicesController.createService);

// GET /api/services - List services
router.get("/", servicesController.listServices);

// GET /api/services/:id - Get service by id
router.get("/:id", servicesController.getService);

// PUT /api/services/:id - Update service
router.put("/:id", adminMiddleware, servicesController.updateService);

// DELETE /api/services/:id - Delete service
router.delete("/:id", adminMiddleware, servicesController.deleteService);

export default router;
